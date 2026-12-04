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
//  XRG3DWindowController.h
//

#import <Cocoa/Cocoa.h>
#import "XRG3DRendererProtocol.h"

NS_ASSUME_NONNULL_BEGIN

extern NSString * const XRG3DStateDidChangeNotification;

@class XRGGraphWindow;

@interface XRG3DWindowController : NSObject <NSWindowDelegate, XRG3DRendererDelegate>

+ (instancetype)sharedController;

@property (nonatomic, weak, nullable) XRGGraphWindow *graphWindow;
@property (nonatomic, readonly, getter=is3DOpen) BOOL threeDOpen;
@property (nonatomic, readonly, getter=isReplacingInPlace) BOOL replacingInPlace;
@property (nonatomic, readonly, copy) NSString *activeBackendName;

- (void)open3DMode;
- (void)close3DMode;
- (void)toggle3DMode;

- (void)reloadConfigurationFromDefaults;
- (void)reloadEngineFromDefaults;
- (void)resetCamera;

- (void)handleGraphUpdate;
- (void)handleFastUpdate;
- (void)handleThemeDidChange;
- (void)cleanupBeforeExiting;

@end

NS_ASSUME_NONNULL_END
