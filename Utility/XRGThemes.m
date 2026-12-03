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
//  XRGThemes.m
//

#import "XRGThemes.h"
#import "XRGCompat.h"
#import "definitions.h"

NSString * const XRGDefaultThemeName = @"Neon Night";

// Theme spec order: background, graph background, FG1, FG2, FG3, border, text.
// Each entry is a hex RGB string plus the transparency (opacity) XRG applies to it.
typedef struct {
    const char *hex;
    CGFloat alpha;
} XRGThemeColor;

static NSColor *XRGColorFromHex(const char *hex) {
    unsigned int value = 0;
    [[NSScanner scannerWithString:[NSString stringWithUTF8String:hex]] scanHexInt:&value];
    return [NSColor colorWithSRGBRed:((value >> 16) & 0xFF) / 255.0
                               green:((value >> 8) & 0xFF) / 255.0
                                blue:(value & 0xFF) / 255.0
                               alpha:1.0];
}

static NSDictionary *XRGThemeDictionary(XRGThemeColor colors[7]) {
    NSArray<NSString *> *colorKeys = @[XRG_backgroundColor, XRG_graphBGColor, XRG_graphFG1Color, XRG_graphFG2Color, XRG_graphFG3Color, XRG_borderColor, XRG_textColor];
    NSArray<NSString *> *alphaKeys = @[XRG_backgroundTransparency, XRG_graphBGTransparency, XRG_graphFG1Transparency, XRG_graphFG2Transparency, XRG_graphFG3Transparency, XRG_borderTransparency, XRG_textTransparency];

    NSMutableDictionary *theme = [NSMutableDictionary dictionary];
    for (NSUInteger i = 0; i < 7; i++) {
        NSData *colorData = [XRGCompat archivedDataWithObject:XRGColorFromHex(colors[i].hex)];
        if (colorData == nil) return nil;
        theme[colorKeys[i]] = colorData;
        theme[alphaKeys[i]] = @(colors[i].alpha);
    }
    return theme;
}

@implementation XRGThemes

+ (NSArray<NSString *> *)themeNames {
    return @[@"Neon Night", @"Synthwave", @"Matrix", @"Deep Ocean", @"Ember", @"Daylight", @"Classic"];
}

+ (nullable NSDictionary *)xtfDictionaryForThemeNamed:(NSString *)name {
    //                          background        graph BG          FG1 (user/in)     FG2 (system/out)  FG3 (nice/extra)  border            text
    if ([name isEqualToString:@"Neon Night"]) {
        XRGThemeColor c[7] = { {"0B0F1A", 0.92}, {"0E1524", 0.90}, {"00E5FF", 1.0}, {"FF2BD6", 1.0}, {"FFE66D", 1.0}, {"00E5FF", 0.30}, {"E6F1FF", 1.0} };
        return XRGThemeDictionary(c);
    }
    if ([name isEqualToString:@"Synthwave"]) {
        XRGThemeColor c[7] = { {"1A0B2E", 0.92}, {"231040", 0.90}, {"FF6AD5", 1.0}, {"8C7CFF", 1.0}, {"FFB86C", 1.0}, {"FF6AD5", 0.30}, {"FDE7FF", 1.0} };
        return XRGThemeDictionary(c);
    }
    if ([name isEqualToString:@"Matrix"]) {
        XRGThemeColor c[7] = { {"000000", 0.92}, {"020A04", 0.92}, {"00FF41", 1.0}, {"00A82B", 1.0}, {"B7FF00", 1.0}, {"00FF41", 0.25}, {"9CFFB0", 1.0} };
        return XRGThemeDictionary(c);
    }
    if ([name isEqualToString:@"Deep Ocean"]) {
        XRGThemeColor c[7] = { {"071A2B", 0.92}, {"0A2238", 0.90}, {"2EC4FF", 1.0}, {"4DFFD2", 1.0}, {"FF7A59", 1.0}, {"2EC4FF", 0.28}, {"DDF4FF", 1.0} };
        return XRGThemeDictionary(c);
    }
    if ([name isEqualToString:@"Ember"]) {
        XRGThemeColor c[7] = { {"140A06", 0.92}, {"1C0F09", 0.90}, {"FF8C1A", 1.0}, {"FFD23F", 1.0}, {"FF3B3B", 1.0}, {"FF8C1A", 0.28}, {"FFEBD6", 1.0} };
        return XRGThemeDictionary(c);
    }
    if ([name isEqualToString:@"Daylight"]) {
        XRGThemeColor c[7] = { {"F2F3F5", 0.94}, {"FFFFFF", 0.92}, {"0A84FF", 1.0}, {"FF9F0A", 1.0}, {"FF375F", 1.0}, {"8E8E93", 0.35}, {"1C1C1E", 1.0} };
        return XRGThemeDictionary(c);
    }
    if ([name isEqualToString:@"Classic"]) {
        // The original XRG colors.
        XRGThemeColor c[7] = { {"000000", 0.90}, {"000000", 0.90}, {"2A39C5", 1.0}, {"EBAA56", 1.0}, {"B01A1A", 1.0}, {"000000", 0.40}, {"FFFFFF", 1.0} };
        return XRGThemeDictionary(c);
    }
    return nil;
}

@end
