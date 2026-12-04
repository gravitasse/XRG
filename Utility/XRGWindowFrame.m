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
//  XRGWindowFrame.m
//

#import "XRGWindowFrame.h"

NSRect XRGFrameFromSavedFrameString(NSString *saved) {
    NSMutableArray<NSString *> *parts = [NSMutableArray array];
    for (NSString *part in [saved componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]]) {
        if (part.length) [parts addObject:part];
        if (parts.count == 4) break;
    }
    if (parts.count < 4) return NSZeroRect;

    CGFloat values[4];
    for (NSUInteger i = 0; i < 4; i++) {
        NSScanner *scanner = [NSScanner scannerWithString:parts[i]];
        double value = 0;
        if (![scanner scanDouble:&value] || !scanner.isAtEnd) return NSZeroRect;
        values[i] = value;
    }
    if (values[2] <= 0 || values[3] <= 0) return NSZeroRect;
    return NSMakeRect(values[0], values[1], values[2], values[3]);
}

BOOL XRGFrameIsRestorable(NSRect frame, NSArray<NSValue *> *screenFrames) {
    if (frame.size.width <= 0 || frame.size.height <= 0) return NO;
    NSPoint titlePoint = NSMakePoint(NSMidX(frame), NSMaxY(frame) - 1);
    for (NSValue *screen in screenFrames) {
        if (NSPointInRect(titlePoint, screen.rectValue)) return YES;
    }
    return NO;
}

NSRect XRGFrameMovedInside(NSRect frame, NSRect visibleFrame) {
    frame.size.width = MIN(frame.size.width, visibleFrame.size.width);
    frame.size.height = MIN(frame.size.height, visibleFrame.size.height);
    frame.origin.x = MAX(NSMinX(visibleFrame), MIN(frame.origin.x, NSMaxX(visibleFrame) - frame.size.width));
    frame.origin.y = MAX(NSMinY(visibleFrame), MIN(frame.origin.y, NSMaxY(visibleFrame) - frame.size.height));
    return frame;
}

NSRect XRGFrameForPresenting(NSRect frame, NSRect visibleFrame) {
    if (!NSPointInRect(NSMakePoint(NSMidX(frame), NSMidY(frame)), visibleFrame)) {
        frame.origin.x = round(NSMidX(visibleFrame) - frame.size.width / 2);
        frame.origin.y = round(NSMidY(visibleFrame) - frame.size.height / 2);
    }
    return XRGFrameMovedInside(frame, visibleFrame);
}
