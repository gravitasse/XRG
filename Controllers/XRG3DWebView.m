/*
 * XRG (X Resource Graph):  A system resource grapher for Mac OS X.
 * Copyright (C) 2002-2022 Gaucho Software, LLC.
 * You can view the complete license in the LICENSE file in the root
 * of the source tree.
 *
 * This program is free software; you can redistribute it and/or
 * modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation; either version 2
 * of the License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program; if not, write to the Free Software
 * Foundation, Inc., 59 Temple Place - Suite 330, Boston, MA  02111-1307, USA.
 *
 */

//
//  XRG3DWebView.m
//

#import "XRG3DWebView.h"
#import "XRGTelemetrySnapshot.h"
#import <WebKit/WebKit.h>

static NSString * const XRG3DScheme = @"xrg3d";
static NSString * const XRG3DMessageName = @"xrg3d";

@interface XRG3DWeakScriptProxy : NSObject <WKScriptMessageHandler>
@property (nonatomic, weak) id<WKScriptMessageHandler> target;
@end

@implementation XRG3DWeakScriptProxy
- (void)userContentController:(WKUserContentController *)userContentController
      didReceiveScriptMessage:(WKScriptMessage *)message {
    [self.target userContentController:userContentController didReceiveScriptMessage:message];
}
@end

@interface XRG3DAssetSchemeHandler : NSObject <WKURLSchemeHandler>
@property (nonatomic, copy) NSString *bundleRoot;
@end

@implementation XRG3DAssetSchemeHandler

- (NSString *)mimeTypeForPath:(NSString *)path {
    NSString *ext = path.pathExtension.lowercaseString;
    if ([ext isEqualToString:@"html"]) return @"text/html";
    if ([ext isEqualToString:@"css"]) return @"text/css";
    if ([ext isEqualToString:@"js"] || [ext isEqualToString:@"mjs"]) return @"application/javascript";
    if ([ext isEqualToString:@"json"]) return @"application/json";
    if ([ext isEqualToString:@"txt"]) return @"text/plain";
    return @"application/octet-stream";
}

- (void)webView:(WKWebView *)webView startURLSchemeTask:(id<WKURLSchemeTask>)urlSchemeTask {
    (void)webView;
    NSURL *url = urlSchemeTask.request.URL;
    NSString *rel = url.path ?: @"/index.html";
    if ([rel hasPrefix:@"/"]) rel = [rel substringFromIndex:1];
    if (rel.length == 0) rel = @"index.html";

    NSString *rootStd = [self.bundleRoot stringByStandardizingPath];
    NSString *fullStd = [[rootStd stringByAppendingPathComponent:rel] stringByStandardizingPath];
    if (![fullStd hasPrefix:rootStd]) {
        [urlSchemeTask didFailWithError:[NSError errorWithDomain:NSURLErrorDomain code:NSURLErrorNoPermissionsToReadFile userInfo:nil]];
        return;
    }

    NSData *data = [NSData dataWithContentsOfFile:fullStd];
    if (!data) {
        [urlSchemeTask didFailWithError:[NSError errorWithDomain:NSURLErrorDomain code:NSURLErrorFileDoesNotExist userInfo:nil]];
        return;
    }

    NSString *mime = [self mimeTypeForPath:fullStd];
    NSURLResponse *resp = [[NSURLResponse alloc] initWithURL:url
                                                    MIMEType:mime
                                       expectedContentLength:(NSInteger)data.length
                                            textEncodingName:@"utf-8"];
    [urlSchemeTask didReceiveResponse:resp];
    [urlSchemeTask didReceiveData:data];
    [urlSchemeTask didFinish];
}

- (void)webView:(WKWebView *)webView stopURLSchemeTask:(id<WKURLSchemeTask>)urlSchemeTask {
    (void)webView;
    (void)urlSchemeTask;
}

@end

@interface XRG3DWebView () <WKScriptMessageHandler, WKNavigationDelegate>

@property (nonatomic, readwrite, copy) NSString *activeBackendName;
@property (nonatomic, strong, nullable) WKWebView *webView;
@property (nonatomic, strong, nullable) XRG3DWeakScriptProxy *scriptProxy;
@property (nonatomic) BOOL pageReady;
@property (nonatomic) BOOL tornDown;

@property (nonatomic, strong, nullable) NSDictionary *pendingTheme;
@property (nonatomic, strong, nullable) NSDictionary *pendingConfig;
@property (nonatomic, strong, nullable) XRGTelemetrySnapshot *pendingSnapshot;

@end

@implementation XRG3DWebView

- (instancetype)initWithFrame:(NSRect)frameRect {
    self = [super initWithFrame:frameRect];
    if (self) {
        _activeBackendName = @"WebGL2";
        [self setupWebView];
    }
    return self;
}

- (void)dealloc {
    [self teardown];
}

- (NSView *)view {
    return self;
}

- (void)setupWebView {
    WKWebViewConfiguration *cfg = [[WKWebViewConfiguration alloc] init];

    NSString *assetsDir = [[[NSBundle mainBundle] resourcePath] stringByAppendingPathComponent:@"3D"];
    XRG3DAssetSchemeHandler *handler = [[XRG3DAssetSchemeHandler alloc] init];
    handler.bundleRoot = assetsDir ?: @"";
    [cfg setURLSchemeHandler:handler forURLScheme:XRG3DScheme];

    XRG3DWeakScriptProxy *proxy = [[XRG3DWeakScriptProxy alloc] init];
    proxy.target = self;
    self.scriptProxy = proxy;
    [cfg.userContentController addScriptMessageHandler:proxy name:XRG3DMessageName];

    WKWebView *wv = [[WKWebView alloc] initWithFrame:self.bounds configuration:cfg];
    wv.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;
    wv.navigationDelegate = self;
    if (@available(macOS 12.0, *)) {
        [wv setValue:@NO forKey:@"drawsBackground"];
    }
    [self addSubview:wv];
    self.webView = wv;

    NSURL *entryURL = [NSURL URLWithString:@"xrg3d://app/index.html"];
#ifdef DEBUG
    NSString *devURLString = NSProcessInfo.processInfo.environment[@"XRG_3D_DEV_URL"];
    if (devURLString.length > 0) {
        NSURL *candidate = [NSURL URLWithString:devURLString];
        if (candidate) entryURL = candidate;
    }
#endif
    [wv loadRequest:[NSURLRequest requestWithURL:entryURL]];
}

- (void)evaluateFunction:(NSString *)fnName withJSONObject:(id)obj {
    if (self.tornDown || !self.webView || !self.pageReady || !obj) return;
    NSError *err = nil;
    NSData *data = [NSJSONSerialization dataWithJSONObject:obj options:0 error:&err];
    if (!data || err) return;
    NSString *json = [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding];
    if (!json) return;
    NSString *js = [NSString stringWithFormat:@"window.XRG3D?.%@(%@);", fnName, json];
    [self.webView evaluateJavaScript:js completionHandler:nil];
}

- (void)flushPendingState {
    if (!self.pageReady || self.tornDown) return;
    if (self.pendingTheme) {
        [self evaluateFunction:@"receiveTheme" withJSONObject:self.pendingTheme];
        self.pendingTheme = nil;
    }
    if (self.pendingConfig) {
        [self evaluateFunction:@"receiveConfig" withJSONObject:self.pendingConfig];
        self.pendingConfig = nil;
    }
    if (self.pendingSnapshot) {
        [self evaluateFunction:@"receiveSnapshot" withJSONObject:[self.pendingSnapshot JSONDictionary]];
        self.pendingSnapshot = nil;
    }
}

#pragma mark - XRG3DRendererView

- (void)applyTelemetrySnapshot:(XRGTelemetrySnapshot *)snapshot {
    if (self.tornDown || !snapshot) return;
    if (!self.pageReady) {
        self.pendingSnapshot = snapshot;
        return;
    }
    [self evaluateFunction:@"receiveSnapshot" withJSONObject:[snapshot JSONDictionary]];
}

- (void)applyFastCPUValues:(NSArray<NSNumber *> *)fastValues {
    if (self.tornDown || !self.pageReady || !fastValues) return;
    [self evaluateFunction:@"receiveFastCPU" withJSONObject:fastValues];
}

- (void)applyWaterfallRow:(const float *)bins128 count:(NSUInteger)count {
    if (self.tornDown || !self.pageReady || !bins128 || count == 0 || !self.webView) return;
    NSUInteger n = MIN(count, (NSUInteger)256);
    uint8_t bytes[256];
    for (NSUInteger i = 0; i < n; i++) {
        float v = bins128[i];
        if (!isfinite(v) || v < 0.0f) v = 0.0f;
        if (v > 1.0f) v = 1.0f;
        bytes[i] = (uint8_t)lrintf(v * 255.0f);
    }
    NSData *data = [NSData dataWithBytes:bytes length:n];
    NSString *b64 = [data base64EncodedStringWithOptions:0];
    NSString *js = [NSString stringWithFormat:@"window.XRG3D?.receiveWaterfallRowBase64('%@');", b64];
    [self.webView evaluateJavaScript:js completionHandler:nil];
}

- (void)applyThemePalette:(NSDictionary *)themeDict {
    if (self.tornDown || !themeDict) return;
    if (!self.pageReady) {
        self.pendingTheme = themeDict;
        return;
    }
    [self evaluateFunction:@"receiveTheme" withJSONObject:themeDict];
}

- (void)applyConfiguration:(NSDictionary *)configDict {
    if (self.tornDown || !configDict) return;
    if (!self.pageReady) {
        self.pendingConfig = configDict;
        return;
    }
    [self evaluateFunction:@"receiveConfig" withJSONObject:configDict];
}

- (void)setRenderPaused:(BOOL)paused {
    if (self.tornDown || !self.pageReady || !self.webView) return;
    NSString *js = [NSString stringWithFormat:@"window.XRG3D?.setPaused(%@);", paused ? @"true" : @"false"];
    [self.webView evaluateJavaScript:js completionHandler:nil];
}

- (void)resetCamera {
    if (self.tornDown || !self.pageReady || !self.webView) return;
    [self.webView evaluateJavaScript:@"window.XRG3D?.resetCamera();" completionHandler:nil];
}

- (void)teardown {
    if (self.tornDown) return;
    self.tornDown = YES;
    self.pageReady = NO;

    if (self.webView) {
        [self.webView evaluateJavaScript:@"window.XRG3D?.dispose();" completionHandler:nil];
        [self.webView stopLoading];
        [self.webView.configuration.userContentController removeScriptMessageHandlerForName:XRG3DMessageName];
        self.webView.navigationDelegate = nil;
        [self.webView removeFromSuperview];
        self.webView = nil;
    }
    self.scriptProxy.target = nil;
    self.scriptProxy = nil;
}

#pragma mark - WKScriptMessageHandler

- (void)userContentController:(WKUserContentController *)userContentController
      didReceiveScriptMessage:(WKScriptMessage *)message {
    (void)userContentController;
    if (self.tornDown || ![message.body isKindOfClass:[NSDictionary class]]) return;
    NSDictionary *body = (NSDictionary *)message.body;
    NSString *type = [body[@"type"] isKindOfClass:[NSString class]] ? body[@"type"] : @"";

    if ([type isEqualToString:@"ready"]) {
        self.pageReady = YES;
        [self flushPendingState];
    } else if ([type isEqualToString:@"backend"]) {
        NSString *name = [body[@"name"] isKindOfClass:[NSString class]] ? body[@"name"] : @"WebGL2";
        self.activeBackendName = name;
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didChangeBackendName:)]) {
            [self.rendererDelegate renderer:self didChangeBackendName:name];
        }
    } else if ([type isEqualToString:@"sceneMode"]) {
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectSceneMode:)]) {
            [self.rendererDelegate renderer:self didSelectSceneMode:(XRG3DSceneMode)[body[@"value"] integerValue]];
        }
    } else if ([type isEqualToString:@"visualStyle"]) {
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectVisualStyle:)]) {
            [self.rendererDelegate renderer:self didSelectVisualStyle:(XRG3DVisualStyle)[body[@"value"] integerValue]];
        }
    } else if ([type isEqualToString:@"waterfallSource"]) {
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectWaterfallSource:)]) {
            [self.rendererDelegate renderer:self didSelectWaterfallSource:(XRG3DWaterfallSource)[body[@"value"] integerValue]];
        }
    } else if ([type isEqualToString:@"waterfallStyle"]) {
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectWaterfallStyle:)]) {
            [self.rendererDelegate renderer:self didSelectWaterfallStyle:(XRG3DWaterfallStyle)[body[@"value"] integerValue]];
        }
    } else if ([type isEqualToString:@"colormap"]) {
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectColormap:)]) {
            [self.rendererDelegate renderer:self didSelectColormap:(XRG3DColormap)[body[@"value"] integerValue]];
        }
    } else if ([type isEqualToString:@"bloomStrength"]) {
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didChangeBloomStrength:)]) {
            [self.rendererDelegate renderer:self didChangeBloomStrength:[body[@"value"] floatValue]];
        }
    } else if ([type isEqualToString:@"openPreferences"]) {
        if ([self.rendererDelegate respondsToSelector:@selector(rendererDidRequestOpenPreferences:)]) {
            [self.rendererDelegate rendererDidRequestOpenPreferences:self];
        }
    }
}

#pragma mark - WKNavigationDelegate

- (void)webView:(WKWebView *)webView didFailProvisionalNavigation:(WKNavigation *)navigation withError:(NSError *)error {
    (void)webView;
    (void)navigation;
    if ([self.rendererDelegate respondsToSelector:@selector(rendererDidFailToInitialize:reason:)]) {
        [self.rendererDelegate rendererDidFailToInitialize:self reason:error.localizedDescription ?: @"WebView failed to load"];
    }
}

@end
