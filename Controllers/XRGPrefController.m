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
//  PrefController.m
//

#import "XRGPrefController.h"
#import "XRGCompat.h"
#import "XRGAppDelegate.h"
#import "XRGGraphWindow.h"
#import "definitions.h"
#import "XRGLoginItem.h"
#import "XRG3DWindowController.h"
#import "XRG3DRendererProtocol.h"

static NSString * const XRGWeatherStationListURL = @"https://download.gauchosoft.com/xrg/stations.txt";

@implementation XRGPrefController
- (void)awakeFromNib {
    // Create a toolbar
    toolbar = [[NSToolbar alloc] initWithIdentifier:@"preferenceToolbar"];
    
    // instantiate the dictionary that will hold the toolbar item list
    toolbarItems = [NSMutableDictionary dictionary];
   
    // add the General toolbar item
    NSToolbarItem *item = [[NSToolbarItem alloc] initWithItemIdentifier:@"General"];
    [item setLabel:@"General"];
    [item setPaletteLabel:@"General"];
    [item setToolTip:@"General Graph Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-General.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(General:)];
    toolbarItems[@"General"] = item;

    // add the Appearance toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"Colors"];
    [item setLabel:@"Appearance"];
    [item setPaletteLabel:@"Appearance"];
    [item setToolTip:@"Graph Color, Opacity, and Font Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-Appearance.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(Colors:)];
    toolbarItems[@"Appearance"] = item;
    
    // add the CPU toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"CPU"];
    [item setLabel:@"CPU"];
    [item setPaletteLabel:@"CPU"];
    [item setToolTip:@"CPU Graph Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-CPU.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(CPU:)];
    toolbarItems[@"CPU"] = item;
    
    // add the Memory toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"RAM"];
    [item setLabel:@"Memory"];
    [item setPaletteLabel:@"Memory"];
    [item setToolTip:@"Memory Graph Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-Memory.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(RAM:)];
    toolbarItems[@"RAM"] = item;

    // add the Temperature toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"Temperature"];
    [item setLabel:@"Temperature"];
    [item setPaletteLabel:@"Temperature"];
    [item setToolTip:@"Temperature Graph Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-Temperature.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(Temperature:)];
    toolbarItems[@"Temperature"] = item;
    
    // add the Network toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"Network"];
    [item setLabel:@"Network"];
    [item setPaletteLabel:@"Network"];
    [item setToolTip:@"Network Graph Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-Network.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(Network:)];
    toolbarItems[@"Network"] = item;

    // add the Disk toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"Disk"];
    [item setLabel:@"Disk"];
    [item setPaletteLabel:@"Disk"];
    [item setToolTip:@"Disk Graph Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-Disk.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(Disk:)];
    toolbarItems[@"Disk"] = item;
     
    // add the Weather toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"Weather"];
    [item setLabel:@"Weather"];
    [item setPaletteLabel:@"Weather"];
    [item setToolTip:@"Weather Graph Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-Weather.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(Weather:)];
    toolbarItems[@"Weather"] = item;

    // add the Stocks toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"Stocks"];
    [item setLabel:@"Stocks"];
    [item setPaletteLabel:@"Stocks"];
    [item setToolTip:@"Stock Graph Options"];
    [item setImage:[NSImage imageNamed:@"Preferences-Stocks.tiff"]];
    [item setTarget:self];
    [item setAction:@selector(Stocks:)];
    toolbarItems[@"Stocks"] = item;

    // add the 3D Mode toolbar item
    item = [[NSToolbarItem alloc] initWithItemIdentifier:@"3DMode"];
    [item setLabel:@"3D Mode"];
    [item setPaletteLabel:@"3D Mode"];
    [item setToolTip:@"3D Visualization, Waterfall Spectrogram & Engine Options"];
    [item setImage:[self threeDToolbarIcon]];
    [item setTarget:self];
    [item setAction:@selector(ThreeDMode:)];
    toolbarItems[@"3DMode"] = item;

    // we want to handle the actions for the toolbar
    [toolbar setDelegate:self];
	[toolbar setSelectedItemIdentifier:@"General"];
	[window setTitle:@"General Preferences"];
    if (@available(macOS 11.0, *)) {
        // The standard Settings look: centered icons under the title, all nine of them visible.
        window.toolbarStyle = NSWindowToolbarStylePreference;
    }

    // set the GeneralPrefView as the default
    [self showPane:GeneralPrefView animate:NO];
    
    // turn off the customization palette.  
    [toolbar setAllowsUserCustomization:NO];

    // tell the toolbar that it should not save any configuration changes to user defaults.  
    [toolbar setAutosavesConfiguration: NO]; 
    
    [toolbar setDisplayMode: NSToolbarDisplayModeIconAndLabel];  
    [window setToolbar:toolbar];                             // install the toolbar.


    // Now do other initializations of the preference controls.
    [[NSColorPanel sharedColorPanel] setContinuous:YES];
    
    self.xrgGraphWindow = [(XRGAppDelegate *)[NSApp delegate] xrgGraphWindow];
    
    // Initialize the panel outlets
    [self setUpAllPanels];

    // Open at Login can also be changed from the menus or in System Settings, so keep it current.
    [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(refreshOpenAtLogin) name:XRGLoginItemDidChangeNotification object:nil];
    [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(refreshOpenAtLogin) name:NSApplicationDidBecomeActiveNotification object:nil];
    [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(refreshOpenAtLogin) name:NSWindowDidBecomeKeyNotification object:window];
    [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(refresh3DStatus) name:XRG3DStateDidChangeNotification object:nil];
}

- (void)refreshOpenAtLogin {
    if (!openAtLoginCheckbox) return;
    XRGLoginItemState state = [XRGLoginItem state];
    openAtLoginCheckbox.state = [XRGLoginItem isOn] ? NSControlStateValueOn : NSControlStateValueOff;
    switch (state) {
        case XRGLoginItemStateNeedsApproval:
            openAtLoginCheckbox.toolTip = @"Waiting for your OK in System Settings → General → Login Items.";
            break;
        case XRGLoginItemStateUnsupported:
            openAtLoginCheckbox.toolTip = @"On this version of macOS, add XRG in System Preferences → Users & Groups → Login Items.";
            break;
        default:
            openAtLoginCheckbox.toolTip = @"Start XRG automatically when you log in. Also in System Settings → General → Login Items.";
            break;
    }
}

- (IBAction)toggleOpenAtLogin:(id)sender {
    [XRGLoginItem toggleFromUserInterface];
    [self refreshOpenAtLogin];
}

- (void)setUpAllPanels {
    [self setUpGeneralPanel];
    [self setUpColorPanel];
    [self setUpCPUPanel];
    [self setUpMemoryPanel];
    [self setUpTemperaturePanel];
    [self setUpNetworkPanel];
    [self setUpDiskPanel];
    [self setUpWeatherPanel];
    [self setUpStockPanel];
    [self setUp3DPanel];
}

// Finds a control the nib has no outlet for.
static id XRGFindSubview(NSView *root, BOOL (^match)(NSView *view)) {
    for (NSView *sub in root.subviews) {
        if (match(sub)) return sub;
        id found = XRGFindSubview(sub, match);
        if (found) return found;
    }
    return nil;
}

- (IBAction)save:(id)sender {
    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
        
    [defs setFloat: [backgroundTransparency floatValue] forKey:XRG_backgroundTransparency];
    [defs setFloat: [graphBGTransparency floatValue]    forKey:XRG_graphBGTransparency];
    [defs setFloat: [graphFG1Transparency floatValue]   forKey:XRG_graphFG1Transparency];
    [defs setFloat: [graphFG2Transparency floatValue]   forKey:XRG_graphFG2Transparency];
    [defs setFloat: [graphFG3Transparency floatValue]   forKey:XRG_graphFG3Transparency];
    [defs setFloat: [borderTransparency floatValue]     forKey:XRG_borderTransparency];
    [defs setFloat: [textTransparency floatValue]       forKey:XRG_textTransparency];
    
    [defs setObject:
        [XRGCompat archivedDataWithObject:[backgroundColorWell color]]
        forKey: XRG_backgroundColor
    ];
    [defs setObject:
        [XRGCompat archivedDataWithObject:[graphBGColorWell color]]
        forKey: XRG_graphBGColor
    ];
    [defs setObject:
        [XRGCompat archivedDataWithObject:[graphFG1ColorWell color]]
        forKey: XRG_graphFG1Color
    ];
    [defs setObject:
        [XRGCompat archivedDataWithObject:[graphFG2ColorWell color]]
        forKey: XRG_graphFG2Color
    ];
    [defs setObject:
        [XRGCompat archivedDataWithObject:[graphFG3ColorWell color]]
        forKey: XRG_graphFG3Color
    ];
    [defs setObject:
        [XRGCompat archivedDataWithObject:[borderColorWell color]]
        forKey: XRG_borderColor
    ];
    [defs setObject:
        [XRGCompat archivedDataWithObject:[textColorWell color]]
        forKey: XRG_textColor
    ];
    
    if ([graphOrientation indexOfSelectedItem] == 0)
        [defs setObject: @"YES" forKey:XRG_graphOrientationVertical];
    else 
        [defs setObject: @"NO"  forKey:XRG_graphOrientationVertical];
    
    [self.xrgGraphWindow setICAO:ICAOCode];
    if ([ICAOCode stringValue]) 
        [defs setObject: [ICAOCode stringValue] forKey:XRG_ICAO];
    else 
        [defs setObject: @"" forKey:XRG_ICAO];
    
        
    [defs setInteger: [secondaryWeatherGraph indexOfSelectedItem] forKey:XRG_secondaryWeatherGraph];
    [defs setInteger: [borderWidthSlider intValue] forKey:XRG_borderWidth];
    [defs setInteger: [temperatureUnits indexOfSelectedItem] forKey:XRG_temperatureUnits];
    [defs setInteger: [distanceUnits indexOfSelectedItem] forKey:XRG_distanceUnits];
    [defs setInteger: [pressureUnits indexOfSelectedItem] forKey:XRG_pressureUnits];
    [defs setFloat:   [graphRefreshValue floatValue] forKey:XRG_graphRefresh]; 
    [defs setObject: ([generalAutoExpandGraph state] == NSOnState ? @"YES" : @"NO")  forKey:XRG_autoExpandGraph];
    [defs setObject: ([generalForegroundWhenExpanding state] == NSOnState ? @"YES" : @"NO") forKey:XRG_foregroundWhenExpanding];
    [defs setObject: ([generalShowSummary state] == NSOnState ? @"YES" : @"NO")      forKey:XRG_showSummary];
    [defs setInteger: [generalMinimizeUpDown indexOfSelectedItem]                    forKey:XRG_minimizeUpDown];
    
    [defs setObject: ([showCPUGraph state] == NSOnState ? @"YES" : @"NO")            forKey:XRG_showCPUGraph];    
	[defs setObject: ([showGPUGraph state] == NSOnState ? @"YES" : @"NO")            forKey:XRG_showGPUGraph];
    [defs setObject: ([showMemoryGraph state] == NSOnState ? @"YES" : @"NO")         forKey:XRG_showMemoryGraph];
    [defs setObject: ([showBatteryGraph state] == NSOnState ? @"YES" : @"NO")        forKey:XRG_showBatteryGraph];
    [defs setObject: ([showTemperatureGraph state] == NSOnState ? @"YES" : @"NO")    forKey:XRG_showTemperatureGraph];
    [defs setObject: ([showNetGraph state] == NSOnState ? @"YES" : @"NO")            forKey:XRG_showNetworkGraph];    
    [defs setObject: ([showDiskGraph state] == NSOnState ? @"YES" : @"NO")           forKey:XRG_showDiskGraph];    
    [defs setObject: ([showWeatherGraph state] == NSOnState ? @"YES" : @"NO")        forKey:XRG_showWeatherGraph];    
    [defs setObject: ([showStockGraph state] == NSOnState ? @"YES" : @"NO")          forKey:XRG_showStockGraph];   
     
    // CPU graph checkboxes
    [defs setObject: ([fastCPUUsageCheckbox state] == NSOnState ? @"YES" : @"NO")    forKey:XRG_showCPUBars];
    [defs setObject: ([enableAntiAliasing state] == NSOnState ? @"YES" : @"NO")      forKey:XRG_antiAliasing];
    [defs setObject: ([separateCPUColor state] == NSOnState ? @"YES" : @"NO")        forKey:XRG_separateCPUColor];
    [defs setObject: ([showLoadAverage state] == NSOnState ? @"YES" : @"NO")         forKey:XRG_showLoadAverage];
    [defs setObject: ([showCPUTemperature state] == NSOnState ? @"YES" : @"NO")      forKey:XRG_showCPUTemperature];
    [defs setInteger: [cpuTemperatureUnits indexOfSelectedItem] forKey:XRG_cpuTemperatureUnits];
    [defs setObject: ([cpuShowAverageUsage state] == NSOnState ? @"YES" : @"NO")     forKey:XRG_cpuShowAverageUsage];
    [defs setObject: ([cpuShowUptime state] == NSOnState ? @"YES" : @"NO")           forKey:XRG_cpuShowUptime];

    // Memory graph checkboxes
    [defs setObject: ([memoryShowPagingGraph state] == NSOnState ? @"YES" : @"NO")   forKey:XRG_showMemoryPagingGraph];    
    [defs setObject: ([memoryShowWired state] == NSOnState ? @"YES" : @"NO")         forKey:XRG_memoryShowWired];    
    [defs setObject: ([memoryShowActive state] == NSOnState ? @"YES" : @"NO")        forKey:XRG_memoryShowActive];    
    [defs setObject: ([memoryShowInactive state] == NSOnState ? @"YES" : @"NO")      forKey:XRG_memoryShowInactive];    
    [defs setObject: ([memoryShowFree state] == NSOnState ? @"YES" : @"NO")          forKey:XRG_memoryShowFree];    
    [defs setObject: ([memoryShowCache state] == NSOnState ? @"YES" : @"NO")         forKey:XRG_memoryShowCache];    
    [defs setObject: ([memoryShowPage state] == NSOnState ? @"YES" : @"NO")          forKey:XRG_memoryShowPage];
    
    // Temperature graph options
    [defs setInteger: [tempUnits indexOfSelectedItem]                                forKey:XRG_tempUnits];
    if (self.temperatureSensors.count > 0) {
        NSInteger tempFG1SelectedIndex = [tempFG1Location indexOfSelectedItem];
        [defs setObject:tempFG1SelectedIndex > 0 ? self.temperatureSensors[tempFG1SelectedIndex - 1].key : nil forKey:XRG_tempFG1Location];

        NSInteger tempFG2SelectedIndex = [tempFG2Location indexOfSelectedItem];
        [defs setObject:tempFG2SelectedIndex > 0 ? self.temperatureSensors[tempFG2SelectedIndex - 1].key : nil forKey:XRG_tempFG2Location];

        NSInteger tempFG3SelectedIndex = [tempFG3Location indexOfSelectedItem];
        [defs setObject:tempFG3SelectedIndex > 0 ? self.temperatureSensors[tempFG3SelectedIndex - 1].key : nil forKey:XRG_tempFG3Location];
    }

    [defs setObject: ([stockShowChange state] == NSOnState ? @"YES" : @"NO")         forKey:XRG_stockShowChange];    
    [defs setObject: ([showDJIA state] == NSOnState ? @"YES" : @"NO")                forKey:XRG_showDJIA];
    [defs setObject: ([stickyWindow state] == NSOnState ? @"YES" : @"NO")            forKey:XRG_stickyWindow];
    [defs setObject: ([checkForUpdates state] == NSOnState ? @"YES" : @"NO")         forKey:XRG_checkForUpdates];
    [defs setObject: ([dropShadow state] == NSOnState ? @"YES" : @"NO")              forKey:XRG_dropShadow];
    [defs setObject: ([showTotalBandwidthSinceBoot state] == NSOnState ? @"YES" : @"NO") forKey:XRG_showTotalBandwidthSinceBoot];
    [defs setObject: ([showTotalBandwidthSinceLoad state] == NSOnState ? @"YES" : @"NO") forKey:XRG_showTotalBandwidthSinceLoad];

    [defs setInteger:[netGraphMode selectedRow] forKey:XRG_netGraphMode];
    [defs setInteger:[diskGraphMode selectedRow] forKey:XRG_diskGraphMode];
    [defs setObject:self.xrgGraphWindow.appSettings.diskDevice ?: @"All" forKey:XRG_diskDevice];
    
    // save the minNetGraphScale
    int sInt = [[netMinGraphScaleValue stringValue] intValue];
    if (sInt == INT_MAX || sInt == INT_MIN) {
        sInt = 0;
    }
    if (sInt == 0) {
        if (![[netMinGraphScaleValue stringValue] isEqualToString:@"0"]) {
            sInt = 0;
        }
    }

    if ([netMinGraphScaleUnits indexOfSelectedItem] == 0)
        [defs setInteger:sInt forKey:XRG_netMinGraphScale];
    else if ([netMinGraphScaleUnits indexOfSelectedItem] == 1) 
        [defs setInteger:sInt * 1024 forKey:XRG_netMinGraphScale];
    else
        [defs setInteger:sInt * 1048576 forKey:XRG_netMinGraphScale];
    // done saving the minNetGraphScale
    
    NSInteger selectedRow = [networkInterface indexOfSelectedItem];
    if (selectedRow == 0) {
        [defs setObject:@"All" forKey:XRG_networkInterface];
    }
    else {
        NSArray *interfaces = [self.xrgGraphWindow.netView.miner networkInterfaces];
        if (selectedRow - 1 < [interfaces count])
            [defs setObject:interfaces[(selectedRow - 1)] forKey:XRG_networkInterface];
        else
            [defs setObject:@"All" forKey:XRG_networkInterface];
    }

    [self.xrgGraphWindow setStockSymbols:stockSymbols];
    if ([stockSymbols stringValue])
        [defs setObject:[stockSymbols stringValue] forKey:XRG_stockSymbols];
    else 
        [defs setObject:@"" forKey:XRG_stockSymbols];

    [self.xrgGraphWindow setWindowTitle:windowTitle];
    if ([windowTitle stringValue])
        [defs setObject:[windowTitle stringValue] forKey:XRG_windowTitle];
    else
        [defs setObject:@"" forKey:XRG_windowTitle];
        
    [defs setInteger:[stockGraphTimeFrame indexOfSelectedItem] forKey:XRG_stockGraphTimeFrame];
        
    [defs setInteger:[windowLevel indexOfSelectedItem] - 1 forKey:XRG_windowLevel];
    
    [defs setObject:[XRGCompat archivedDataWithObject:self.xrgGraphWindow.appSettings.graphFont] forKey:XRG_graphFont];
    
    [defs synchronize];
    [window orderOut:nil];
}

- (IBAction)revert:(id)sender {
}

- (void)setUpGeneralPanel {
    // Setup the window title
    [windowTitle setTarget:self.xrgGraphWindow];
    [windowTitle setAction:@selector(setWindowTitle:)];
    if (self.xrgGraphWindow.appSettings.windowTitle != nil)
        [windowTitle setStringValue:self.xrgGraphWindow.appSettings.windowTitle];
    else
        [windowTitle setStringValue:@""];
    
    // Setup the border width
    [borderWidthSlider setTarget:self.xrgGraphWindow];
    [borderWidthSlider setAction:@selector(setBorderWidthAction:)];
    [borderWidthSlider setIntValue:self.xrgGraphWindow.borderWidth];
    
    // Setup the graph orientation
    [graphOrientation setTarget:self.xrgGraphWindow];
    [graphOrientation setAction:@selector(setGraphOrientation:)];
    if ([self.xrgGraphWindow.moduleManager graphOrientationVertical])
        [graphOrientation selectItemAtIndex:0];
    else
        [graphOrientation selectItemAtIndex:1];
    
    // Setup anti-aliasing
    [enableAntiAliasing setTarget:self.xrgGraphWindow];
    [enableAntiAliasing setAction:@selector(setAntiAliasing:)];
	[enableAntiAliasing setState:self.xrgGraphWindow.appSettings.antiAliasing ? NSOnState : NSOffState];

    // Setup show CPU graph
    [showCPUGraph setTarget:self.xrgGraphWindow];
    [showCPUGraph setAction:@selector(setShowCPUGraph:)];
    if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"CPU"] isDisplayed])
        [showCPUGraph setState:NSOnState];
    else
        [showCPUGraph setState:NSOffState];

	// Setup show GPU graph
	[showGPUGraph setTarget:self.xrgGraphWindow];
	[showGPUGraph setAction:@selector(setShowGPUGraph:)];
	if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"GPU"] isDisplayed])
		[showGPUGraph setState:NSOnState];
	else
		[showGPUGraph setState:NSOffState];

    // Setup show memory graph
    [showMemoryGraph setTarget:self.xrgGraphWindow];
    [showMemoryGraph setAction:@selector(setShowMemoryGraph:)];
    if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"Memory"] isDisplayed])
        [showMemoryGraph setState:NSOnState];
    else
        [showMemoryGraph setState:NSOffState];

    // Setup show battery graph
    [showBatteryGraph setTarget:self.xrgGraphWindow];
    [showBatteryGraph setAction:@selector(setShowBatteryGraph:)];
    if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"Battery"] isDisplayed])
        [showBatteryGraph setState:NSOnState];
    else
        [showBatteryGraph setState:NSOffState];

    // Setup show temperature graph
    [showTemperatureGraph setTarget:self.xrgGraphWindow];
    [showTemperatureGraph setAction:@selector(setShowTemperatureGraph:)];
    if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"Temperature"] isDisplayed])
        [showTemperatureGraph setState:NSOnState];
    else
        [showTemperatureGraph setState:NSOffState];

    // Setup show network graph
    [showNetGraph setTarget:self.xrgGraphWindow];
    [showNetGraph setAction:@selector(setShowNetGraph:)];
    if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"Network"] isDisplayed])
        [showNetGraph setState:NSOnState];
    else
        [showNetGraph setState:NSOffState];
    
    // Setup show disk graph
    [showDiskGraph setTarget:self.xrgGraphWindow];
    [showDiskGraph setAction:@selector(setShowDiskGraph:)];
    if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"Disk"] isDisplayed])
        [showDiskGraph setState:NSOnState];
    else
        [showDiskGraph setState:NSOffState];

    // Setup show weather graph
    [showWeatherGraph setTarget:self.xrgGraphWindow];
    [showWeatherGraph setAction:@selector(setShowWeatherGraph:)];
    if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"Weather"] isDisplayed])
        [showWeatherGraph setState:NSOnState];
    else
        [showWeatherGraph setState:NSOffState];

    // Setup show stock graph
    [showStockGraph setTarget:self.xrgGraphWindow];
    [showStockGraph setAction:@selector(setShowStockGraph:)];
    if ([[self.xrgGraphWindow.moduleManager getModuleByName:@"Stock"] isDisplayed])
        [showStockGraph setState:NSOnState];
    else
        [showStockGraph setState:NSOffState];

    // Setup graph refresh
    [graphRefreshValue setTarget:self];
    [graphRefreshValue setAction:@selector(setGraphRefreshAction:)];
    [graphRefreshValue setFloatValue:self.xrgGraphWindow.appSettings.graphRefresh];
    
    float ref = self.xrgGraphWindow.appSettings.graphRefresh;
    NSString *s;
    if (roundf(ref * 10.) == 10)
        s = @"Graph updates every second";
    else
        s = [[NSString alloc] initWithFormat: @"Graph updates every %2.1f seconds", ref];
        
    [graphRefreshText setStringValue:s];
    
    // Setup window level
    [windowLevel setTarget:self.xrgGraphWindow];
    [windowLevel setAction:@selector(setWindowLevel:)];
    [windowLevel removeAllItems];
    [windowLevel addItemWithTitle:@"Background"];
    [windowLevel addItemWithTitle:@"Normal"];
    [windowLevel addItemWithTitle:@"Foreground"];
    NSInteger selection = self.xrgGraphWindow.appSettings.windowLevel;
    if (selection < -1 || selection > 1)
        [windowLevel selectItemAtIndex:1];
    else
        [windowLevel selectItemAtIndex:selection + 1];

    // Setup sticky window
    [stickyWindow setTarget:self.xrgGraphWindow];
    [stickyWindow setAction:@selector(setStickyWindow:)];
	[stickyWindow setState:self.xrgGraphWindow.appSettings.stickyWindow ? NSOnState : NSOffState];

    // Setup check for updates
    [checkForUpdates setTarget:self.xrgGraphWindow];
    [checkForUpdates setAction:@selector(setCheckForUpdates:)];
	[checkForUpdates setState:self.xrgGraphWindow.appSettings.checkForUpdates ? NSOnState : NSOffState];

    // Setup Open at Login (the nib has no control for it), just below "Check for updates".
    if (!openAtLoginCheckbox && [checkForUpdates isKindOfClass:[NSButton class]]) {
        NSButton *updates = checkForUpdates;
        openAtLoginCheckbox = [NSButton checkboxWithTitle:@"Open XRG at login" target:self action:@selector(toggleOpenAtLogin:)];
        openAtLoginCheckbox.font = updates.font;
        openAtLoginCheckbox.controlSize = updates.controlSize;
        [openAtLoginCheckbox sizeToFit];
        NSRect frame = openAtLoginCheckbox.frame;
        frame.origin.x = updates.frame.origin.x;
        frame.origin.y = updates.superview.isFlipped ? NSMaxY(updates.frame) + 4 : updates.frame.origin.y - frame.size.height - 4;
        openAtLoginCheckbox.frame = frame;
        openAtLoginCheckbox.autoresizingMask = updates.autoresizingMask;
        [updates.superview addSubview:openAtLoginCheckbox];
    }
    [self refreshOpenAtLogin];

    // Setup drop shadow
    [dropShadow setTarget:self.xrgGraphWindow];
    [dropShadow setAction:@selector(setDropShadow:)];
	[dropShadow setState:self.xrgGraphWindow.appSettings.dropShadow ? NSOnState : NSOffState];
	
    // Setup auto-expand graph
    [generalAutoExpandGraph setTarget:self.xrgGraphWindow];
    [generalAutoExpandGraph setAction:@selector(setAutoExpandGraph:)];
	[generalAutoExpandGraph setState:self.xrgGraphWindow.appSettings.autoExpandGraph ? NSOnState : NSOffState];
	
    // Setup foreground when expanding (the nib's title is a little too wide for its box)
    [generalForegroundWhenExpanding setTitle:@"Bring Graph Window Forward when Expanding"];
    [generalForegroundWhenExpanding setTarget:self.xrgGraphWindow];
    [generalForegroundWhenExpanding setAction:@selector(setForegroundWhenExpanding:)];
	[generalForegroundWhenExpanding setState:self.xrgGraphWindow.appSettings.foregroundWhenExpanding ? NSOnState : NSOffState];
	
    // Setup show summary (shown in the minimized window's title bar)
    [generalShowSummary setEnabled:YES];
    [generalShowSummary setToolTip:@"While the graph window is minimized, its title bar shows CPU and memory use."];
    [generalShowSummary setTarget:self.xrgGraphWindow];
    [generalShowSummary setAction:@selector(setShowSummary:)];
	[generalShowSummary setState:self.xrgGraphWindow.appSettings.showSummary ? NSOnState : NSOffState];
	
    // Setup minimize up/down
    [generalMinimizeUpDown setTarget:self.xrgGraphWindow];
    [generalMinimizeUpDown setAction:@selector(setMinimizeUpDown:)];
    [generalMinimizeUpDown removeAllItems];
    [generalMinimizeUpDown addItemWithTitle:@"Up/Left"];
    [generalMinimizeUpDown addItemWithTitle:@"Down/Right"];
    selection = self.xrgGraphWindow.appSettings.minimizeUpDown;
    if (selection < 0 || selection > 1)
        [generalMinimizeUpDown selectItemAtIndex:0];
    else
        [generalMinimizeUpDown selectItemAtIndex:selection];    
        
    return;
}

// The Preferences nib has no appearance control, so it is added here, in the free space under the
// font box in the Appearance panel.
- (void)setUpAppearanceModePopUp {
    if (!ColorPrefView) return;

    if (!self.appearanceModePopUp) {
        NSTextField *label = [NSTextField labelWithString:@"Appearance:"];
        label.alignment = NSTextAlignmentRight;
        label.frame = NSMakeRect(381, 25, 84, 17);
        [ColorPrefView addSubview:label];

        NSPopUpButton *popUp = [[NSPopUpButton alloc] initWithFrame:NSMakeRect(469, 19, 181, 26) pullsDown:NO];
        NSArray *modes = @[@[@"Match System", @(XRGAppearanceModeSystem)], @[@"Light", @(XRGAppearanceModeLight)], @[@"Dark", @(XRGAppearanceModeDark)]];
        for (NSArray *mode in modes) {
            [popUp addItemWithTitle:mode[0]];
            popUp.lastItem.tag = [mode[1] integerValue];
        }
        popUp.target = self;
        popUp.action = @selector(setAppearanceModeFromPopUp:);
        popUp.toolTip = @"Match System follows macOS.  Built-in themes have a light and a dark palette, and custom colors are kept separately for each.";
        [ColorPrefView addSubview:popUp];
        self.appearanceModePopUp = popUp;
    }

    [self.appearanceModePopUp selectItemWithTag:self.xrgGraphWindow.appearanceMode];
}

- (IBAction)setAppearanceModeFromPopUp:(NSPopUpButton *)sender {
    [self.xrgGraphWindow setAppearanceMode:(XRGAppearanceMode)sender.selectedTag];
}

- (void)setUpColorPanel {
    [self setUpAppearanceModePopUp];
    [self setUpWell:backgroundColorWell withTransparency:backgroundTransparency];
    [self setUpWell:graphBGColorWell    withTransparency:graphBGTransparency];
    [self setUpWell:graphFG1ColorWell   withTransparency:graphFG1Transparency];
    [self setUpWell:graphFG2ColorWell   withTransparency:graphFG2Transparency];
    [self setUpWell:graphFG3ColorWell   withTransparency:graphFG3Transparency];
    [self setUpWell:borderColorWell     withTransparency:borderTransparency];
    [self setUpWell:textColorWell       withTransparency:textTransparency];
    
    [font setTarget:self];
    [font setAction:@selector(setFont:)];
}

- (void)setUpCPUPanel {
    // Setup fast CPU usage checkbox
    [fastCPUUsageCheckbox setTarget:self.xrgGraphWindow];
    [fastCPUUsageCheckbox setAction:@selector(setFastCPUUsageCheckbox:)];
	[fastCPUUsageCheckbox setState:self.xrgGraphWindow.appSettings.fastCPUUsage ? NSOnState : NSOffState];

    // Setup separate CPU color
    [separateCPUColor setTarget:self.xrgGraphWindow];
    [separateCPUColor setAction:@selector(setSeparateCPUColor:)];
	[separateCPUColor setState:self.xrgGraphWindow.appSettings.separateCPUColor ? NSOnState : NSOffState];

    // Setup show CPU temperature
    [showCPUTemperature setTarget:self.xrgGraphWindow];
    [showCPUTemperature setAction:@selector(setShowCPUTemperature:)];
	[showCPUTemperature setState:self.xrgGraphWindow.appSettings.showCPUTemperature ? NSOnState : NSOffState];
	
    [cpuTemperatureUnits setTarget:self.xrgGraphWindow];
    [cpuTemperatureUnits setAction:@selector(setCPUTemperatureUnits:)];
    [cpuTemperatureUnits selectItemAtIndex:self.xrgGraphWindow.appSettings.cpuTemperatureUnits];

    // Setup show load average
    [showLoadAverage setTarget:self.xrgGraphWindow];
    [showLoadAverage setAction:@selector(setShowLoadAverage:)];
	[showLoadAverage setState:self.xrgGraphWindow.appSettings.showLoadAverage ? NSOnState : NSOffState];
	
    // Setup show average cpu usage
    [cpuShowAverageUsage setTarget:self.xrgGraphWindow];
    [cpuShowAverageUsage setAction:@selector(setCPUShowAverageUsage:)];
	[cpuShowAverageUsage setState:self.xrgGraphWindow.appSettings.cpuShowAverageUsage ? NSOnState : NSOffState];

    // Setup show uptime
    [cpuShowUptime setTarget:self.xrgGraphWindow];
    [cpuShowUptime setAction:@selector(setCPUShowUptime:)];
	[cpuShowUptime setState:self.xrgGraphWindow.appSettings.cpuShowUptime ? NSOnState : NSOffState];
}

- (void)setUpMemoryPanel {
    [memoryShowWired       setTarget:self.xrgGraphWindow];
    [memoryShowActive      setTarget:self.xrgGraphWindow];
    [memoryShowInactive    setTarget:self.xrgGraphWindow];
    [memoryShowFree        setTarget:self.xrgGraphWindow];
    [memoryShowCache       setTarget:self.xrgGraphWindow];
    [memoryShowPage        setTarget:self.xrgGraphWindow];
    [memoryShowPagingGraph setTarget:self.xrgGraphWindow];
    
    [memoryShowWired       setAction:@selector(setMemoryCheckbox:)];
    [memoryShowActive      setAction:@selector(setMemoryCheckbox:)];
    [memoryShowInactive    setAction:@selector(setMemoryCheckbox:)];
    [memoryShowFree        setAction:@selector(setMemoryCheckbox:)];
    [memoryShowCache       setAction:@selector(setMemoryCheckbox:)];
    [memoryShowPage        setAction:@selector(setMemoryCheckbox:)];
    [memoryShowPagingGraph setAction:@selector(setMemoryCheckbox:)];
	
	[memoryShowWired setState:self.xrgGraphWindow.appSettings.memoryShowWired ? NSOnState : NSOffState];
	[memoryShowActive setState:self.xrgGraphWindow.appSettings.memoryShowActive ? NSOnState : NSOffState];
	[memoryShowInactive setState:self.xrgGraphWindow.appSettings.memoryShowInactive ? NSOnState : NSOffState];
	[memoryShowFree setState:self.xrgGraphWindow.appSettings.memoryShowFree ? NSOnState : NSOffState];
	[memoryShowCache setState:self.xrgGraphWindow.appSettings.memoryShowCache ? NSOnState : NSOffState];
	[memoryShowPage setState:self.xrgGraphWindow.appSettings.memoryShowPage ? NSOnState : NSOffState];
	[memoryShowPagingGraph setState:self.xrgGraphWindow.appSettings.showMemoryPagingGraph ? NSOnState : NSOffState];
}

- (void)setUpTemperaturePanel {
    [tempUnits setTarget:self.xrgGraphWindow];
    [tempFG1Location setTarget:self.xrgGraphWindow];
    [tempFG2Location setTarget:self.xrgGraphWindow];
    [tempFG3Location setTarget:self.xrgGraphWindow];
    
    [tempUnits setAction:@selector(setTempUnits:)];
    [tempFG1Location setAction:@selector(setTempFG1Location:)];
    [tempFG2Location setAction:@selector(setTempFG2Location:)];
    [tempFG3Location setAction:@selector(setTempFG3Location:)];
    
    if (!showUnknownSensorsCheckbox) {
        showUnknownSensorsCheckbox = XRGFindSubview(TemperaturePrefView, ^BOOL(NSView *v) {
            return [v isKindOfClass:[NSButton class]] && [[(NSButton *)v title] isEqualToString:@"Show Unknown Sensors"];
        });
        showUnknownSensorsCheckbox.target = self;
        showUnknownSensorsCheckbox.action = @selector(setShowUnknownSensors:);
    }
    showUnknownSensorsCheckbox.state = [XRGTemperatureView showUnknownSensors] ? NSControlStateValueOn : NSControlStateValueOff;

    [tempUnits removeAllItems];
    [tempUnits addItemWithTitle:@"Fahrenheit"];
    [tempUnits addItemWithTitle:@"Celsius"];
    [tempUnits selectItemAtIndex:self.xrgGraphWindow.appSettings.tempUnits];
	
    [tempFG1Location removeAllItems];
    [tempFG2Location removeAllItems];
    [tempFG3Location removeAllItems];

    XRGTemperatureMiner *temperatureMiner = [XRGTemperatureMiner shared];
    if (temperatureMiner) {
        NSArray *locations = [temperatureMiner locationKeysIncludingUnknown:[XRGTemperatureView showUnknownSensors]];
        NSMutableArray *sensors = [NSMutableArray array];
        NSMutableArray<NSString *> *locationTitles = [NSMutableArray array];
        for (NSString *location in locations) {
            XRGSensorData *sensor = [temperatureMiner sensorForLocation:location];
            [sensors addObject:sensor];
            [locationTitles addObject:sensor.label];
        }
        self.temperatureSensors = sensors;
        NSInteger numLocations = [sensors count];

        if (numLocations > 0) {
            [tempFG1Location addItemWithTitle:@"None"];
            [tempFG2Location addItemWithTitle:@"None"];
            [tempFG3Location addItemWithTitle:@"None"];

            for (NSInteger i = 0; i < sensors.count; i++) {
                XRGSensorData *sensor = sensors[i];

                NSMenuItem *item1 = [[NSMenuItem alloc] initWithTitle:sensor.label action:@selector(setTempFG1Location:) keyEquivalent:@""];
                item1.target = self.xrgGraphWindow;
                item1.representedObject = sensor.key;
                [[tempFG1Location menu] addItem:item1];

                NSMenuItem *item2 = [[NSMenuItem alloc] initWithTitle:sensor.label action:@selector(setTempFG2Location:) keyEquivalent:@""];
                item2.target = self.xrgGraphWindow;
                item2.representedObject = sensor.key;
                [[tempFG2Location menu] addItem:item2];

                NSMenuItem *item3 = [[NSMenuItem alloc] initWithTitle:sensor.label action:@selector(setTempFG3Location:) keyEquivalent:@""];
                item3.target = self.xrgGraphWindow;
                item3.representedObject = sensor.key;
                [[tempFG3Location menu] addItem:item3];
            }

			NSString *temp1Key = self.xrgGraphWindow.appSettings.tempFG1Location;
			NSString *temp2Key = self.xrgGraphWindow.appSettings.tempFG2Location;
			NSString *temp3Key = self.xrgGraphWindow.appSettings.tempFG3Location;
            NSInteger temp1Index = [locations indexOfObject:temp1Key];
            NSInteger temp2Index = [locations indexOfObject:temp2Key];
            NSInteger temp3Index = [locations indexOfObject:temp3Key];
			if (temp1Index < 0 | temp1Index >= numLocations) temp1Index = -1;
			if (temp2Index < 0 | temp2Index >= numLocations) temp2Index = -1;
			if (temp3Index < 0 | temp3Index >= numLocations) temp3Index = -1;
			
            [tempFG1Location selectItemAtIndex:temp1Index+1];
            [tempFG2Location selectItemAtIndex:temp2Index+1];
            [tempFG3Location selectItemAtIndex:temp3Index+1];
        }
        else {
            [tempFG1Location addItemWithTitle:@"No Sensors Found"];
            [tempFG2Location addItemWithTitle:@"No Sensors Found"];
            [tempFG3Location addItemWithTitle:@"No Sensors Found"];
        }
    }
    else {
        [tempFG1Location addItemWithTitle:@"No Sensors Found"];
        [tempFG2Location addItemWithTitle:@"No Sensors Found"];
        [tempFG3Location addItemWithTitle:@"No Sensors Found"];
    }
}

- (void)setUpNetworkPanel {
    // Setup net min graph
    [netMinGraphScaleUnits setTarget:self];
    [netMinGraphScaleValue setTarget:self];
    [netMinGraphScaleUnits setAction:@selector(setNetMinGraphUnitsAction:)];
    [netMinGraphScaleValue setAction:@selector(setNetMinGraphValueAction:)];
    
    NSString *s;
    NSInteger minByteScale = self.xrgGraphWindow.appSettings.netMinGraphScale;
    if (minByteScale < 1024) {
        [netMinGraphScaleUnits selectItemAtIndex:0];
        s = [[NSString alloc] initWithFormat: @"%ld", (long)minByteScale];
        [netMinGraphScaleValue setStringValue:s];
    }
    else if (minByteScale < 1048576) {
        [netMinGraphScaleUnits selectItemAtIndex:1];
        s = [[NSString alloc] initWithFormat: @"%ld", (long)(minByteScale / 1024)];
        [netMinGraphScaleValue setStringValue:s];
    }
    else {
        [netMinGraphScaleUnits selectItemAtIndex:2];
        s = [[NSString alloc] initWithFormat: @"%ld", (long)(minByteScale / 1048576)];
        [netMinGraphScaleValue setStringValue:s];
    }
    
    // Setup net graph mode
    [netGraphMode setTarget:self.xrgGraphWindow];
    [netGraphMode setAction:@selector(setNetGraphMode:)];
    [netGraphMode selectCellAtRow:self.xrgGraphWindow.appSettings.netGraphMode column:0];
    
    // Setup show total bandwidth
    [showTotalBandwidthSinceBoot setTarget:self.xrgGraphWindow];
    [showTotalBandwidthSinceBoot setAction:@selector(setShowTotalBandwidthSinceBoot:)];
	[showTotalBandwidthSinceBoot setState:self.xrgGraphWindow.appSettings.showTotalBandwidthSinceBoot ? NSOnState : NSOffState];
	
    [showTotalBandwidthSinceLoad setTarget:self.xrgGraphWindow];
    [showTotalBandwidthSinceLoad setAction:@selector(setShowTotalBandwidthSinceLoad:)];
	[showTotalBandwidthSinceLoad setState:self.xrgGraphWindow.appSettings.showTotalBandwidthSinceLoad ? NSOnState : NSOffState];
	
    // Setup network interface to monitor
    [networkInterface setTarget:self.xrgGraphWindow];
    [networkInterface setAction:@selector(setNetworkInterface:)];
    [networkInterface removeAllItems];
    [networkInterface addItemWithTitle:@"All Active"];
    NSArray *interfaces = [self.xrgGraphWindow.netView.miner networkInterfaces];
    NSString *selectedInterface = self.xrgGraphWindow.appSettings.networkInterface;
    int i;
    for (i = 0; i < [interfaces count]; i++) {
        [networkInterface addItemWithTitle:interfaces[i]];
        
        if ([selectedInterface isEqualToString:interfaces[i]])
            [networkInterface selectItemAtIndex:(i + 1)];
    }
}

- (void)setUpDiskPanel {
    // Setup disk graph mode
    [diskGraphMode setTarget:self.xrgGraphWindow];
    [diskGraphMode setAction:@selector(setDiskGraphMode:)];
    [diskGraphMode selectCellAtRow:self.xrgGraphWindow.appSettings.diskGraphMode column:0];

    // Device to monitor: every disk, or one of the whole disks attached now.
    if (!diskDevicePopUp) {
        diskDevicePopUp = XRGFindSubview(DiskPrefView, ^BOOL(NSView *v) { return [v isKindOfClass:[NSPopUpButton class]]; });
        diskDevicePopUp.target = self.xrgGraphWindow;
        diskDevicePopUp.action = @selector(setDiskDevice:);
        diskDevicePopUp.enabled = YES;
        diskDevicePopUp.toolTip = @"Graph the activity of every disk, or of one disk.  Run \"diskutil list\" in Terminal to see which disk is which.";
    }
    [diskDevicePopUp removeAllItems];
    [diskDevicePopUp addItemWithTitle:@"All Disks"];
    NSString *device = self.xrgGraphWindow.appSettings.diskDevice;
    NSMutableArray<NSString *> *names = [[XRGDiskView diskDeviceNames] mutableCopy];
    // Keep a chosen disk in the list while it's disconnected, so the setting isn't silently lost.
    if (device.length && ![device isEqualToString:@"All"] && ![names containsObject:device]) [names addObject:device];
    for (NSString *name in names) [diskDevicePopUp addItemWithTitle:name];
    if (device.length && ![device isEqualToString:@"All"]) [diskDevicePopUp selectItemWithTitle:device];
    else [diskDevicePopUp selectItemAtIndex:0];
}

- (void)setUpWeatherPanel {
    NSInteger selection;
    
    // Setup ICAO
    [ICAOCode setToolTip:@"The four-letter ICAO code of a nearby airport weather station, such as KSBA.  See the Station Listing."];
    [ICAOCode setTarget:self.xrgGraphWindow];
    [ICAOCode setAction:@selector(setICAO:)];
    if ([self.xrgGraphWindow.appSettings ICAO] != nil)
        [ICAOCode setStringValue:[self.xrgGraphWindow.appSettings ICAO]];
    else
        [ICAOCode setStringValue:@""];
        
    // Setup station list link
    // Shown as a link; it opens the same list openWeatherStationList: opens.
    NSDictionary *linkAttributes = @{NSForegroundColorAttributeName: [NSColor linkColor],
                                     NSUnderlineStyleAttributeName: @(NSUnderlineStyleSingle),
                                     NSFontAttributeName: [NSFont systemFontOfSize:[NSFont smallSystemFontSize]]};
    [weatherStationListLink setAttributedTitle:[[NSAttributedString alloc] initWithString:@"Station Listing" attributes:linkAttributes]];
    [weatherStationListLink setToolTip:XRGWeatherStationListURL];
    [weatherStationListLink setTarget:self];
    [weatherStationListLink setAction:@selector(openWeatherStationList:)];

    
    // Setup secondary weather graph
    [secondaryWeatherGraph setTarget:self.xrgGraphWindow];
    [secondaryWeatherGraph setAction:@selector(setSecondaryWeatherGraph:)];
    
    NSArray *items = [self.xrgGraphWindow.weatherView getSecondaryGraphList];
    [secondaryWeatherGraph removeAllItems];
    int i;
    for (i = 0; i < [items count]; i++) {
        [secondaryWeatherGraph addItemWithTitle: items[i]];
    }
    selection = self.xrgGraphWindow.appSettings.secondaryWeatherGraph;
    if (selection < 0 || selection >= [secondaryWeatherGraph numberOfItems])
        [secondaryWeatherGraph selectItemAtIndex:0];
    else
        [secondaryWeatherGraph selectItemAtIndex:selection];

    // Setup temperature units
    [temperatureUnits setTarget:self.xrgGraphWindow];
    [temperatureUnits setAction:@selector(setTemperatureUnits:)];
    
    [temperatureUnits removeAllItems];
    [temperatureUnits addItemWithTitle:@"Fahrenheit"];
    [temperatureUnits addItemWithTitle:@"Celsius"];
    
    selection = self.xrgGraphWindow.appSettings.temperatureUnits;
    if (selection < 0 || selection > 1)
        [temperatureUnits selectItemAtIndex:0];
    else
        [temperatureUnits selectItemAtIndex:selection];

    // Setup distance Units
    [distanceUnits setTarget:self.xrgGraphWindow];
    [distanceUnits setAction:@selector(setDistanceUnits:)];
    
    [distanceUnits removeAllItems];
    [distanceUnits addItemWithTitle:@"Miles"];
    [distanceUnits addItemWithTitle:@"Kilometers"];
    
    selection = self.xrgGraphWindow.appSettings.distanceUnits;
    if (selection < 0 || selection > 1) 
        [distanceUnits selectItemAtIndex:0];
    else
        [distanceUnits selectItemAtIndex:selection];
    
    // Setup pressure units
    [pressureUnits setTarget:self.xrgGraphWindow];
    [pressureUnits setAction:@selector(setPressureUnits:)];
    
    [pressureUnits removeAllItems];
    [pressureUnits addItemWithTitle:@"Inches"];
    [pressureUnits addItemWithTitle:@"Hectopascals"];
    
    selection = self.xrgGraphWindow.appSettings.pressureUnits;
    if (selection < 0 || selection > 1) 
        [pressureUnits selectItemAtIndex:0];
    else
        [pressureUnits selectItemAtIndex:selection];
}

- (void)setUpStockPanel {
    [stockSymbols setTarget:self.xrgGraphWindow];
    [stockSymbols setAction:@selector(setStockSymbols:)];
    if (self.xrgGraphWindow.appSettings.stockSymbols != nil)
        [stockSymbols setStringValue:self.xrgGraphWindow.appSettings.stockSymbols];
    else
        [stockSymbols setStringValue:@""];
        
    [stockGraphTimeFrame setTarget:self.xrgGraphWindow];
    [stockGraphTimeFrame setAction:@selector(setStockGraphTimeFrame:)];
    
    [stockGraphTimeFrame removeAllItems];
    [stockGraphTimeFrame addItemWithTitle:@"1 Month"];
    [stockGraphTimeFrame addItemWithTitle:@"3 Months"];
    [stockGraphTimeFrame addItemWithTitle:@"6 Months"];
    [stockGraphTimeFrame addItemWithTitle:@"12 Months"];
    
    NSInteger selection = self.xrgGraphWindow.appSettings.stockGraphTimeFrame;
    if (selection < 0 || selection > 3)
        [stockGraphTimeFrame selectItemAtIndex:0];
    else
        [stockGraphTimeFrame selectItemAtIndex:selection];
    
    [stockShowChange setTarget:self.xrgGraphWindow];
    [stockShowChange setAction:@selector(setStockShowChange:)];
	[stockShowChange setState:self.xrgGraphWindow.appSettings.stockShowChange ? NSOnState : NSOffState];
        
    [showDJIA setTarget:self.xrgGraphWindow];
    [showDJIA setAction:@selector(setShowDJIA:)];
	[showDJIA setState:self.xrgGraphWindow.appSettings.showDJIA ? NSOnState : NSOffState];
}

- (void)showErrorSheetWithMessage:(NSString *)message {
    NSAlert *alert = [[NSAlert alloc] init];
    alert.alertStyle = NSAlertStyleWarning;
    alert.messageText = @"Error";
    alert.informativeText = message;
    [alert addButtonWithTitle:@"OK"];
    [alert beginSheetModalForWindow:window completionHandler:nil];
}

- (IBAction)loadTheme:(id)sender {
    NSOpenPanel *oPanel = [NSOpenPanel openPanel];
    oPanel.allowsMultipleSelection = NO;
    oPanel.canChooseFiles = YES;
    oPanel.canChooseDirectories = NO;
    oPanel.allowedFileTypes = @[@"xtf"];
    oPanel.directoryURL = [NSURL fileURLWithPath:NSHomeDirectory() isDirectory:YES];

    [oPanel beginSheetModalForWindow:window completionHandler:^(NSModalResponse result) {
        if (result != NSModalResponseOK || oPanel.URLs.count == 0) return;

        NSDictionary *themeDictionary = [XRGCompat dictionaryFromPropertyListData:[NSData dataWithContentsOfURL:oPanel.URLs[0]]];
        if (!themeDictionary) {
            [XRGCompat showAlertWithTitle:@"Error" message:@"The theme file specified is not a valid theme file."];
            return;
        }

        if ([self.xrgGraphWindow.appSettings readXTFDictionary:themeDictionary]) {
            [self setUpColorPanel];
            [self.xrgGraphWindow themeDidChange];
        }
    }];
}

- (IBAction)saveTheme:(id)sender {
    NSSavePanel *sp = [NSSavePanel savePanel];
    sp.allowedFileTypes = @[@"xtf"];
    sp.directoryURL = [NSURL fileURLWithPath:NSHomeDirectory() isDirectory:YES];
    sp.nameFieldStringValue = @"My Theme.xtf";

    [sp beginSheetModalForWindow:window completionHandler:^(NSModalResponse result) {
        if (result != NSModalResponseOK || sp.URL == nil) return;

        NSMutableDictionary *colorPrefs = [NSMutableDictionary dictionary];

        colorPrefs[XRG_backgroundTransparency] = @([self->backgroundTransparency floatValue]);
        colorPrefs[XRG_graphBGTransparency]    = @([self->graphBGTransparency floatValue]);
        colorPrefs[XRG_graphFG1Transparency]   = @([self->graphFG1Transparency floatValue]);
        colorPrefs[XRG_graphFG2Transparency]   = @([self->graphFG2Transparency floatValue]);
        colorPrefs[XRG_graphFG3Transparency]   = @([self->graphFG3Transparency floatValue]);
        colorPrefs[XRG_borderTransparency]     = @([self->borderTransparency floatValue]);
        colorPrefs[XRG_textTransparency]       = @([self->textTransparency floatValue]);

        colorPrefs[XRG_backgroundColor] = [XRGCompat archivedDataWithObject:[self->backgroundColorWell color]];
        colorPrefs[XRG_graphBGColor]    = [XRGCompat archivedDataWithObject:[self->graphBGColorWell color]];
        colorPrefs[XRG_graphFG1Color]   = [XRGCompat archivedDataWithObject:[self->graphFG1ColorWell color]];
        colorPrefs[XRG_graphFG2Color]   = [XRGCompat archivedDataWithObject:[self->graphFG2ColorWell color]];
        colorPrefs[XRG_graphFG3Color]   = [XRGCompat archivedDataWithObject:[self->graphFG3ColorWell color]];
        colorPrefs[XRG_borderColor]     = [XRGCompat archivedDataWithObject:[self->borderColorWell color]];
        colorPrefs[XRG_textColor]       = [XRGCompat archivedDataWithObject:[self->textColorWell color]];

        NSData *xmlData = [XRGCompat propertyListDataFromDictionary:colorPrefs];
        if (!xmlData || ![xmlData writeToURL:sp.URL atomically:YES]) {
            [XRGCompat showAlertWithTitle:@"Error" message:@"Could not save the theme to that location."];
        }
    }];
}

- (NSWindow *)window {
    return window;
}

- (void)setUpWell:(NSColorWell *)well withTransparency:(NSSlider *)tSlider {
    [well setTarget:self.xrgGraphWindow];
    [well setAction:@selector(setObjectsToColor:)];
    [well setColor:[self.xrgGraphWindow colorForTag:[well tag]]];
    
    [tSlider setTarget:self.xrgGraphWindow];
    [tSlider setAction:@selector(setObjectsToTransparency:)];
    [tSlider setFloatValue:[self.xrgGraphWindow transparencyForTag:[tSlider tag]]];
}

- (IBAction)setGraphRefreshAction:(id)sender {
    float ref = [sender floatValue];
	ref = roundf(ref * 5.) * 0.2;
	
    NSString *s;
    if (roundf(ref * 10.) == 10) 
        s = @"Graph updates every second";
    else
        s = [[NSString alloc] initWithFormat: @"Graph updates every %2.1f seconds", ref];
    
    [graphRefreshText setStringValue:s];

    [self.xrgGraphWindow setGraphRefreshActionPart2:sender];
}

- (void)setUpModuleSelection {
}

- (IBAction)setNetMinGraphUnitsAction:(id)sender {
    int sInt = [[netMinGraphScaleValue stringValue] intValue];
    if (sInt == INT_MAX || sInt == INT_MIN) {
        [self showErrorSheetWithMessage:@"The minimum network scale must be a number."];
        [netMinGraphScaleValue setStringValue:@"0"];
        return;
    }
    if (sInt == 0) {
        if (![[netMinGraphScaleValue stringValue] isEqualToString:@"0"]) {
            [self showErrorSheetWithMessage:@"The minimum network scale must be a number."];
            [netMinGraphScaleValue setStringValue:@"0"];
            return;
        }
    }

    if ([sender indexOfSelectedItem] == 0)
        [self.xrgGraphWindow.appSettings setNetMinGraphScale:sInt];
    else if ([sender indexOfSelectedItem] == 1) 
        [self.xrgGraphWindow.appSettings setNetMinGraphScale:sInt * 1024];
    else
        [self.xrgGraphWindow.appSettings setNetMinGraphScale:sInt * 1048576];
}

- (IBAction)setNetMinGraphValueAction:(id)sender {
    NSString *s = [sender stringValue];
    int sInt = [s intValue];
    if (sInt == INT_MAX || sInt == INT_MIN) {
        [self showErrorSheetWithMessage:@"The minimum network scale must be a number."];
        [netMinGraphScaleValue setStringValue:@"0"];
        return;
    }
    if (sInt == 0) {
        if (![s isEqualToString:@"0"]) {
            [self showErrorSheetWithMessage:@"The minimum network scale must be a number."];
            [netMinGraphScaleValue setStringValue:@"0"];
            return;
        }
    }
    
    if ([netMinGraphScaleUnits indexOfSelectedItem] == 0)
        [self.xrgGraphWindow.appSettings setNetMinGraphScale:sInt];
    else if ([netMinGraphScaleUnits indexOfSelectedItem] == 1) 
        [self.xrgGraphWindow.appSettings setNetMinGraphScale:sInt * 1024];
    else
        [self.xrgGraphWindow.appSettings setNetMinGraphScale:sInt * 1048576];
}

- (NSColorWell *)colorWellForTag:(int)aTag {
    return [[window contentView] viewWithTag:aTag];
}

- (IBAction)setFont:(id)sender {
    [[NSFontPanel sharedFontPanel] makeKeyAndOrderFront:self];
    [[NSFontManager sharedFontManager] setSelectedFont:self.xrgGraphWindow.appSettings.graphFont isMultiple:NO];
}

// Here are the action methods for the toolbar buttons.

// Every pane is shown centered in a content view at least this wide, so the toolbar never has to
// hide items behind its overflow chevron.
static const CGFloat XRGPrefsMinimumWidth = 840;

// Shows newView, resizing the window around it and keeping its top edge where it is.
- (void)showPane:(NSView *)newView animate:(BOOL)animate {
    if (!paneContainer) {
        paneContainer = [[NSView alloc] initWithFrame:NSZeroRect];
        [window setContentView:paneContainer];
    }
    [currentView removeFromSuperview];

    NSSize paneSize = newView.frame.size;
    NSSize contentSize = NSMakeSize(MAX(paneSize.width, XRGPrefsMinimumWidth), paneSize.height);
    NSRect frame = [window frameRectForContentRect:NSMakeRect(0, 0, contentSize.width, contentSize.height)];
    frame.origin.x = window.frame.origin.x;
    frame.origin.y = NSMaxY(window.frame) - frame.size.height;
    [window setFrame:frame display:YES animate:(animate && window.isVisible)];

    newView.frame = NSMakeRect(floor((contentSize.width - paneSize.width) / 2), 0, paneSize.width, paneSize.height);
    newView.autoresizingMask = NSViewMinXMargin | NSViewMaxXMargin;
    [paneContainer addSubview:newView];
    currentView = newView;
}

-(void) switchWindowFromView:oldView toView:newView {
    [self showPane:newView animate:YES];
}

-(IBAction) General:(id)sender {
    if (currentView != GeneralPrefView) {
        [self switchWindowFromView:currentView toView:GeneralPrefView];
        currentView = GeneralPrefView;
		[window setTitle:@"General Preferences"];
		[toolbar setSelectedItemIdentifier:@"General"];
    }
}

-(IBAction) Colors:(id)sender {
    if (currentView != ColorPrefView) {
        [self switchWindowFromView:currentView toView:ColorPrefView];
        currentView = ColorPrefView;
		[window setTitle:@"Appearance Preferences"];
		[toolbar setSelectedItemIdentifier:@"Appearance"];
    }
}

-(IBAction) CPU:(id)sender {
    if (currentView != CPUPrefView) {
        [self switchWindowFromView:currentView toView:CPUPrefView];
        currentView = CPUPrefView;
		[window setTitle:@"CPU Preferences"];
		[toolbar setSelectedItemIdentifier:@"CPU"];
    }
}

-(IBAction) RAM:(id)sender {
    if (currentView != MemoryPrefView) {
        [self switchWindowFromView:currentView toView:MemoryPrefView];
        currentView = MemoryPrefView;
 		[window setTitle:@"Memory Preferences"];
		[toolbar setSelectedItemIdentifier:@"RAM"];
   }
}

-(IBAction) Temperature:(id)sender {
    if (currentView != TemperaturePrefView) {
        [self switchWindowFromView:currentView toView:TemperaturePrefView];
        currentView = TemperaturePrefView;
		[window setTitle:@"Temperature Preferences"];
		[toolbar setSelectedItemIdentifier:@"Temperature"];
    }
}

-(IBAction) Network:(id)sender {
    if (currentView != NetworkPrefView) {
        [self switchWindowFromView:currentView toView:NetworkPrefView];
        currentView = NetworkPrefView;
		[window setTitle:@"Network Preferences"];
		[toolbar setSelectedItemIdentifier:@"Network"];
    }
}

-(IBAction) Disk:(id)sender {
    if (currentView != DiskPrefView) {
        [self switchWindowFromView:currentView toView:DiskPrefView];
        currentView = DiskPrefView;
		[window setTitle:@"Disk Preferences"];
		[toolbar setSelectedItemIdentifier:@"Disk"];
    }
}

-(IBAction) Weather:(id)sender {
    if (currentView != WeatherPrefView) {
        [self switchWindowFromView:currentView toView:WeatherPrefView];
        currentView = WeatherPrefView;
		[window setTitle:@"Weather Preferences"];
		[toolbar setSelectedItemIdentifier:@"Weather"];
    }
}

-(IBAction) Stocks:(id)sender {
    if (currentView != StockPrefView) {
        [self switchWindowFromView:currentView toView:StockPrefView];
        currentView = StockPrefView;
		[window setTitle:@"Stock Preferences"];
		[toolbar setSelectedItemIdentifier:@"Stocks"];
	}
}

-(IBAction) ThreeDMode:(id)sender {
    [self ensureThreeDPrefView];
    [self setUp3DPanel];
    if (currentView != ThreeDPrefView) {
        [self switchWindowFromView:currentView toView:ThreeDPrefView];
        currentView = ThreeDPrefView;
        [window setTitle:@"3D Mode Preferences"];
        [toolbar setSelectedItemIdentifier:@"3DMode"];
    }
}

#pragma mark - 3D Mode Preferences Pane

- (NSImage *)threeDToolbarIcon {
    if (@available(macOS 11.0, *)) {
        NSImage *sym = [NSImage imageWithSystemSymbolName:@"cube.transparent" accessibilityDescription:@"3D Mode"];
        if (sym) return sym;
    }
    NSImage *img = [[NSImage alloc] initWithSize:NSMakeSize(32, 32)];
    [img lockFocus];
    [[NSColor labelColor] setStroke];
    NSBezierPath *hex = [NSBezierPath bezierPath];
    [hex moveToPoint:NSMakePoint(16, 28)];
    [hex lineToPoint:NSMakePoint(27, 22)];
    [hex lineToPoint:NSMakePoint(27, 10)];
    [hex lineToPoint:NSMakePoint(16, 4)];
    [hex lineToPoint:NSMakePoint(5, 10)];
    [hex lineToPoint:NSMakePoint(5, 22)];
    [hex closePath];
    [hex moveToPoint:NSMakePoint(16, 16)];
    [hex lineToPoint:NSMakePoint(16, 4)];
    [hex moveToPoint:NSMakePoint(16, 16)];
    [hex lineToPoint:NSMakePoint(27, 22)];
    [hex moveToPoint:NSMakePoint(16, 16)];
    [hex lineToPoint:NSMakePoint(5, 22)];
    hex.lineWidth = 1.8;
    [hex stroke];
    [img unlockFocus];
    img.template = YES;
    return img;
}

static const NSInteger XRG3DTagEngine          = 9101;
static const NSInteger XRG3DTagWindowBehavior  = 9102;
static const NSInteger XRG3DTagSceneMode       = 9103;
static const NSInteger XRG3DTagVisualStyle     = 9104;
static const NSInteger XRG3DTagWaterfallSource = 9105;
static const NSInteger XRG3DTagWaterfallStyle  = 9106;
static const NSInteger XRG3DTagColormap        = 9107;
static const NSInteger XRG3DTagTargetFPS       = 9108;
static const NSInteger XRG3DTagBloom              = 9109;
static const NSInteger XRG3DTagAutoPause          = 9110;
static const NSInteger XRG3DTagReopenAtLaunch     = 9111;
static const NSInteger XRG3DTagStatusLabel        = 9112;
static const NSInteger XRG3DTagToggleButton       = 9113;
static const NSInteger XRG3DTagBloomStrength      = 9114;
static const NSInteger XRG3DTagBloomStrengthLabel = 9115;

- (NSPopUpButton *)xrg3DPopUpWithTitles:(NSArray<NSString *> *)titles tag:(NSInteger)tag {
    NSPopUpButton *pop = [[NSPopUpButton alloc] initWithFrame:NSMakeRect(0, 0, 290, 26) pullsDown:NO];
    pop.tag = tag;
    pop.target = self;
    pop.action = @selector(threeDPrefChanged:);
    [pop addItemsWithTitles:titles];
    return pop;
}

- (NSButton *)xrg3DCheckboxWithTitle:(NSString *)title tag:(NSInteger)tag {
    NSButton *btn = [NSButton checkboxWithTitle:title target:self action:@selector(threeDPrefChanged:)];
    btn.tag = tag;
    return btn;
}

- (NSTextField *)xrg3DLabel:(NSString *)text alignRight:(BOOL)right {
    NSTextField *tf = [NSTextField labelWithString:text];
    tf.alignment = right ? NSTextAlignmentRight : NSTextAlignmentLeft;
    return tf;
}

- (void)ensureThreeDPrefView {
    if (ThreeDPrefView) return;

    NSView *container = [[NSView alloc] initWithFrame:NSMakeRect(0, 0, 620, 445)];

    NSPopUpButton *enginePop = [self xrg3DPopUpWithTitles:@[
        @"Three.js (WebGPU / WebGL2 — Full Effects)",
        @"Native Metal (Lightweight, Lowest Memory)"
    ] tag:XRG3DTagEngine];

    NSPopUpButton *behaviorPop = [self xrg3DPopUpWithTitles:@[
        @"Separate 3D Stage Window",
        @"Hide 2D Strip While 3D Mode is Open",
        @"Replace Main Window In-Place"
    ] tag:XRG3DTagWindowBehavior];

    NSPopUpButton *scenePop = [self xrg3DPopUpWithTitles:@[
        @"Archorus System Topology",
        @"Real-Time Waterfall Spectrogram",
        @"3D Time-Ribbons"
    ] tag:XRG3DTagSceneMode];

    NSPopUpButton *stylePop = [self xrg3DPopUpWithTitles:@[
        @"Tactical Neon",
        @"Polyhedra (Faceted + Glowing Edges)",
        @"Hollow Wireframe",
        @"Thermal Heat"
    ] tag:XRG3DTagVisualStyle];

    NSPopUpButton *wfSourcePop = [self xrg3DPopUpWithTitles:@[
        @"System Spectrum (CPU / GPU / RAM / Disk / Net / Temp)",
        @"CPU Core Cascade (8 Hz Per-Core)",
        @"Thermal Topography (Sensors)",
        @"Audio STFT — Microphone / Line-In",
        @"Audio STFT — System Audio (macOS 14.2+)"
    ] tag:XRG3DTagWaterfallSource];

    NSPopUpButton *wfStylePop = [self xrg3DPopUpWithTitles:@[
        @"3D Spectrogram Mesh",
        @"Neon Ridges",
        @"Top-Down 2D Spectrogram"
    ] tag:XRG3DTagWaterfallStyle];

    NSPopUpButton *cmapPop = [self xrg3DPopUpWithTitles:@[
        @"XRG Active Theme",
        @"Inferno",
        @"Magma",
        @"Plasma",
        @"Viridis"
    ] tag:XRG3DTagColormap];

    NSPopUpButton *fpsPop = [self xrg3DPopUpWithTitles:@[
        @"60 fps (Smooth)",
        @"30 fps (Eco)"
    ] tag:XRG3DTagTargetFPS];

    NSButton *bloomBtn = [self xrg3DCheckboxWithTitle:@"HDR Bloom & Emissive Glow" tag:XRG3DTagBloom];
    NSSlider *bloomSlider = [NSSlider sliderWithValue:0.75 minValue:0.0 maxValue:2.0 target:self action:@selector(threeDPrefChanged:)];
    bloomSlider.tag = XRG3DTagBloomStrength;
    bloomSlider.continuous = YES;
    bloomSlider.translatesAutoresizingMaskIntoConstraints = NO;
    [bloomSlider.widthAnchor constraintEqualToConstant:220.0].active = YES;

    NSTextField *bloomValLbl = [NSTextField labelWithString:@"75%"];
    bloomValLbl.tag = XRG3DTagBloomStrengthLabel;
    bloomValLbl.alignment = NSTextAlignmentRight;
    bloomValLbl.font = [NSFont monospacedDigitSystemFontOfSize:[NSFont smallSystemFontSize] weight:NSFontWeightMedium];
    bloomValLbl.translatesAutoresizingMaskIntoConstraints = NO;
    [bloomValLbl.widthAnchor constraintEqualToConstant:44.0].active = YES;

    NSStackView *bloomRow = [NSStackView stackViewWithViews:@[bloomSlider, bloomValLbl]];
    bloomRow.orientation = NSUserInterfaceLayoutOrientationHorizontal;
    bloomRow.spacing = 8.0;

    NSButton *pauseBtn = [self xrg3DCheckboxWithTitle:@"Auto-pause 3D rendering when hidden or minimized" tag:XRG3DTagAutoPause];
    NSButton *launchBtn = [self xrg3DCheckboxWithTitle:@"Reopen 3D Mode automatically at launch" tag:XRG3DTagReopenAtLaunch];

    NSTextField *statusLabel = [NSTextField wrappingLabelWithString:@"Backend: Inactive"];
    statusLabel.tag = XRG3DTagStatusLabel;
    statusLabel.font = [NSFont systemFontOfSize:[NSFont smallSystemFontSize]];
    statusLabel.textColor = [NSColor secondaryLabelColor];

    NSButton *toggleBtn = [NSButton buttonWithTitle:@"Open 3D Mode" target:self action:@selector(toggle3DFromPrefs:)];
    toggleBtn.tag = XRG3DTagToggleButton;
    toggleBtn.bezelStyle = NSBezelStyleRounded;
    toggleBtn.keyEquivalent = @"\r";

    NSButton *resetCamBtn = [NSButton buttonWithTitle:@"Reset Camera" target:self action:@selector(reset3DCameraFromPrefs:)];
    resetCamBtn.bezelStyle = NSBezelStyleRounded;

    NSStackView *btnRow = [NSStackView stackViewWithViews:@[toggleBtn, resetCamBtn]];
    btnRow.orientation = NSUserInterfaceLayoutOrientationHorizontal;
    btnRow.spacing = 10.0;

    NSGridView *grid = [NSGridView gridViewWithViews:@[
        @[[self xrg3DLabel:@"Render Engine:" alignRight:YES], enginePop],
        @[[self xrg3DLabel:@"Window Behavior:" alignRight:YES], behaviorPop],
        @[[self xrg3DLabel:@"Default 3D View:" alignRight:YES], scenePop],
        @[[self xrg3DLabel:@"Topology Style:" alignRight:YES], stylePop],
        @[[self xrg3DLabel:@"Waterfall Source:" alignRight:YES], wfSourcePop],
        @[[self xrg3DLabel:@"Waterfall Style:" alignRight:YES], wfStylePop],
        @[[self xrg3DLabel:@"Colormap:" alignRight:YES], cmapPop],
        @[[self xrg3DLabel:@"Frame Rate:" alignRight:YES], fpsPop],
        @[[NSGridCell emptyContentView], bloomBtn],
        @[[self xrg3DLabel:@"Bloom Strength:" alignRight:YES], bloomRow],
        @[[NSGridCell emptyContentView], pauseBtn],
        @[[NSGridCell emptyContentView], launchBtn],
        @[[self xrg3DLabel:@"Status:" alignRight:YES], statusLabel],
        @[[NSGridCell emptyContentView], btnRow],
    ]];
    grid.rowSpacing = 8.0;
    grid.columnSpacing = 12.0;
    [grid columnAtIndex:0].xPlacement = NSGridCellPlacementTrailing;
    [grid columnAtIndex:1].xPlacement = NSGridCellPlacementLeading;
    grid.translatesAutoresizingMaskIntoConstraints = NO;

    [container addSubview:grid];
    [NSLayoutConstraint activateConstraints:@[
        [grid.topAnchor constraintEqualToAnchor:container.topAnchor constant:20.0],
        [grid.centerXAnchor constraintEqualToAnchor:container.centerXAnchor],
        [grid.leadingAnchor constraintGreaterThanOrEqualToAnchor:container.leadingAnchor constant:24.0],
        [grid.trailingAnchor constraintLessThanOrEqualToAnchor:container.trailingAnchor constant:-24.0],
        [statusLabel.widthAnchor constraintLessThanOrEqualToConstant:340.0],
    ]];

    ThreeDPrefView = container;
}

- (void)setUp3DPanel {
    if (!ThreeDPrefView) return;
    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];

    NSPopUpButton *enginePop = [ThreeDPrefView viewWithTag:XRG3DTagEngine];
    [enginePop selectItemAtIndex:([defs integerForKey:XRG_3DEngine] == XRG3DEngineMetal ? 1 : 0)];

    NSPopUpButton *behaviorPop = [ThreeDPrefView viewWithTag:XRG3DTagWindowBehavior];
    NSInteger beh = [defs integerForKey:XRG_3DWindowBehavior];
    if (beh >= 0 && beh < behaviorPop.numberOfItems) [behaviorPop selectItemAtIndex:beh];

    NSPopUpButton *scenePop = [ThreeDPrefView viewWithTag:XRG3DTagSceneMode];
    NSInteger scene = [defs integerForKey:XRG_3DSceneMode];
    if (scene >= 0 && scene < scenePop.numberOfItems) [scenePop selectItemAtIndex:scene];

    NSPopUpButton *stylePop = [ThreeDPrefView viewWithTag:XRG3DTagVisualStyle];
    NSInteger style = [defs integerForKey:XRG_3DVisualStyle];
    if (style >= 0 && style < stylePop.numberOfItems) [stylePop selectItemAtIndex:style];

    NSPopUpButton *wfSourcePop = [ThreeDPrefView viewWithTag:XRG3DTagWaterfallSource];
    NSInteger wfSrc = [defs integerForKey:XRG_3DWaterfallSource];
    if (wfSrc >= 0 && wfSrc < wfSourcePop.numberOfItems) [wfSourcePop selectItemAtIndex:wfSrc];

    NSPopUpButton *wfStylePop = [ThreeDPrefView viewWithTag:XRG3DTagWaterfallStyle];
    NSInteger wfStyle = [defs integerForKey:XRG_3DWaterfallStyle];
    if (wfStyle >= 0 && wfStyle < wfStylePop.numberOfItems) [wfStylePop selectItemAtIndex:wfStyle];

    NSPopUpButton *cmapPop = [ThreeDPrefView viewWithTag:XRG3DTagColormap];
    NSInteger cmap = [defs integerForKey:XRG_3DColormap];
    if (cmap >= 0 && cmap < cmapPop.numberOfItems) [cmapPop selectItemAtIndex:cmap];

    NSPopUpButton *fpsPop = [ThreeDPrefView viewWithTag:XRG3DTagTargetFPS];
    NSInteger fps = [defs integerForKey:XRG_3DTargetFPS];
    [fpsPop selectItemAtIndex:(fps == 30 ? 1 : 0)];

    NSButton *bloomBtn = [ThreeDPrefView viewWithTag:XRG3DTagBloom];
    BOOL bloomEnabled = [defs boolForKey:XRG_3DBloomEnabled];
    bloomBtn.state = bloomEnabled ? NSControlStateValueOn : NSControlStateValueOff;

    float bloomStr = [defs objectForKey:XRG_3DBloomStrength] ? [defs floatForKey:XRG_3DBloomStrength] : 0.75f;
    bloomStr = fminf(2.0f, fmaxf(0.0f, bloomStr));
    NSSlider *bloomSlider = [ThreeDPrefView viewWithTag:XRG3DTagBloomStrength];
    bloomSlider.doubleValue = bloomStr;
    bloomSlider.enabled = bloomEnabled;
    NSTextField *bloomValLbl = [ThreeDPrefView viewWithTag:XRG3DTagBloomStrengthLabel];
    bloomValLbl.stringValue = [NSString stringWithFormat:@"%d%%", (int)lrintf(bloomStr * 100.0f)];

    NSButton *pauseBtn = [ThreeDPrefView viewWithTag:XRG3DTagAutoPause];
    pauseBtn.state = [defs boolForKey:XRG_3DAutoPauseHidden] ? NSControlStateValueOn : NSControlStateValueOff;

    NSButton *launchBtn = [ThreeDPrefView viewWithTag:XRG3DTagReopenAtLaunch];
    launchBtn.state = [defs boolForKey:XRG_3DEnabled] ? NSControlStateValueOn : NSControlStateValueOff;

    [self refresh3DStatus];
}

- (void)refresh3DStatus {
    if (!ThreeDPrefView) return;
    XRG3DWindowController *ctrl = [XRG3DWindowController sharedController];
    NSTextField *statusLabel = [ThreeDPrefView viewWithTag:XRG3DTagStatusLabel];
    NSButton *toggleBtn = [ThreeDPrefView viewWithTag:XRG3DTagToggleButton];
    if (ctrl.is3DOpen) {
        statusLabel.stringValue = [NSString stringWithFormat:@"Active backend: %@ (⌘3 to toggle, H hides HUD)", ctrl.activeBackendName];
        toggleBtn.title = @"Close 3D Mode";
    } else {
        NSInteger eng = [[NSUserDefaults standardUserDefaults] integerForKey:XRG_3DEngine];
        statusLabel.stringValue = (eng == XRG3DEngineMetal)
            ? @"Closed — Native Metal selected (lightweight, ~20-30 MB RAM when open)"
            : @"Closed — Three.js selected (uses WebGPU when available, WebGL2 fallback)";
        toggleBtn.title = @"Open 3D Mode";
    }
    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
    BOOL bloomEnabled = [defs boolForKey:XRG_3DBloomEnabled];
    float bloomStr = [defs objectForKey:XRG_3DBloomStrength] ? [defs floatForKey:XRG_3DBloomStrength] : 0.75f;
    bloomStr = fminf(2.0f, fmaxf(0.0f, bloomStr));
    NSSlider *bloomSlider = [ThreeDPrefView viewWithTag:XRG3DTagBloomStrength];
    bloomSlider.doubleValue = bloomStr;
    bloomSlider.enabled = bloomEnabled;
    NSTextField *bloomValLbl = [ThreeDPrefView viewWithTag:XRG3DTagBloomStrengthLabel];
    bloomValLbl.stringValue = [NSString stringWithFormat:@"%d%%", (int)lrintf(bloomStr * 100.0f)];
}

- (IBAction)threeDPrefChanged:(id)sender {
    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
    NSInteger tag = [sender tag];
    if (tag == XRG3DTagEngine) {
        [defs setInteger:([sender indexOfSelectedItem] == 1 ? XRG3DEngineMetal : XRG3DEngineThreeJS) forKey:XRG_3DEngine];
    } else if (tag == XRG3DTagWindowBehavior) {
        [defs setInteger:[sender indexOfSelectedItem] forKey:XRG_3DWindowBehavior];
    } else if (tag == XRG3DTagSceneMode) {
        [defs setInteger:[sender indexOfSelectedItem] forKey:XRG_3DSceneMode];
    } else if (tag == XRG3DTagVisualStyle) {
        [defs setInteger:[sender indexOfSelectedItem] forKey:XRG_3DVisualStyle];
    } else if (tag == XRG3DTagWaterfallSource) {
        [defs setInteger:[sender indexOfSelectedItem] forKey:XRG_3DWaterfallSource];
    } else if (tag == XRG3DTagWaterfallStyle) {
        [defs setInteger:[sender indexOfSelectedItem] forKey:XRG_3DWaterfallStyle];
    } else if (tag == XRG3DTagColormap) {
        [defs setInteger:[sender indexOfSelectedItem] forKey:XRG_3DColormap];
    } else if (tag == XRG3DTagTargetFPS) {
        [defs setInteger:([sender indexOfSelectedItem] == 1 ? 30 : 60) forKey:XRG_3DTargetFPS];
    } else if (tag == XRG3DTagBloom) {
        [defs setBool:([sender state] == NSControlStateValueOn) forKey:XRG_3DBloomEnabled];
    } else if (tag == XRG3DTagBloomStrength) {
        float val = fminf(2.0f, fmaxf(0.0f, [sender floatValue]));
        [defs setFloat:val forKey:XRG_3DBloomStrength];
        NSTextField *bloomValLbl = [ThreeDPrefView viewWithTag:XRG3DTagBloomStrengthLabel];
        bloomValLbl.stringValue = [NSString stringWithFormat:@"%d%%", (int)lrintf(val * 100.0f)];
    } else if (tag == XRG3DTagAutoPause) {
        [defs setBool:([sender state] == NSControlStateValueOn) forKey:XRG_3DAutoPauseHidden];
    } else if (tag == XRG3DTagReopenAtLaunch) {
        [defs setBool:([sender state] == NSControlStateValueOn) forKey:XRG_3DEnabled];
    }
    [[XRG3DWindowController sharedController] reloadConfigurationFromDefaults];
    [self refresh3DStatus];
}

- (IBAction)toggle3DFromPrefs:(id)sender {
    [[XRG3DWindowController sharedController] toggle3DMode];
    [self refresh3DStatus];
}

- (IBAction)reset3DCameraFromPrefs:(id)sender {
    [[XRG3DWindowController sharedController] resetCamera];
}

-(IBAction) openWeatherStationList:(id)sender {
    [[NSWorkspace sharedWorkspace] openURL:[NSURL URLWithString:XRGWeatherStationListURL]];
}

- (IBAction)setShowUnknownSensors:(NSButton *)sender {
    [[NSUserDefaults standardUserDefaults] setBool:(sender.state == NSControlStateValueOn) forKey:XRG_tempShowUnknownSensors];
    [self setUpTemperaturePanel];   // the sensor lists change
    [self.xrgGraphWindow.temperatureView setNeedsDisplay:YES];
}

// These last methods are required for the toolbar

// This method is required of NSToolbar delegates.  It takes an identifier, and returns the matching NSToolbarItem.
// It also takes a parameter telling whether this toolbar item is going into an actual toolbar, or whether it's
// going to be displayed in a customization palette.
- (NSToolbarItem *)toolbar:(NSToolbar *)toolbar itemForItemIdentifier:(NSString *)itemIdentifier willBeInsertedIntoToolbar:(BOOL)flag
{
    // We create and autorelease a new NSToolbarItem, and then go through the process of setting up its
    // attributes from the master toolbar item matching that identifier in our dictionary of items.
    NSToolbarItem *newItem = [[NSToolbarItem alloc] initWithItemIdentifier:itemIdentifier];
    NSToolbarItem *item=toolbarItems[itemIdentifier];
    
    [newItem setLabel:[item label]];
    [newItem setPaletteLabel:[item paletteLabel]];
    if ([item view] != NULL) {
	[newItem setView:[item view]];
    }
    else {
	[newItem setImage:[item image]];
    }
    [newItem setToolTip:[item toolTip]];
    [newItem setTarget:[item target]];
    [newItem setAction:[item action]];
    [newItem setMenuFormRepresentation:[item menuFormRepresentation]];
    // If we have a custom view, we *have* to set the min/max size - otherwise, it'll default to 0,0 and the custom
    // view won't show up at all!  This doesn't affect toolbar items with images, however.
    if ([newItem view] != NULL) {
	[newItem setMinSize:[[item view] bounds].size];
	[newItem setMaxSize:[[item view] bounds].size];
    }

    return newItem;
}

// This method is required of NSToolbar delegates.  It returns an array holding identifiers for the default
// set of toolbar items.  It can also be called by the customization palette to display the default toolbar.    
- (NSArray *)toolbarDefaultItemIdentifiers:(NSToolbar*)toolbar {
    return @[@"General", @"Appearance", @"CPU", @"RAM", @"Temperature", @"Network", @"Disk", @"Weather", @"Stocks", @"3DMode"];
}

// This method is required of NSToolbar delegates.  It returns an array holding identifiers for all allowed
// toolbar items in this toolbar.  Any not listed here will not be available in the customization palette.
- (NSArray *)toolbarAllowedItemIdentifiers:(NSToolbar*)toolbar {
    return @[@"General", @"Appearance", @"CPU", @"RAM", @"Temperature", @"Network", @"Disk", @"Weather", @"Stocks", @"3DMode"];
}

- (NSArray *)toolbarSelectableItemIdentifiers:(NSToolbar*)toolbar {
    return @[@"General", @"Appearance", @"CPU", @"RAM", @"Temperature", @"Network", @"Disk", @"Weather", @"Stocks", @"3DMode"];
}

- (void) windowWillClose:(NSNotification *)aNotification {
	[self save:self];
}

@end
