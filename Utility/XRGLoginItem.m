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
//  XRGLoginItem.m
//

#import "XRGLoginItem.h"
#import <ServiceManagement/ServiceManagement.h>

NSNotificationName const XRGLoginItemDidChangeNotification = @"XRGLoginItemDidChangeNotification";

@implementation XRGLoginItem

+ (XRGLoginItemState)state {
    if (@available(macOS 13.0, *)) {
        switch (SMAppService.mainAppService.status) {
            case SMAppServiceStatusEnabled:          return XRGLoginItemStateOn;
            case SMAppServiceStatusRequiresApproval: return XRGLoginItemStateNeedsApproval;
            case SMAppServiceStatusNotRegistered:
            case SMAppServiceStatusNotFound:         return XRGLoginItemStateOff;
        }
        return XRGLoginItemStateOff;
    }
    return XRGLoginItemStateUnsupported;
}

+ (BOOL)isOn {
    XRGLoginItemState state = [self state];
    return state == XRGLoginItemStateOn || state == XRGLoginItemStateNeedsApproval;
}

+ (void)toggleFromUserInterface {
    XRGLoginItemState state = [self state];
    if (state == XRGLoginItemStateUnsupported) {
        [self explainManualSetup];
        return;
    }

    BOOL turnOn = (state == XRGLoginItemStateOff);
    NSError *error = nil;
    BOOL ok = [self setRegistered:turnOn error:&error];
    [[NSNotificationCenter defaultCenter] postNotificationName:XRGLoginItemDidChangeNotification object:nil];

    if (!ok) {
        NSAlert *alert = [[NSAlert alloc] init];
        alert.messageText = turnOn ? @"XRG couldn't be set to open at login" : @"XRG couldn't be removed from your login items";
        alert.informativeText = [NSString stringWithFormat:@"%@\n\nYou can change this in System Settings → General → Login Items.", error.localizedDescription ?: @"macOS didn't say why."];
        [alert addButtonWithTitle:@"Open Login Items"];
        [alert addButtonWithTitle:@"OK"];
        if ([self runAlert:alert] == NSAlertFirstButtonReturn) [self openLoginItemsSettings];
        return;
    }

    if (turnOn && [self state] == XRGLoginItemStateNeedsApproval) {
        NSAlert *alert = [[NSAlert alloc] init];
        alert.messageText = @"Allow XRG to open at login";
        alert.informativeText = @"macOS needs your OK first. Turn XRG on under \"Open at Login\" in System Settings → General → Login Items.";
        [alert addButtonWithTitle:@"Open Login Items"];
        [alert addButtonWithTitle:@"Later"];
        if ([self runAlert:alert] == NSAlertFirstButtonReturn) [self openLoginItemsSettings];
    }
}

// Registers or unregisters the app with the system.  Returns NO and sets error on failure.
+ (BOOL)setRegistered:(BOOL)registered error:(NSError **)error {
    if (@available(macOS 13.0, *)) {
        SMAppService *service = SMAppService.mainAppService;
        return registered ? [service registerAndReturnError:error] : [service unregisterAndReturnError:error];
    }
    return NO;
}

+ (void)openLoginItemsSettings {
    if (@available(macOS 13.0, *)) {
        [SMAppService openSystemSettingsLoginItems];
    }
}

// macOS 12 and earlier have no API for this without a helper app, so explain the manual steps.
+ (void)explainManualSetup {
    NSAlert *alert = [[NSAlert alloc] init];
    alert.messageText = @"Add XRG to your login items";
    alert.informativeText = @"On this version of macOS, open System Preferences → Users & Groups, select your account, click Login Items, then click + and choose XRG.";
    [alert addButtonWithTitle:@"Open Users & Groups"];
    [alert addButtonWithTitle:@"OK"];
    if ([self runAlert:alert] == NSAlertFirstButtonReturn) {
        NSURL *pane = [NSURL fileURLWithPath:@"/System/Library/PreferencePanes/Accounts.prefPane"];
        if (![[NSWorkspace sharedWorkspace] openURL:pane]) {
            NSLog(@"XRG: couldn't open the Users & Groups preference pane.");
        }
    }
}

+ (NSModalResponse)runAlert:(NSAlert *)alert {
    [NSApp activateIgnoringOtherApps:YES];
    return [alert runModal];
}

@end
