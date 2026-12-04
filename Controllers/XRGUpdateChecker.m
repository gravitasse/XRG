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
//  XRGUpdateChecker.m
//

#import "XRGUpdateChecker.h"
#import "definitions.h"

#if __has_include(<Sparkle/Sparkle.h>)
#import <Sparkle/Sparkle.h>
#define XRG_HAS_SPARKLE 1
#else
#define XRG_HAS_SPARKLE 0
#endif

NSString * const XRGUpdateRepository = @"gravitasse/XRG";

static NSString * const XRGLastUpdateCheckKey = @"lastUpdateCheckDate";
static NSString * const XRGSkippedUpdateVersionKey = @"skippedUpdateVersion";
static const NSTimeInterval XRGAutomaticCheckInterval = 24 * 60 * 60;
static const NSUInteger XRGMaxReleaseNotesLength = 4000;

@interface XRGUpdateChecker ()
#if XRG_HAS_SPARKLE
<SPUStandardUserDriverDelegate>
@property (nonatomic, strong, nullable) SPUStandardUpdaterController *sparkleController;
#endif
@property (nonatomic) BOOL checkInProgress;
@end

@implementation XRGUpdateChecker

+ (instancetype)sharedChecker {
    static XRGUpdateChecker *checker;
    static dispatch_once_t once;
    dispatch_once(&once, ^{ checker = [[XRGUpdateChecker alloc] init]; });
    return checker;
}

- (instancetype)init {
    self = [super init];
    if (self) {
#if XRG_HAS_SPARKLE
        if ([self isSparkleConfigured]) {
            _sparkleController = [[SPUStandardUpdaterController alloc] initWithStartingUpdater:YES
                                                                               updaterDelegate:nil
                                                                            userDriverDelegate:self];
            BOOL autoChecks = [[NSUserDefaults standardUserDefaults] boolForKey:XRG_checkForUpdates];
            _sparkleController.updater.automaticallyChecksForUpdates = autoChecks;
            if (autoChecks) {
                [_sparkleController.updater checkForUpdatesInBackground];
            }
        }
#endif
    }
    return self;
}

- (BOOL)isSparkleConfigured {
#if XRG_HAS_SPARKLE
    NSDictionary *info = [[NSBundle mainBundle] infoDictionary];
    NSString *edKey = [info[@"SUPublicEDKey"] isKindOfClass:[NSString class]]
        ? [info[@"SUPublicEDKey"] stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]]
        : @"";
    NSString *feedURL = [info[@"SUFeedURL"] isKindOfClass:[NSString class]]
        ? [info[@"SUFeedURL"] stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]]
        : @"";
    return (edKey.length > 0 && feedURL.length > 0);
#else
    return NO;
#endif
}

- (void)setAutomaticChecksEnabled:(BOOL)enabled {
#if XRG_HAS_SPARKLE
    if (self.sparkleController) {
        self.sparkleController.updater.automaticallyChecksForUpdates = enabled;
    }
#else
    (void)enabled;
#endif
}

#pragma mark - Versions

// The leading run of digits and dots, without a leading "v": "v3.10.1-beta" -> "3.10.1".
+ (NSArray<NSNumber *> *)componentsOfVersion:(NSString *)version {
    NSString *v = [version stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if ([v hasPrefix:@"v"] || [v hasPrefix:@"V"]) v = [v substringFromIndex:1];

    NSMutableArray<NSNumber *> *components = [NSMutableArray array];
    NSScanner *scanner = [NSScanner scannerWithString:v];
    scanner.charactersToBeSkipped = nil;
    while (!scanner.isAtEnd) {
        NSInteger value = 0;
        if (![scanner scanInteger:&value] || value < 0) break;
        [components addObject:@(value)];
        if (![scanner scanString:@"." intoString:NULL]) break;
    }
    return components;
}

+ (NSComparisonResult)compareVersion:(NSString *)version toVersion:(NSString *)otherVersion {
    NSArray<NSNumber *> *a = [self componentsOfVersion:version ?: @""];
    NSArray<NSNumber *> *b = [self componentsOfVersion:otherVersion ?: @""];
    NSUInteger count = MAX(a.count, b.count);
    for (NSUInteger i = 0; i < count; i++) {
        NSInteger x = i < a.count ? a[i].integerValue : 0;
        NSInteger y = i < b.count ? b[i].integerValue : 0;
        if (x < y) return NSOrderedAscending;
        if (x > y) return NSOrderedDescending;
    }
    return NSOrderedSame;
}

+ (NSString *)currentVersion {
    // infoDictionary, not objectForInfoDictionaryKey:, which can return a localized display string.
    NSString *version = [[NSBundle mainBundle] infoDictionary][@"CFBundleShortVersionString"];
    return [version isKindOfClass:[NSString class]] ? version : @"0";
}

#pragma mark - Checking

- (void)checkNow {
#if XRG_HAS_SPARKLE
    if (self.sparkleController) {
        [NSApp activateIgnoringOtherApps:YES];
        [self.sparkleController checkForUpdates:nil];
        return;
    }
#endif
    [self checkUserInitiated:YES];
}

- (void)checkAutomaticallyIfDue {
    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
    BOOL enabled = [defs boolForKey:XRG_checkForUpdates];
#if XRG_HAS_SPARKLE
    if (self.sparkleController) {
        self.sparkleController.updater.automaticallyChecksForUpdates = enabled;
        return;
    }
#endif
    if (!enabled) return;

    NSDate *last = [defs objectForKey:XRGLastUpdateCheckKey];
    if ([last isKindOfClass:[NSDate class]] && -[last timeIntervalSinceNow] < XRGAutomaticCheckInterval) return;

    [self checkUserInitiated:NO];
}

- (void)checkUserInitiated:(BOOL)userInitiated {
    if (self.checkInProgress) return;
    self.checkInProgress = YES;

    NSString *urlString = [NSString stringWithFormat:@"https://api.github.com/repos/%@/releases/latest", XRGUpdateRepository];
    NSMutableURLRequest *request = [NSMutableURLRequest requestWithURL:[NSURL URLWithString:urlString]
                                                           cachePolicy:NSURLRequestReloadIgnoringLocalCacheData
                                                       timeoutInterval:15];
    [request setValue:@"application/vnd.github+json" forHTTPHeaderField:@"Accept"];
    [request setValue:@"XRG-update-check" forHTTPHeaderField:@"User-Agent"];

    NSURLSessionDataTask *task = [[NSURLSession sharedSession] dataTaskWithRequest:request completionHandler:^(NSData *data, NSURLResponse *response, NSError *error) {
        dispatch_async(dispatch_get_main_queue(), ^{
            self.checkInProgress = NO;
            [self handleData:data response:response error:error userInitiated:userInitiated];
        });
    }];
    [task resume];
}

- (void)handleData:(NSData *)data response:(NSURLResponse *)response error:(NSError *)error userInitiated:(BOOL)userInitiated {
    if (error) {
        if (userInitiated) [self showErrorMessage:error.localizedDescription];
        return;
    }

    NSInteger status = [response isKindOfClass:[NSHTTPURLResponse class]] ? [(NSHTTPURLResponse *)response statusCode] : 0;
    if (status == 404) {
        // No release has been published yet.
        [[NSUserDefaults standardUserDefaults] setObject:[NSDate date] forKey:XRGLastUpdateCheckKey];
        if (userInitiated) {
            [self showAlertWithTitle:@"No releases yet"
                             message:[NSString stringWithFormat:@"No version of XRG has been published on GitHub (%@) yet. You're running XRG %@.", XRGUpdateRepository, [XRGUpdateChecker currentVersion]]];
        }
        return;
    }
    if (status != 200) {
        if (userInitiated) {
            NSString *reason = (status == 403 || status == 429) ? @"GitHub is limiting requests right now. Please try again later." : [NSString stringWithFormat:@"GitHub answered with HTTP status %ld.", (long)status];
            [self showErrorMessage:reason];
        }
        return;
    }

    id json = data ? [NSJSONSerialization JSONObjectWithData:data options:0 error:NULL] : nil;
    NSString *tag = [json isKindOfClass:[NSDictionary class]] ? json[@"tag_name"] : nil;
    if (![tag isKindOfClass:[NSString class]] || [XRGUpdateChecker componentsOfVersion:tag].count == 0) {
        if (userInitiated) [self showErrorMessage:@"GitHub's answer didn't include a version number XRG understands."];
        return;
    }

    [[NSUserDefaults standardUserDefaults] setObject:[NSDate date] forKey:XRGLastUpdateCheckKey];

    NSString *latest = [tag hasPrefix:@"v"] || [tag hasPrefix:@"V"] ? [tag substringFromIndex:1] : tag;
    NSString *current = [XRGUpdateChecker currentVersion];
    if ([XRGUpdateChecker compareVersion:latest toVersion:current] != NSOrderedDescending) {
        if (userInitiated) {
            [self showAlertWithTitle:@"You're up to date" message:[NSString stringWithFormat:@"XRG %@ is the latest version.", current]];
        }
        return;
    }

    NSString *skipped = [[NSUserDefaults standardUserDefaults] stringForKey:XRGSkippedUpdateVersionKey];
    if (!userInitiated && skipped && [XRGUpdateChecker compareVersion:skipped toVersion:latest] == NSOrderedSame) return;

    NSString *notes = [json[@"body"] isKindOfClass:[NSString class]] ? json[@"body"] : @"";
    NSURL *page = [self releasePageFromString:json[@"html_url"]];
    [self offerUpdateToVersion:latest currentVersion:current notes:notes page:page];
}

// Only ever opens a GitHub page.
- (NSURL *)releasePageFromString:(id)string {
    NSURL *fallback = [NSURL URLWithString:[NSString stringWithFormat:@"https://github.com/%@/releases/latest", XRGUpdateRepository]];
    if (![string isKindOfClass:[NSString class]]) return fallback;
    NSURL *url = [NSURL URLWithString:string];
    BOOL ok = [url.scheme isEqualToString:@"https"] && [url.host isEqualToString:@"github.com"];
    return ok ? url : fallback;
}

#pragma mark - Alerts

// Release notes are Markdown; show them as readable plain text (headings, bullets, emphasis, links).
+ (NSString *)plainTextFromMarkdown:(NSString *)markdown {
    NSMutableArray<NSString *> *lines = [NSMutableArray array];
    // GitHub release bodies often use \r\n line endings.
    NSString *unix = [[markdown stringByReplacingOccurrencesOfString:@"\r\n" withString:@"\n"] stringByReplacingOccurrencesOfString:@"\r" withString:@"\n"];
    for (NSString *rawLine in [unix componentsSeparatedByString:@"\n"]) {
        NSString *line = rawLine;
        NSString *stripped = [line stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];
        while ([stripped hasPrefix:@"#"]) stripped = [stripped substringFromIndex:1];
        if (stripped.length != [[line stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceCharacterSet]] length]) {
            line = [stripped stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];   // a heading
        }
        else if ([stripped hasPrefix:@"- "] || [stripped hasPrefix:@"* "] || [stripped hasPrefix:@"+ "]) {
            NSUInteger indent = [line rangeOfString:stripped].location;
            line = [NSString stringWithFormat:@"%@•  %@", [@"" stringByPaddingToLength:(indent == NSNotFound ? 0 : indent) withString:@" " startingAtIndex:0], [stripped substringFromIndex:2]];
        }
        [lines addObject:line];
    }
    NSString *text = [lines componentsJoinedByString:@"\n"];
    // [title](url) -> title (url); drop ** and __ emphasis markers and inline code backticks.
    NSRegularExpression *link = [NSRegularExpression regularExpressionWithPattern:@"\\[([^\\]]+)\\]\\(([^)\\s]+)\\)" options:0 error:NULL];
    text = [link stringByReplacingMatchesInString:text options:0 range:NSMakeRange(0, text.length) withTemplate:@"$1 ($2)"];
    for (NSString *marker in @[@"**", @"__", @"`"]) {
        text = [text stringByReplacingOccurrencesOfString:marker withString:@""];
    }
    return text;
}

- (void)offerUpdateToVersion:(NSString *)latest currentVersion:(NSString *)current notes:(NSString *)notes page:(NSURL *)page {
    [NSApp activateIgnoringOtherApps:YES];

    NSAlert *alert = [[NSAlert alloc] init];
    alert.alertStyle = NSAlertStyleInformational;
    alert.messageText = [NSString stringWithFormat:@"XRG %@ is available", latest];
    alert.informativeText = [NSString stringWithFormat:@"You're running XRG %@.", current];

    NSString *trimmed = [[XRGUpdateChecker plainTextFromMarkdown:notes] stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
    if (trimmed.length > XRGMaxReleaseNotesLength) {
        trimmed = [[trimmed substringToIndex:XRGMaxReleaseNotesLength] stringByAppendingString:@"…"];
    }
    if (trimmed.length > 0) {
        NSScrollView *scroll = [[NSScrollView alloc] initWithFrame:NSMakeRect(0, 0, 380, 160)];
        scroll.hasVerticalScroller = YES;
        scroll.borderType = NSBezelBorder;
        NSTextView *text = [[NSTextView alloc] initWithFrame:NSMakeRect(0, 0, 380, 160)];
        text.editable = NO;
        text.selectable = YES;
        text.font = [NSFont systemFontOfSize:[NSFont smallSystemFontSize]];
        text.textContainerInset = NSMakeSize(4, 4);
        text.string = trimmed;
        text.autoresizingMask = NSViewWidthSizable;
        scroll.documentView = text;
        alert.accessoryView = scroll;
    }

    [alert addButtonWithTitle:@"Download"];
    [alert addButtonWithTitle:@"Skip This Version"];
    [alert addButtonWithTitle:@"Later"];

    NSModalResponse response = [alert runModal];
    if (response == NSAlertFirstButtonReturn) {
        [[NSWorkspace sharedWorkspace] openURL:page];
    }
    else if (response == NSAlertSecondButtonReturn) {
        [[NSUserDefaults standardUserDefaults] setObject:latest forKey:XRGSkippedUpdateVersionKey];
    }
}

- (void)showErrorMessage:(NSString *)message {
    [self showAlertWithTitle:@"Couldn't check for updates" message:message];
}

- (void)showAlertWithTitle:(NSString *)title message:(NSString *)message {
    [NSApp activateIgnoringOtherApps:YES];
    NSAlert *alert = [[NSAlert alloc] init];
    alert.messageText = title;
    alert.informativeText = message;
    [alert addButtonWithTitle:@"OK"];
    [alert runModal];
}

#if XRG_HAS_SPARKLE
#pragma mark - SPUStandardUserDriverDelegate

- (BOOL)supportsGentleScheduledUpdateReminders {
    return YES;
}

- (BOOL)standardUserDriverShouldHandleShowingScheduledUpdate:(SUAppcastItem *)update andInImmediateFocus:(BOOL)immediateFocus {
    (void)update;
    (void)immediateFocus;
    return YES;
}

- (void)standardUserDriverWillHandleShowingUpdate:(BOOL)handleShowingUpdate
                                        forUpdate:(SUAppcastItem *)update
                                            state:(SPUUserUpdateState *)state {
    (void)update;
    (void)state;
    if (handleShowingUpdate) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [NSApp activateIgnoringOtherApps:YES];
        });
    }
}
#endif

@end
