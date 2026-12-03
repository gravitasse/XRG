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
//  XRGCompat.m
//

#import "XRGCompat.h"

@implementation XRGCompat

+ (nullable NSData *)archivedDataWithObject:(nullable id<NSSecureCoding>)object {
    if (object == nil) return nil;

    NSError *error = nil;
    NSData *data = [NSKeyedArchiver archivedDataWithRootObject:object requiringSecureCoding:YES error:&error];
    if (data == nil) {
        NSLog(@"[XRGCompat] Failed to archive %@: %@", object, error);
    }
    return data;
}

+ (nullable id)unarchiveObjectOfClass:(Class)cls fromData:(nullable id)data {
    if (![data isKindOfClass:[NSData class]] || [(NSData *)data length] == 0) return nil;

    // Current format: keyed archive.
    NSError *error = nil;
    id object = nil;
    @try {
        object = [NSKeyedUnarchiver unarchivedObjectOfClass:cls fromData:data error:&error];
    } @catch (NSException *exception) {
        object = nil;
    }
    if ([object isKindOfClass:cls]) return object;

    // Legacy format: XRG 3.2.1 and earlier stored colors and fonts with NSArchiver.  That class is
    // deprecated, but it is the only way to read existing preferences and .xtf themes, so the read
    // path stays.  Everything is written back out in the keyed format.
    @try {
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wdeprecated-declarations"
        object = [NSUnarchiver unarchiveObjectWithData:data];
#pragma clang diagnostic pop
    } @catch (NSException *exception) {
        NSLog(@"[XRGCompat] Could not read archived %@: %@", NSStringFromClass(cls), exception.reason);
        return nil;
    }

    return [object isKindOfClass:cls] ? object : nil;
}

+ (nullable NSColor *)colorFromData:(nullable id)data {
    return [self unarchiveObjectOfClass:[NSColor class] fromData:data];
}

+ (nullable NSFont *)fontFromData:(nullable id)data {
    return [self unarchiveObjectOfClass:[NSFont class] fromData:data];
}

+ (nullable NSDictionary *)dictionaryFromPropertyListData:(nullable NSData *)data {
    if (data.length == 0) return nil;

    NSError *error = nil;
    id plist = [NSPropertyListSerialization propertyListWithData:data options:NSPropertyListImmutable format:NULL error:&error];
    if (plist == nil) {
        NSLog(@"[XRGCompat] Could not parse property list: %@", error);
        return nil;
    }
    return [plist isKindOfClass:[NSDictionary class]] ? plist : nil;
}

+ (nullable NSData *)propertyListDataFromDictionary:(NSDictionary *)dictionary {
    NSError *error = nil;
    NSData *data = [NSPropertyListSerialization dataWithPropertyList:dictionary format:NSPropertyListXMLFormat_v1_0 options:0 error:&error];
    if (data == nil) {
        NSLog(@"[XRGCompat] Could not serialize property list: %@", error);
    }
    return data;
}

+ (void)showAlertWithTitle:(NSString *)title message:(NSString *)message {
    NSAlert *alert = [[NSAlert alloc] init];
    alert.alertStyle = NSAlertStyleInformational;
    alert.messageText = title;
    alert.informativeText = message;
    [alert addButtonWithTitle:@"OK"];
    [alert runModal];
}

@end
