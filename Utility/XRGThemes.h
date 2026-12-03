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
//  XRGThemes.h
//
//  Built-in color themes.  Each theme is produced in the same dictionary format as an .xtf
//  theme file, so it goes through exactly the same code path as a theme the user loads.
//

#import <Cocoa/Cocoa.h>

NS_ASSUME_NONNULL_BEGIN

extern NSString * const XRGDefaultThemeName;

@interface XRGThemes : NSObject

/// Theme names, in the order they should appear in menus.
+ (NSArray<NSString *> *)themeNames;

/// The theme's dark palette as an .xtf dictionary, or nil if there is no theme with that name.
+ (nullable NSDictionary *)xtfDictionaryForThemeNamed:(NSString *)name;

/// The theme's dark or light palette as an .xtf dictionary, or nil if there is no theme with that name.
+ (nullable NSDictionary *)xtfDictionaryForThemeNamed:(NSString *)name dark:(BOOL)dark;

@end

NS_ASSUME_NONNULL_END
