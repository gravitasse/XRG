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
//  XRGAppDelegate.m
//

#import "XRGAppDelegate.h"
#import "XRGUpdateChecker.h"
#import "XRGCompat.h"
#import "XRGGraphWindow.h"
#import "XRGWindowFrame.h"
#import "XRG3DWindowController.h"
#import "definitions.h"

@interface XRGAppDelegate ()
@property (strong) NSArray *preferencesNibObjects;
@end

@implementation XRGAppDelegate

- (void)loadPreferencesNibIfNeeded {
    if (self.prefController) return;

    NSArray *topLevelObjects = nil;
    if ([[NSBundle mainBundle] loadNibNamed:@"Preferences" owner:self topLevelObjects:&topLevelObjects]) {
        self.preferencesNibObjects = topLevelObjects;
    }
    else {
        NSLog(@"[XRGAppDelegate] Failed to load the Preferences nib.");
    }
}

- (IBAction) showPrefs:(id)sender {
    [self loadPreferencesNibIfNeeded];
	
    // Settings also change outside Preferences (graph menus, the meter menu, themes, new sensors and
    // disks), so load every pane from the current settings each time the window is shown.
    [self.prefController setUpAllPanels];
    [self presentWindow:[self.prefController window]];
}

- (void) showPrefsWithPanel:(NSString *)panelName {
    [self loadPreferencesNibIfNeeded];

    // Load every pane from the current settings (see showPrefs:).
    [self.prefController setUpAllPanels];

    // Pick the pane first: it sets the window's size, which decides where the window fits.
    if ([panelName isEqualTo:@"CPU"])              [self.prefController CPU:self];
    else if ([panelName isEqualTo:@"RAM"])         [self.prefController RAM:self];
    else if ([panelName isEqualTo:@"Temperature"]) [self.prefController Temperature:self];
    else if ([panelName isEqualTo:@"Network"])     [self.prefController Network:self];
    else if ([panelName isEqualTo:@"Disk"])        [self.prefController Disk:self];
    else if ([panelName isEqualTo:@"Weather"])     [self.prefController Weather:self];
    else if ([panelName isEqualTo:@"Stocks"])      [self.prefController Stocks:self];
    else if ([panelName isEqualTo:@"General"])     [self.prefController General:self];
    else if ([panelName isEqualTo:@"Appearance"])  [self.prefController Colors:self];
    else if ([panelName isEqualTo:@"3DMode"])      [self.prefController ThreeDMode:self];

    [self presentWindow:[self.prefController window]];
}

- (IBAction)openSensorWindow:(id)sender {
    [self loadSensorWindowIfNeeded];
    [self presentWindow:self.sensorWindow];
    [[NSUserDefaults standardUserDefaults] setBool:YES forKey:XRG_showSensorWindow];
}

- (void)loadSensorWindowIfNeeded {
    if (!self.sensorViewController) {
        [NSBundle.mainBundle loadNibNamed:@"Sensors" owner:self topLevelObjects:nil];
    }
    [self.sensorWindow setLevel:NSNormalWindowLevel];
}

/// The screen the user is working on: the one under the mouse, since they just chose a menu item there.
- (NSScreen *)screenForPresentedWindows {
    NSPoint mouse = [NSEvent mouseLocation];
    for (NSScreen *screen in [NSScreen screens]) {
        if (NSMouseInRect(mouse, screen.frame, NO)) return screen;
    }
    return self.xrgGraphWindow.screen ?: [NSScreen mainScreen];
}

/// Shows a window the user asked for (Preferences, Sensors) in front of other apps' windows, on the
/// screen they're working on.  Without this it could open on another display, or behind the active
/// app: XRG usually isn't the active app when its window or menu bar meter is clicked.
- (void)presentWindow:(NSWindow *)window {
    if (!window) return;

    NSScreen *screen = [self screenForPresentedWindows];
    if (screen) {
        NSRect frame = XRGFrameForPresenting(window.frame, screen.visibleFrame);
        if (!NSEqualRects(frame, window.frame)) [window setFrame:frame display:NO];
    }

    [NSApp activateIgnoringOtherApps:YES];
    [window makeKeyAndOrderFront:self];
    // If macOS keeps another app active, the window still goes above that app's windows.
    [window orderFrontRegardless];
}

- (BOOL)windowShouldClose:(NSWindow *)sender {
    if (sender == self.sensorWindow) {
        [[NSUserDefaults standardUserDefaults] setBool:NO forKey:XRG_showSensorWindow];
    }

    return YES;
}

- (void)changeFont:(id)sender {
    NSFont *oldFont = [[self.xrgGraphWindow appSettings] graphFont];
    NSFont *newFont = [sender convertFont:oldFont];
    if (oldFont == newFont) return;
    [[self.xrgGraphWindow appSettings] setGraphFont:newFont];
    [[self.xrgGraphWindow moduleManager] graphFontChanged];
    
    return;
}

// Cleanup when the application exits caused by a restart or logout
- (void)NSWorkSpaceWillPowerOffNotification:(NSNotification *)aNotification {
    [self.xrgGraphWindow cleanupBeforeExiting];
}

- (void)applicationDidFinishLaunching:(NSNotification *)aNotification {
	[self.xrgGraphWindow.moduleManager windowChangedToSize:self.xrgGraphWindow.frame.size];
	
	if ([[NSUserDefaults standardUserDefaults] boolForKey:XRG_windowIsMinimized]) {
		// minimize the window.
		[self.xrgGraphWindow.backgroundView minimizeWindow];
		[self.xrgGraphWindow.backgroundView setClickedMinimized:YES];
	}

    if (self.xrgGraphWindow.appSettings.showMenuBarMeter) {
        [self.xrgGraphWindow setShowMenuBarMeter:YES];
    }

    if ([[NSUserDefaults standardUserDefaults] boolForKey:XRG_showSensorWindow]) {
        // Reopen it where it was left, without taking focus.
        [self loadSensorWindowIfNeeded];
        [self.sensorWindow orderFront:self];
    }

    [self addCheckForUpdatesToAppMenu];
    [self add3DModeToWindowMenu];

    if ([[NSUserDefaults standardUserDefaults] boolForKey:XRG_3DEnabled]) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [[XRG3DWindowController sharedController] open3DMode];
        });
    }

    // The automatic update check waits until XRG has settled in after launch.
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(10 * NSEC_PER_SEC)), dispatch_get_main_queue(), ^{
        [self.xrgGraphWindow checkServerForUpdates];
    });

    // This is an ugly hack, but we were running into an issue where the menubar wouldn't be selectable at launch until switching to another app and back to XRG (issue exists as of macOS 10.15).  This will perform that programmatically, and switches to the Dock so the user doesn't notice any UI changes.
    [[[NSRunningApplication runningApplicationsWithBundleIdentifier:@"com.apple.dock"] firstObject] activateWithOptions:0];
    dispatch_async(dispatch_get_main_queue(), ^{
        [NSApp activateIgnoringOtherApps:YES];
    });
}

- (IBAction)checkForUpdates:(id)sender {
    [[XRGUpdateChecker sharedChecker] checkNow];
}

- (IBAction)toggle3DMode:(id)sender {
    [[XRG3DWindowController sharedController] toggle3DMode];
}

// Adds "Check for Updates..." under "About XRG" in the app menu.
- (void)addCheckForUpdatesToAppMenu {
    NSMenu *appMenu = NSApp.mainMenu.itemArray.firstObject.submenu;
    if (!appMenu || [appMenu indexOfItemWithTarget:self andAction:@selector(checkForUpdates:)] >= 0) return;

    NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:@"Check for Updates…" action:@selector(checkForUpdates:) keyEquivalent:@""];
    item.target = self;
    NSInteger aboutIndex = -1;
    for (NSInteger i = 0; i < appMenu.numberOfItems; i++) {
        if ([[appMenu itemAtIndex:i].title hasPrefix:@"About"]) { aboutIndex = i; break; }
    }
    [appMenu insertItem:item atIndex:aboutIndex + 1];
}

// Adds "Toggle 3D Mode" (Cmd+3) to the Window menu.
- (void)add3DModeToWindowMenu {
    NSMenu *windowMenu = nil;
    for (NSMenuItem *top in NSApp.mainMenu.itemArray) {
        if ([top.title isEqualToString:@"Window"]) {
            windowMenu = top.submenu;
            break;
        }
    }
    if (!windowMenu || [windowMenu indexOfItemWithTarget:self andAction:@selector(toggle3DMode:)] >= 0) return;

    NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:@"Toggle 3D Mode" action:@selector(toggle3DMode:) keyEquivalent:@"3"];
    item.target = self;
    [windowMenu insertItem:[NSMenuItem separatorItem] atIndex:0];
    [windowMenu insertItem:item atIndex:0];
}

// Cleanup when the application is quit by the user.
- (void)applicationWillTerminate:(NSNotification *)aNotification {
    // Quitting doesn't close windows, so save what was changed in an open Preferences window.
    if (self.prefController.window.isVisible) [self.prefController save:self];
    [self.xrgGraphWindow cleanupBeforeExiting];
}

- (BOOL)application:(NSApplication *)theApplication openFile:(NSString *)filename {
    if ([filename length] == 0) return NO;

    NSDictionary *themeDictionary = [XRGCompat dictionaryFromPropertyListData:[NSData dataWithContentsOfFile:filename]];
    if (!themeDictionary) {
        [XRGCompat showAlertWithTitle:@"Error" message:@"The theme file opened is not a valid theme file."];
        return NO;
    }

    if (![self.xrgGraphWindow.appSettings readXTFDictionary:themeDictionary]) return NO;

    [self.xrgGraphWindow themeDidChange];
    [self.prefController setUpColorPanel];

    return YES;
}

- (XRGSettings *)appSettings {
    return [self.xrgGraphWindow appSettings];
}

- (XRGModuleManager *)moduleManager {
    return [self.xrgGraphWindow moduleManager];
}

@end
