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
//  XRGTelemetryHub.h
//

#import <Cocoa/Cocoa.h>
#import "XRGTelemetrySnapshot.h"

NS_ASSUME_NONNULL_BEGIN

@class XRGGraphWindow;

@interface XRGTelemetryHub : NSObject

@property (nonatomic, weak, readonly, nullable) XRGGraphWindow *graphWindow;

- (instancetype)initWithGraphWindow:(nullable XRGGraphWindow *)graphWindow;

/// Samples all live miners and updates rolling 120-point histories.
- (XRGTelemetrySnapshot *)captureSnapshot;

/// Returns fast 8 Hz per-core CPU values (0..100).
- (NSArray<NSNumber *> *)captureFastCPUValues;

/// Exports active theme colors from the attached graph window.
- (NSDictionary *)currentThemeDictionary;

@end

NS_ASSUME_NONNULL_END
