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
//  XRGCompat.h
//
//  Modern replacements for APIs that macOS has deprecated, kept in one place so the
//  rest of the code base doesn't need to care about them.
//

#import <Cocoa/Cocoa.h>

NS_ASSUME_NONNULL_BEGIN

@interface XRGCompat : NSObject

/// Archives a color or font for storage in user defaults or a theme file (keyed, secure coding).
+ (nullable NSData *)archivedDataWithObject:(nullable id<NSSecureCoding>)object;

/// Reads a color archived by any version of XRG: keyed archives first, then the legacy
/// NSArchiver format that XRG 3.2.1 and earlier wrote into preferences and .xtf themes.
+ (nullable NSColor *)colorFromData:(nullable id)data;

/// Same as colorFromData:, for fonts.
+ (nullable NSFont *)fontFromData:(nullable id)data;

/// Parses a property list (e.g. an .xtf theme file).  Returns nil unless the root object is a dictionary.
+ (nullable NSDictionary *)dictionaryFromPropertyListData:(nullable NSData *)data;

/// Serializes a dictionary as an XML property list.
+ (nullable NSData *)propertyListDataFromDictionary:(NSDictionary *)dictionary;

/// Runs a modal informational alert with a single OK button.
+ (void)showAlertWithTitle:(NSString *)title message:(NSString *)message;

@end

NS_ASSUME_NONNULL_END
