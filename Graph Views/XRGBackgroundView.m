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
//  XRGBackgroundView.m
//

#import "XRGLoginItem.h"
#import "XRGBackgroundView.h"
#import "XRGUpdateChecker.h"
#import "XRGCompat.h"
#import "XRGThemes.h"
#import "definitions.h"
#import "XRGGraphWindow.h"
#import "XRGGenericView.h"
#import "XRGModule.h"
#import "XRGModuleManager.h"
#import "XRGAppDelegate.h"
#import "XRGPrefController.h"
#import "XRG3DWindowController.h"
#import <sys/sysctl.h>
#import <mach/mach.h>

// CPU use since the previous call, 0–1, for the minimized window's summary.  -1 until there are two samples.
static double XRGSummaryCPUFraction(void) {
    static host_cpu_load_info_data_t previous;
    static BOOL havePrevious = NO;
    host_cpu_load_info_data_t load;
    mach_msg_type_number_t count = HOST_CPU_LOAD_INFO_COUNT;
    if (host_statistics(mach_host_self(), HOST_CPU_LOAD_INFO, (host_info_t)&load, &count) != KERN_SUCCESS) return -1;

    double fraction = -1;
    if (havePrevious) {
        uint32_t busy = (load.cpu_ticks[CPU_STATE_USER] - previous.cpu_ticks[CPU_STATE_USER]) +
                        (load.cpu_ticks[CPU_STATE_SYSTEM] - previous.cpu_ticks[CPU_STATE_SYSTEM]) +
                        (load.cpu_ticks[CPU_STATE_NICE] - previous.cpu_ticks[CPU_STATE_NICE]);
        uint32_t idle = load.cpu_ticks[CPU_STATE_IDLE] - previous.cpu_ticks[CPU_STATE_IDLE];
        if (busy + idle > 0) fraction = (double)busy / (double)(busy + idle);
    }
    previous = load;
    havePrevious = YES;
    return fraction;
}

// Memory in use (app + wired + compressed, as Activity Monitor counts it), 0–1, or -1.
static double XRGSummaryMemoryFraction(void) {
    vm_statistics64_data_t vm;
    mach_msg_type_number_t count = HOST_VM_INFO64_COUNT;
    if (host_statistics64(mach_host_self(), HOST_VM_INFO64, (host_info64_t)&vm, &count) != KERN_SUCCESS) return -1;
    UInt64 total = NSProcessInfo.processInfo.physicalMemory;
    if (total == 0) return -1;
    UInt64 appPages = vm.internal_page_count > vm.purgeable_count ? vm.internal_page_count - vm.purgeable_count : 0;
    UInt64 used = (appPages + vm.wire_count + vm.compressor_page_count) * (UInt64)vm_kernel_page_size;
    return MIN(1.0, (double)used / (double)total);
}

@implementation XRGBackgroundView {
    double lastSummaryCPU;
    double lastSummaryMemory;
}

- (void)awakeFromNib {
    lastSummaryCPU = -1;
    lastSummaryMemory = -1;
    [super awakeFromNib];
    
    parentWindow = (XRGGraphWindow *)[self window]; 
    
    appSettings = [parentWindow appSettings];
    moduleManager = [parentWindow moduleManager];
    
	self.hostname = @"XRG";
	[self getHostname];
	
    // Find out whether or not the App's UI is being displayed.
    uiIsHidden = [[NSUserDefaults standardUserDefaults] boolForKey:XRG_isDockIconHidden];
    if (!uiIsHidden) {
        [self showUI:nil];
    }
    
    isVertical = YES;
    inInner = inOuter = inHeader = NO;
    self.clickedMinimized = NO;
    lastWidth = [self frame].size.width;
    
    [self registerForDraggedTypes:@[NSPasteboardTypeFileURL]];
    
    [parentWindow setBackgroundView: self];
}

- (void)setFrame:(NSRect)frame {
	[super setFrame:frame];
	[parentWindow.moduleManager windowChangedToSize:self.frame.size];
}

- (void)offsetDrawingOrigin:(NSSize)offset {
    [self translateOriginToPoint: NSMakePoint(offset.width, offset.height)];
}

- (NSBezierPath *)outerPath {
    int borderWidth = [parentWindow borderWidth];

    return [NSBezierPath bezierPathWithRoundedRect:self.bounds xRadius:borderWidth yRadius:borderWidth];
}

- (NSBezierPath *)innerPath {
    int borderWidth = [parentWindow borderWidth];
    NSRect tmpRect = [self bounds];
    tmpRect.origin.x += borderWidth;
    tmpRect.origin.y = tmpRect.size.height - borderWidth - [appSettings textRectHeight];
    tmpRect.size.width -= borderWidth * 2;
    tmpRect.size.height = [appSettings textRectHeight];

    return [NSBezierPath bezierPathWithRoundedRect:tmpRect xRadius:borderWidth yRadius:borderWidth];
}

- (void)drawRect:(NSRect)rect{
    // Rotate the coordinate system if necessary
    if (![moduleManager graphOrientationVertical] && isVertical) {
        // first update our size:
        NSRect f = [parentWindow frame];
        f.origin = [self frame].origin;
        [self setFrame:f];
        // switch from vertical to horizontal
        [self setBoundsRotation: 90];
        [self translateOriginToPoint: NSMakePoint(0, 0 - [self frame].size.width)];
        isVertical = NO;
        lastWidth = [self frame].size.width;
    }
    if ([moduleManager graphOrientationVertical] && !isVertical) {
        // first update our size:
        NSRect f = [parentWindow frame];
        f.origin = [self frame].origin;
        [self setFrame:f];
        // switch from horizontal to vertical
        [self translateOriginToPoint: NSMakePoint(0, lastWidth)];
        [self setBoundsRotation: 0];
        [self setAutoresizesSubviews:YES];
        isVertical = YES;
    }
    
    if (!isVertical) {
        if (lastWidth != [self frame].size.width) {
            [self translateOriginToPoint:NSMakePoint(0, 0 - ([self frame].size.width - lastWidth))];
            lastWidth = [self frame].size.width;
        }
    }
	
    NSGraphicsContext *gc = [NSGraphicsContext currentContext]; 
    
    // Draw the border
    [[appSettings borderColor] set];
    NSBezierPath *borderPath = [self outerPath];
    
    NSBezierPath *excludePath = [NSBezierPath bezierPath];
    for (XRGModule *module in parentWindow.moduleManager.displayList) {
        NSRect graphRect = module.reference.frame;
        graphRect = [self convertRect:module.reference.bounds fromView:module.reference];
        [excludePath appendBezierPath:[NSBezierPath bezierPathWithRect:graphRect]];
    }

    [borderPath appendBezierPath:[excludePath bezierPathByReversingPath]];
    [borderPath fill];

    // Draw the title background
    [[appSettings backgroundColor] set];
    [[self innerPath] fill];
    
    // Draw the title
    int borderWidth = [parentWindow borderWidth];
    NSRect titleRect = NSMakeRect(borderWidth,
                                  [self bounds].size.height - borderWidth - [appSettings textRectHeight],
                                  [self bounds].size.width - 2 * borderWidth,
                                  [appSettings textRectHeight]);
    NSRectFill(titleRect);
    
    [gc setShouldAntialias:YES];

    NSString *title = [appSettings windowTitle];
    NSString *summary = ([parentWindow minimized] && [appSettings showSummary]) ? [self summaryString] : nil;
    if (summary) {
        [summary drawInRect:titleRect withAttributes:[appSettings alignCenterAttributes]];
    }
    else if (!title || [title isEqualToString:@""]) {
		[self.hostname drawInRect:titleRect withAttributes:[appSettings alignCenterAttributes]];
    }
    else {
        [title drawInRect:titleRect withAttributes:[appSettings alignCenterAttributes]];
    }
    
    [gc setShouldAntialias:YES];
}

// "CPU 23%  Mem 61%": what the title bar shows while the window is minimized, if Show Summary
// Statistics is on.  It falls back to the title until there is a reading.
// Readings are taken on the graph timer (updateSummary), so the CPU figure covers a whole interval.
- (void)updateSummary {
    double cpu = XRGSummaryCPUFraction();
    if (cpu >= 0) lastSummaryCPU = cpu;
    lastSummaryMemory = XRGSummaryMemoryFraction();
    [self setNeedsDisplay:YES];
}

- (NSString *)summaryString {
    double memory = lastSummaryMemory;
    if (lastSummaryCPU < 0 || memory < 0) return nil;

    NSString *full = [NSString stringWithFormat:@"CPU %.0f%%  Mem %.0f%%", lastSummaryCPU * 100, memory * 100];
    CGFloat available = [parentWindow minimized] ? [self bounds].size.width - 2 * [parentWindow borderWidth] : CGFLOAT_MAX;
    if ([full sizeWithAttributes:[appSettings alignCenterAttributes]].width <= available) return full;
    return [NSString stringWithFormat:@"%.0f%% %.0f%%", lastSummaryCPU * 100, memory * 100];
}

- (void)getHostname {
	// Run this in a background thread because it might take a little bit of time.
	dispatch_async(dispatch_get_global_queue(DISPATCH_QUEUE_PRIORITY_DEFAULT, 0), ^{
		NSProcessInfo *proc = [NSProcessInfo processInfo];
		NSString *s = [proc hostName];
		NSRange r = [s rangeOfString:@"."];
		
		NSString *newHostname = @"XRG";
		if (r.location == NSNotFound) {
			if ([s length] > 0)	newHostname = s;
		}
		else {
			if (r.location != 0) newHostname = [s substringToIndex:r.location];
		}
		self.hostname = newHostname;

		dispatch_async(dispatch_get_main_queue(), ^{
			[self setNeedsDisplay:YES];
		});
	});

	@autoreleasepool {
	}
}

- (BOOL)shouldDelayWindowOrderingForEvent:(NSEvent *)theEvent {       
    return YES;
}

- (BOOL)acceptsFirstMouse:(NSEvent *)theEvent {       
    return YES;
}

- (BOOL)acceptsMouseMovedEvents {       
    return YES;
}

- (void)mouseDownAction:(NSEvent *)theEvent { 
    // A Background-level window stays behind other windows when clicked.
    if ([appSettings windowLevel] == -1) [NSApp preventWindowOrdering];
 	NSInteger originalWindowLevel = [parentWindow level];
	viewPointClicked = [self convertPoint:[theEvent locationInWindow] fromView:nil];

    // if it's a double click in the title bar, minimize the window
    if ([theEvent clickCount] == 2) { 
		NSRect frame    = [self bounds];
		int borderWidth = [parentWindow borderWidth];
		NSRect headerRect = NSMakeRect(frame.origin.x + borderWidth, frame.origin.y + frame.size.height - borderWidth - [appSettings textRectHeight], frame.size.width, [appSettings textRectHeight]);
        if (NSPointInRect(viewPointClicked, headerRect)) {
            if ([parentWindow minimized]) {
                self.clickedMinimized = NO;
                [self expandWindow];
            }
            else {
                if (self.clickedMinimized == NO) {
                    self.clickedMinimized = YES;
                    [self minimizeWindow];
                }
                else {
                    self.clickedMinimized = NO;
                    
                    // If the window was brought to the front when expanding, we need to put it back.
                    [parentWindow setLevel:originalWindowLevel];
                }
            }
        }
    }
}

- (void)mouseDragged:(NSEvent *)theEvent {
    [parentWindow mouseDragged:theEvent];
}

- (void)mouseUp:(NSEvent *)theEvent {
    [parentWindow mouseUp:theEvent];
}

- (void)minimizeWindow {
    if ([parentWindow minimized]) return;
    
    int i;
    NSRect windowFrame;
    
    // Figure out what the new rect should be and save the old rect.
    if ([moduleManager graphOrientationVertical]) {
        windowFrame = [parentWindow frame];
        unminimizedRect = windowFrame;
        
        if ([appSettings minimizeUpDown] == 0) { // minimize up
            windowFrame.origin.y = windowFrame.origin.y + windowFrame.size.height - ((2 * [parentWindow borderWidth]) + [appSettings textRectHeight]);
            windowFrame.size.height = (2 * [parentWindow borderWidth]) + [appSettings textRectHeight];
        }
        else { // minimize down
            windowFrame.size.height = (2 * [parentWindow borderWidth]) + [appSettings textRectHeight];
        }
        
        [parentWindow setMinimized:YES];
        [parentWindow setMinSize:[moduleManager getMinSize]];
    }
    else {
        windowFrame = [parentWindow frame];
        unminimizedRect = windowFrame;
        
        if ([appSettings minimizeUpDown] == 0) { // minimize left
            windowFrame.size.width = (2 * [parentWindow borderWidth]) + [appSettings textRectHeight];
        }
        else { // minimize right
            windowFrame.origin.x = windowFrame.origin.x + windowFrame.size.width - ((2 * [parentWindow borderWidth]) + [appSettings textRectHeight]);
            windowFrame.size.width = (2 * [parentWindow borderWidth]) + [appSettings textRectHeight];
        }
        
        [parentWindow setMinimized:YES];
        [parentWindow setMinSize:[moduleManager getMinSize]];
    }

    // Hide the modules.
    NSArray *a = [moduleManager displayList];
    for (i = 0; i < [a count]; i++) {
        XRGGenericView *ref = [a[i] reference];
        if (ref != nil) {
            [ref setHidden:YES];
        }
    }
    
    // Resize the window.
	[parentWindow setFrame:windowFrame display:YES animate:YES];
    
    // Put the window level back where it was.
    if ([appSettings foregroundWhenExpanding]) {
        [parentWindow setWindowLevelHelper:[appSettings windowLevel]];
    }
	
	// Save in the preferences.
	[[NSUserDefaults standardUserDefaults] setBool:YES forKey:XRG_windowIsMinimized];
}

- (void)expandWindow {
    if (![parentWindow minimized]) return;

    int i;
    NSRect windowFrame;
    
    // Figure out what our new rect should be.
    if ([moduleManager graphOrientationVertical]) {
        windowFrame = [parentWindow frame];
		if ([appSettings minimizeUpDown] == 0) { // maximize down
			windowFrame.origin.y -= unminimizedRect.size.height - windowFrame.size.height;
		}
		else { // maximize up
			// windowFrame.origin.y is fine as-is
		}
        windowFrame.size.height = unminimizedRect.size.height;
        [parentWindow setMinimized:NO];
        [parentWindow setMinSize:[moduleManager getMinSize]];
    }
    else {
        windowFrame = [parentWindow frame];
		if ([appSettings minimizeUpDown] == 0) { // maximize right
			// windowFrame.origin.x is fine as-is
		}
		else { // maximize left
			windowFrame.origin.x -= unminimizedRect.size.width - windowFrame.size.width;
		}
        windowFrame.size.width = unminimizedRect.size.width;
        [parentWindow setMinimized:NO];
        [parentWindow setMinSize:[moduleManager getMinSize]];
    }
        
    if ([appSettings foregroundWhenExpanding])
        [parentWindow setLevel:NSFloatingWindowLevel];

    // Finally, resize the window.
	[parentWindow setFrame:windowFrame display:YES animate:YES];
	
	// Show the modules again.
    NSArray *a = [moduleManager displayList];
    for (i = 0; i < [a count]; i++) {
        XRGGenericView *ref = [a[i] reference];
        if (ref != nil) {
            [ref setHidden:NO];
            [ref setNeedsDisplay:YES];
        }
    }
    	
	// Save in the preferences.
	[[NSUserDefaults standardUserDefaults] setBool:NO forKey:XRG_windowIsMinimized];
}

- (NSMenu *)menuForEvent:(NSEvent *)theEvent {
    NSMenu *myMenu = [[NSMenu alloc] initWithTitle:@"XRG"];

    [myMenu addItemWithTitle:@"About XRG" action:@selector(openAboutBox:) keyEquivalent:@""];
    [myMenu addItemWithTitle:@"Check for Updates…" action:@selector(checkForUpdates:) keyEquivalent:@""];
    NSMenuItem *loginItem = [myMenu addItemWithTitle:@"Open at Login" action:@selector(toggleOpenAtLogin:) keyEquivalent:@""];
    loginItem.state = [XRGLoginItem isOn] ? NSControlStateValueOn : NSControlStateValueOff;
    [myMenu addItemWithTitle:@"XRG Help" action:@selector(openHelp:) keyEquivalent:@""];
    [myMenu addItem:[NSMenuItem separatorItem]];

    if (uiIsHidden) {
        [myMenu addItemWithTitle:@"Show XRG Dock Icon" action:@selector(showUI:) keyEquivalent:@""];
    }
    else {
        [myMenu addItemWithTitle:@"Hide XRG Dock Icon (After Restart)" action:@selector(hideUI:) keyEquivalent:@""];
    }
    [myMenu addItem:[NSMenuItem separatorItem]];

    [self addCommonItemsToMenu:myMenu];
    [XRGBackgroundView setTarget:self forUntargetedItemsInMenu:myMenu];
    return myMenu;
}

+ (void)setTarget:(id)target forUntargetedItemsInMenu:(NSMenu *)menu {
    for (NSMenuItem *item in menu.itemArray) {
        if (item.action && !item.target && [target respondsToSelector:item.action]) {
            item.target = target;
        }
        if (item.submenu) {
            [self setTarget:target forUntargetedItemsInMenu:item.submenu];
        }
    }
}

- (void)addCommonItemsToMenu:(NSMenu *)menu {
    BOOL is3DOpen = [XRG3DWindowController sharedController].is3DOpen;
    NSMenuItem *item3D = [[NSMenuItem alloc] initWithTitle:(is3DOpen ? @"Close 3D Mode" : @"Open 3D Mode") action:@selector(toggle3DModeFromMenu:) keyEquivalent:@"3"];
    item3D.target = self;
    [menu addItem:item3D];

    NSMenuItem *prefs3D = [[NSMenuItem alloc] initWithTitle:@"3D Mode Preferences…" action:@selector(open3DModePreferences:) keyEquivalent:@""];
    prefs3D.target = self;
    [menu addItem:prefs3D];

    [menu addItem:[NSMenuItem separatorItem]];

    [self addAppearanceItemsToMenu:menu];
    [self addLayoutItemsToMenu:menu];

    [menu addItem:[NSMenuItem separatorItem]];

    NSMenuItem *prefs = [[NSMenuItem alloc] initWithTitle:@"Preferences..." action:@selector(openPreferences:) keyEquivalent:@""];
    prefs.target = self;
    [menu addItem:prefs];

    NSMenuItem *quit = [[NSMenuItem alloc] initWithTitle:@"Quit XRG" action:@selector(quit:) keyEquivalent:@""];
    quit.target = self;
    [menu addItem:quit];
}

- (void)addLayoutItemsToMenu:(NSMenu *)menu {
    NSMenu *layoutMenu = [[NSMenu alloc] initWithTitle:@"Layout"];
    BOOL vertical = [[parentWindow moduleManager] graphOrientationVertical];

    NSMenuItem *verticalItem = [[NSMenuItem alloc] initWithTitle:@"Vertical (Stacked)" action:@selector(setVerticalLayout:) keyEquivalent:@""];
    verticalItem.target = self;
    verticalItem.state = vertical ? NSControlStateValueOn : NSControlStateValueOff;
    [layoutMenu addItem:verticalItem];

    NSMenuItem *horizontalItem = [[NSMenuItem alloc] initWithTitle:@"Horizontal (Side by Side)" action:@selector(setHorizontalLayout:) keyEquivalent:@""];
    horizontalItem.target = self;
    horizontalItem.state = vertical ? NSControlStateValueOff : NSControlStateValueOn;
    [layoutMenu addItem:horizontalItem];

    [layoutMenu addItem:[NSMenuItem separatorItem]];
    NSMenuItem *header = [[NSMenuItem alloc] initWithTitle:@"Show Graphs" action:nil keyEquivalent:@""];
    header.enabled = NO;
    [layoutMenu addItem:header];

    NSDictionary<NSString *, NSString *> *keys = [XRGGraphWindow moduleDisplayDefaultsKeys];
    NSArray<XRGModule *> *modules = [[[parentWindow moduleManager] moduleList] sortedArrayUsingComparator:^NSComparisonResult(XRGModule *m1, XRGModule *m2) {
        return [@(m1.displayOrder) compare:@(m2.displayOrder)];
    }];
    for (XRGModule *module in modules) {
        if (module.isEmptyModule || keys[module.name] == nil) continue;

        NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:module.name action:@selector(toggleModuleFromMenu:) keyEquivalent:@""];
        item.target = self;
        item.representedObject = module.name;
        item.state = module.isDisplayed ? NSControlStateValueOn : NSControlStateValueOff;
        item.indentationLevel = 1;
        [layoutMenu addItem:item];
    }

    [layoutMenu addItem:[NSMenuItem separatorItem]];
    NSMenuItem *equalize = [[NSMenuItem alloc] initWithTitle:@"Equalize Graph Sizes" action:@selector(equalizeModuleSizes:) keyEquivalent:@""];
    equalize.target = self;
    [layoutMenu addItem:equalize];

    NSMenuItem *layoutItem = [[NSMenuItem alloc] initWithTitle:@"Layout" action:nil keyEquivalent:@""];
    layoutItem.submenu = layoutMenu;
    [menu addItem:layoutItem];
}

- (void)setVerticalLayout:(id)sender {
    [parentWindow setGraphOrientationVerticalTo:YES];
}

- (void)setHorizontalLayout:(id)sender {
    [parentWindow setGraphOrientationVerticalTo:NO];
}

- (void)toggleModuleFromMenu:(NSMenuItem *)sender {
    if (![sender.representedObject isKindOfClass:[NSString class]]) return;
    [parentWindow setModuleNamed:sender.representedObject displayed:(sender.state != NSControlStateValueOn)];
}

- (void)equalizeModuleSizes:(id)sender {
    [parentWindow resetModuleSizes];
}

- (void)addAppearanceItemsToMenu:(NSMenu *)menu {
    NSMenu *modeMenu = [[NSMenu alloc] initWithTitle:@"Appearance"];
    NSArray *modes = @[@[@"Match System", @(XRGAppearanceModeSystem)], @[@"Light", @(XRGAppearanceModeLight)], @[@"Dark", @(XRGAppearanceModeDark)]];
    for (NSArray *mode in modes) {
        NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:mode[0] action:@selector(setAppearanceModeFromMenu:) keyEquivalent:@""];
        item.target = self;
        item.tag = [mode[1] integerValue];
        item.state = (parentWindow.appearanceMode == item.tag) ? NSControlStateValueOn : NSControlStateValueOff;
        [modeMenu addItem:item];
    }
    NSMenuItem *modeItem = [[NSMenuItem alloc] initWithTitle:@"Appearance" action:nil keyEquivalent:@""];
    modeItem.submenu = modeMenu;
    [menu addItem:modeItem];

    NSString *currentTheme = [[NSUserDefaults standardUserDefaults] stringForKey:XRG_themeName];

    NSMenu *themeMenu = [[NSMenu alloc] initWithTitle:@"Theme"];
    for (NSString *themeName in [XRGThemes themeNames]) {
        NSMenuItem *themeItem = [[NSMenuItem alloc] initWithTitle:themeName action:@selector(applyThemeFromMenu:) keyEquivalent:@""];
        themeItem.target = self;
        themeItem.representedObject = themeName;
        themeItem.state = [themeName isEqualToString:currentTheme] ? NSControlStateValueOn : NSControlStateValueOff;
        [themeMenu addItem:themeItem];
    }
    [themeMenu addItem:[NSMenuItem separatorItem]];
    NSMenuItem *customize = [[NSMenuItem alloc] initWithTitle:@"Customize Colors..." action:@selector(openAppearancePreferences:) keyEquivalent:@""];
    customize.target = self;
    [themeMenu addItem:customize];

    NSMenuItem *themeItem = [[NSMenuItem alloc] initWithTitle:@"Theme" action:nil keyEquivalent:@""];
    themeItem.submenu = themeMenu;
    [menu addItem:themeItem];

    NSMenuItem *modern = [[NSMenuItem alloc] initWithTitle:@"Modern Graph Style" action:@selector(toggleModernGraphs:) keyEquivalent:@""];
    modern.target = self;
    modern.state = [appSettings modernGraphs] ? NSControlStateValueOn : NSControlStateValueOff;
    [menu addItem:modern];

    NSMenuItem *meter = [[NSMenuItem alloc] initWithTitle:@"Show Menu Bar Meter" action:@selector(toggleMenuBarMeter:) keyEquivalent:@""];
    meter.target = self;
    meter.state = [appSettings showMenuBarMeter] ? NSControlStateValueOn : NSControlStateValueOff;
    [menu addItem:meter];
}

- (void)setAppearanceModeFromMenu:(NSMenuItem *)sender {
    [parentWindow setAppearanceMode:(XRGAppearanceMode)sender.tag];
}

- (void)applyThemeFromMenu:(NSMenuItem *)sender {
    if (![sender.representedObject isKindOfClass:[NSString class]]) return;
    [parentWindow applyThemeNamed:sender.representedObject];
}

- (void)toggleModernGraphs:(NSMenuItem *)sender {
    [parentWindow setModernGraphs:![appSettings modernGraphs]];
}

- (void)toggleMenuBarMeter:(NSMenuItem *)sender {
    [parentWindow setShowMenuBarMeter:![appSettings showMenuBarMeter]];
}

- (void)openAppearancePreferences:(id)sender {
    [[parentWindow controller] showPrefsWithPanel:@"Appearance"];
}

- (void)toggle3DModeFromMenu:(id)sender {
    [[XRG3DWindowController sharedController] toggle3DMode];
}

- (void)open3DModePreferences:(id)sender {
    [[parentWindow controller] showPrefsWithPanel:@"3DMode"];
}

- (void)openAboutBox:(NSEvent *)theEvent {
    [[NSApplication sharedApplication] orderFrontStandardAboutPanel:self];
}

- (void)checkForUpdates:(id)sender {
    [[XRGUpdateChecker sharedChecker] checkNow];
}

- (void)toggleOpenAtLogin:(id)sender {
    [XRGLoginItem toggleFromUserInterface];
}

- (void)openHelp:(NSEvent *)theEvent {
    [[NSApplication sharedApplication] showHelp:self];
}

- (void)openPreferences:(NSEvent *)theEvent {
    [[parentWindow controller] showPrefsWithPanel:@"General"];
}

- (void)hideUI:(NSEvent *)theEvent {
    uiIsHidden = YES;
    
    [[NSUserDefaults standardUserDefaults] setBool:uiIsHidden forKey:XRG_isDockIconHidden];
    
    NSString *message = [appSettings showMenuBarMeter]
        ? @"Please re-launch XRG for changes to take effect.  You can reach XRG from its menu bar meter."
        : @"Please re-launch XRG for changes to take effect.  Tip: turn on Show Menu Bar Meter so XRG stays one click away.";
    [XRGCompat showAlertWithTitle:@"Hiding the XRG Dock Icon" message:message];
}

- (void)showUI:(NSEvent *)theEvent {
    [NSApp setActivationPolicy: NSApplicationActivationPolicyRegular];
    uiIsHidden = NO;
    
    [[NSUserDefaults standardUserDefaults] setBool:uiIsHidden forKey:XRG_isDockIconHidden];
}

- (void)quit:(NSEvent *)theEvent {
    [[NSApplication sharedApplication] terminate:self];
} 

- (NSDragOperation)draggingEntered:(id <NSDraggingInfo>)sender {
    if (!([sender draggingSourceOperationMask] & NSDragOperationCopy)) return NSDragOperationNone;

    NSArray<NSURL *> *urls = [[sender draggingPasteboard] readObjectsForClasses:@[[NSURL class]] options:@{NSPasteboardURLReadingFileURLsOnlyKey: @YES}];
    if (urls.count == 1 && [urls[0].pathExtension isEqualToString:@"xtf"]) {
        return NSDragOperationCopy;
    }

    return NSDragOperationNone;
}

- (BOOL)performDragOperation:(id <NSDraggingInfo>)sender {
    NSArray<NSURL *> *urls = [[sender draggingPasteboard] readObjectsForClasses:@[[NSURL class]] options:@{NSPasteboardURLReadingFileURLsOnlyKey: @YES}];

    // Check the same conditions as in draggingEntered:
    if (urls.count != 1 || ![urls[0].pathExtension isEqualToString:@"xtf"]) return NO;

    NSDictionary *themeDictionary = [XRGCompat dictionaryFromPropertyListData:[NSData dataWithContentsOfURL:urls[0]]];
    if (!themeDictionary) {
        [XRGCompat showAlertWithTitle:@"Error" message:@"The theme file dragged is not a valid theme file."];
        return NO;
    }

    if (![appSettings readXTFDictionary:themeDictionary]) return NO;

    [parentWindow themeDidChange];
    [[(XRGAppDelegate *)[NSApp delegate] prefController] setUpColorPanel];

    return YES;
}

- (void)updateTrackingAreas {
    [super updateTrackingAreas];

    if (self.trackingArea) {
        [self removeTrackingArea:self.trackingArea];
        self.trackingArea = nil;
    }

    self.trackingArea = [[NSTrackingArea alloc] initWithRect:self.bounds
                                                     options:(NSTrackingMouseEnteredAndExited | NSTrackingActiveAlways)
                                                       owner:self
                                                    userInfo:nil];
    [self addTrackingArea:self.trackingArea];
}

- (void)mouseEntered:(NSEvent *)theEvent {
	//    NSLog(@"mouseEntered start\n");
	if (self.clickedMinimized && [appSettings autoExpandGraph]) {
		[self expandWindow];
	}
}

- (void)mouseExited:(NSEvent *)theEvent {
	//    NSLog(@"mouseEntered start\n");
	if (self.clickedMinimized && [appSettings autoExpandGraph]) {
		[self minimizeWindow];
	}
}

@end
