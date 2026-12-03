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
//  XRGGraphWindow.m
//

#import "XRGGraphWindow.h"
#import "XRGCompat.h"
#import "XRGThemes.h"
#import "XRGStatusItemController.h"
#import "definitions.h"
#import <stdio.h>
#import <IOKit/IOMessage.h>
#import <IOKit/pwr_mgt/IOPMLib.h>

// sleep/wake notifications
bool systemJustWokeUp;
io_object_t powerConnection;
void sleepNotification(void *refcon, io_service_t service, natural_t messageType, void *messageArgument);

@implementation XRGGraphWindow

///// Initialization Methods /////

+ (void)initialize {
    // first set up the defaults
    NSUserDefaults *defaults = [NSUserDefaults standardUserDefaults];
    [defaults registerDefaults:[self getDefaultPrefs]];
}

- (instancetype)initWithContentRect:(NSRect)contentRect styleMask:(NSWindowStyleMask)aStyle backing:(NSBackingStoreType)bufferingType defer:(BOOL)flag {
	if (self = [super initWithContentRect:contentRect styleMask:aStyle backing:bufferingType defer:flag]) {
		// Initialize the settings class
		self.appSettings = [[XRGSettings alloc] init];
		
		// Initialize the module manager class
		self.moduleManager = [[XRGModuleManager alloc] initWithWindow:self];
		
		// Initialize the font manager
		self.fontManager = [NSFontManager sharedFontManager];
		
		// Initialize other status variables.
		systemJustWokeUp = NO;
		self.xrgCheckURL = nil;
		
		// Get the User Defaults object
		NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];    
		
		// Set variables from the user defaults
		[self setupSettingsFromDictionary:[defs dictionaryRepresentation]];

		// register for sleep/wake notifications
		CFRunLoopSourceRef rls;
		IONotificationPortRef thePortRef;
		io_object_t notifier;
        
        // XRG moves and resizes itself (see sendEvent:), so the system's own window dragging and
        // edge resizing are turned off and can't fight with it.
        [self setMovable:NO];
        self.styleMask &= ~NSWindowStyleMaskResizable;

		powerConnection = IORegisterForSystemPower(NULL, &thePortRef, sleepNotification, &notifier );

		if (powerConnection == 0) NSLog(@"Failed to register for sleep/wake events.");

		rls = IONotificationPortGetRunLoopSource(thePortRef);
		CFRunLoopAddSource(CFRunLoopGetCurrent(), rls, kCFRunLoopDefaultMode);
		
		if ([self.appSettings checkForUpdates]) {
			[self checkServerForUpdates];
		}
	}
	
	return self;
}

+ (NSMutableDictionary *) getDefaultPrefs {
    NSMutableDictionary *appDefs = [NSMutableDictionary dictionary];
    BOOL useMetricUnits = NO;
    if( @available( macOS 10.12, * )  ) {
        NSLocale *locale = [NSLocale currentLocale];
        useMetricUnits = locale.usesMetricSystem;
    }
    NSNumber *defaultUnitIndex = useMetricUnits ? @(1) : @(0);
    
    appDefs[XRG_backgroundTransparency] = @"0.9";
    appDefs[XRG_graphBGTransparency]    = @"0.9";
    appDefs[XRG_graphFG1Transparency]   = @"1.0";
    appDefs[XRG_graphFG2Transparency]   = @"1.0";
    appDefs[XRG_graphFG3Transparency]   = @"1.0";
    appDefs[XRG_borderTransparency]     = @"0.4";
    appDefs[XRG_textTransparency]       = @"1.0";
    
    // New installs start with the default built-in theme.  (The transparencies set above are
    // overridden by the theme's own values.)
    NSDictionary *defaultTheme = [XRGThemes xtfDictionaryForThemeNamed:XRGDefaultThemeName];
    if (defaultTheme) [appDefs addEntriesFromDictionary:defaultTheme];
    appDefs[XRG_themeName] = XRGDefaultThemeName;
    appDefs[XRG_modernGraphs] = @YES;
    appDefs[XRG_showMenuBarMeter] = @NO;
    appDefs[XRG_appearanceMode] = @(XRGAppearanceModeSystem);
    
    appDefs[XRG_graphFont] = [XRGCompat archivedDataWithObject:[NSFont systemFontOfSize:10.0]];
                
    appDefs[XRG_windowWidth] = @"140";
    appDefs[XRG_windowHeight] = @"700";
	
	NSScreen *mainScreen = [NSScreen mainScreen];
	NSRect screenFrame = [mainScreen frame];
	appDefs[XRG_windowOriginX] = [NSNumber numberWithInt:screenFrame.origin.x + (0.5 * screenFrame.size.width) - 70];
    appDefs[XRG_windowOriginY] = [NSNumber numberWithInt:screenFrame.origin.y + screenFrame.size.height - 50 - 700];
    
    appDefs[XRG_borderWidth] = @"4";
    appDefs[XRG_graphOrientationVertical] = @"YES";
    appDefs[XRG_antiAliasing] = @"YES";
    appDefs[XRG_graphRefresh] = @"1.0";
    appDefs[XRG_showCPUGraph] = @"YES";
    appDefs[XRG_showMemoryGraph] = @"YES";
    appDefs[XRG_showBatteryGraph] = @"YES";
    appDefs[XRG_showTemperatureGraph] = @"YES";
    appDefs[XRG_showNetworkGraph] = @"YES";
    appDefs[XRG_showDiskGraph] = @"YES";
    appDefs[XRG_showWeatherGraph] = @"YES";
    appDefs[XRG_showStockGraph] = @"YES";
	appDefs[XRG_showGPUGraph] = @"YES";
    appDefs[XRG_windowLevel] = @"0";
    appDefs[XRG_stickyWindow] = @"YES";
    appDefs[XRG_checkForUpdates] = @"YES";
    appDefs[XRG_dropShadow] = @"NO";
    appDefs[XRG_autoExpandGraph] = @"YES";
    appDefs[XRG_foregroundWhenExpanding] = @"NO";
    appDefs[XRG_showSummary] = @"YES";
    appDefs[XRG_minimizeUpDown] = @"";
    appDefs[XRG_isDockIconHidden] = @"NO";
    
    appDefs[XRG_showCPUBars] = @"YES";
    appDefs[XRG_separateCPUColor] = @"YES";
    appDefs[XRG_showCPUTemperature] = @"NO";
    appDefs[XRG_cpuTemperatureUnits] = defaultUnitIndex;
    appDefs[XRG_showLoadAverage] = @"YES";
    appDefs[XRG_cpuShowAverageUsage] = @"YES";
    appDefs[XRG_cpuShowUptime] = @"YES";
    
    appDefs[XRG_showMemoryPagingGraph] = @"YES";
    appDefs[XRG_memoryShowWired] = @"YES";
    appDefs[XRG_memoryShowActive] = @"YES";
    appDefs[XRG_memoryShowInactive] = @"YES";
    appDefs[XRG_memoryShowFree] = @"YES";
    appDefs[XRG_memoryShowCache] = @"YES";
    appDefs[XRG_memoryShowPage] = @"YES";
    
    appDefs[XRG_tempUnits] = defaultUnitIndex;
    appDefs[XRG_tempFG1Location] = @"0";
    appDefs[XRG_tempFG2Location] = @"1";
    appDefs[XRG_tempFG3Location] = @"2";

    appDefs[XRG_netMinGraphScale] = @"1024";
    appDefs[XRG_netGraphMode] = @"0";
    appDefs[XRG_showTotalBandwidthSinceBoot] = @"YES";
    appDefs[XRG_showTotalBandwidthSinceLoad] = @"YES";
    appDefs[XRG_networkInterface] = @"All";

    appDefs[XRG_diskGraphMode] = @"0";

    appDefs[XRG_ICAO] = @"KMOP";
    appDefs[XRG_secondaryWeatherGraph] = @"1";
    appDefs[XRG_temperatureUnits] = defaultUnitIndex;
    appDefs[XRG_distanceUnits] = defaultUnitIndex;
    appDefs[XRG_pressureUnits] = defaultUnitIndex;
    
    appDefs[XRG_stockSymbols] = @"AAPL";
    appDefs[XRG_stockGraphTimeFrame] = @"3";
    appDefs[XRG_stockShowChange] = @"YES";
    appDefs[XRG_showDJIA] = @"YES";

    return appDefs;
}

- (void) setupSettingsFromDictionary:(NSDictionary *) defs {
    [self             setBorderWidth:             [defs[XRG_borderWidth] intValue]];
    [self.appSettings setAntiAliasing:            [defs[XRG_antiAliasing] boolValue]];
    [self.appSettings setGraphRefresh:            [defs[XRG_graphRefresh] floatValue]];
    [self.appSettings setStickyWindow:            [defs[XRG_stickyWindow] boolValue]];
    [self.appSettings setWindowLevel:             [defs[XRG_windowLevel] intValue]];
    [self.appSettings setCheckForUpdates:         [defs[XRG_checkForUpdates] boolValue]];
    [self.appSettings setDropShadow:              [defs[XRG_dropShadow] boolValue]];
    [self.appSettings setWindowTitle:             defs[XRG_windowTitle]];
    [self.appSettings setAutoExpandGraph:         [defs[XRG_autoExpandGraph] boolValue]];
    [self.appSettings setForegroundWhenExpanding: [defs[XRG_foregroundWhenExpanding] boolValue]];
    [self.appSettings setShowSummary:             [defs[XRG_showSummary] boolValue]];
    [self.appSettings setMinimizeUpDown:          [defs[XRG_minimizeUpDown] intValue]];
    [self.appSettings setIsDockIconHidden:        [defs[XRG_isDockIconHidden] boolValue]];
    [self.appSettings setModernGraphs:            [defs[XRG_modernGraphs] boolValue]];
    [self.appSettings setShowMenuBarMeter:        [defs[XRG_showMenuBarMeter] boolValue]];

    // Record which theme is in use the first time this version runs.  Someone upgrading from a version
    // without built-in themes already has saved colors of their own; a new install gets the default theme.
    NSString *bundleID = [[NSBundle mainBundle] bundleIdentifier];
    NSDictionary *persisted = bundleID ? [[NSUserDefaults standardUserDefaults] persistentDomainForName:bundleID] : nil;
    if (persisted[XRG_themeName] == nil) {
        NSString *initialTheme = (persisted[XRG_graphFG1Color] != nil) ? @"" : XRGDefaultThemeName;
        [[NSUserDefaults standardUserDefaults] setObject:initialTheme forKey:XRG_themeName];
    }

    // Colors.  A preference that can't be read falls back to the default theme's color.
    NSDictionary *fallbackTheme = [XRGThemes xtfDictionaryForThemeNamed:XRGDefaultThemeName];
    NSColor *(^readColor)(NSString *) = ^NSColor *(NSString *key) {
        return [XRGCompat colorFromData:defs[key]] ?: [XRGCompat colorFromData:fallbackTheme[key]] ?: [NSColor grayColor];
    };
    [self.appSettings setBackgroundColor:        readColor(XRG_backgroundColor)];
    [self.appSettings setGraphBGColor:           readColor(XRG_graphBGColor)];
    [self.appSettings setGraphFG1Color:          readColor(XRG_graphFG1Color)];
    [self.appSettings setGraphFG2Color:          readColor(XRG_graphFG2Color)];
    [self.appSettings setGraphFG3Color:          readColor(XRG_graphFG3Color)];
    [self.appSettings setBorderColor:            readColor(XRG_borderColor)];
    [self.appSettings setTextColor:              readColor(XRG_textColor)];
    [self.appSettings setGraphFont:              [XRGCompat fontFromData:defs[XRG_graphFont]] ?: [NSFont systemFontOfSize:10.0]];
    [self.appSettings setBackgroundTransparency: [defs[XRG_backgroundTransparency] floatValue]];
    [self.appSettings setGraphBGTransparency:    [defs[XRG_graphBGTransparency] floatValue]];
    [self.appSettings setGraphFG1Transparency:   [defs[XRG_graphFG1Transparency] floatValue]];
    [self.appSettings setGraphFG2Transparency:   [defs[XRG_graphFG2Transparency] floatValue]];
    [self.appSettings setGraphFG3Transparency:   [defs[XRG_graphFG3Transparency] floatValue]];
    [self.appSettings setBorderTransparency:     [defs[XRG_borderTransparency] floatValue]];
    [self.appSettings setTextTransparency:       [defs[XRG_textTransparency] floatValue]];

    [self.appSettings setFastCPUUsage:           [defs[XRG_showCPUBars] boolValue]];
    [self.appSettings setSeparateCPUColor:       [defs[XRG_separateCPUColor] boolValue]];
    [self.appSettings setShowCPUTemperature:     [defs[XRG_showCPUTemperature] boolValue]];
    [self.appSettings setCpuTemperatureUnits:    [defs[XRG_cpuTemperatureUnits] intValue]];
    [self.appSettings setShowLoadAverage:        [defs[XRG_showLoadAverage] boolValue]];
    [self.appSettings setCpuShowAverageUsage:    [defs[XRG_cpuShowAverageUsage] boolValue]];
    [self.appSettings setCpuShowUptime:          [defs[XRG_cpuShowUptime] boolValue]];

    [self.appSettings setICAO:                   defs[XRG_ICAO]];
    [self.appSettings setSecondaryWeatherGraph:  [defs[XRG_secondaryWeatherGraph] intValue]];
    [self.appSettings setTemperatureUnits:       [defs[XRG_temperatureUnits] intValue]];
    [self.appSettings setDistanceUnits:          [defs[XRG_distanceUnits] intValue]];
    [self.appSettings setPressureUnits:          [defs[XRG_pressureUnits] intValue]];

    [self.appSettings setShowMemoryPagingGraph:  [defs[XRG_showMemoryPagingGraph] boolValue]];
    [self.appSettings setMemoryShowWired:        [defs[XRG_memoryShowWired] boolValue]];
    [self.appSettings setMemoryShowActive:       [defs[XRG_memoryShowActive] boolValue]];
    [self.appSettings setMemoryShowInactive:     [defs[XRG_memoryShowInactive] boolValue]];
    [self.appSettings setMemoryShowFree:         [defs[XRG_memoryShowFree] boolValue]];
    [self.appSettings setMemoryShowCache:        [defs[XRG_memoryShowCache] boolValue]];
    [self.appSettings setMemoryShowPage:         [defs[XRG_memoryShowPage] boolValue]];
    
    [self.appSettings setTempUnits:              [defs[XRG_tempUnits] intValue]];
    [self.appSettings setTempFG1Location:        defs[XRG_tempFG1Location]];
    [self.appSettings setTempFG2Location:        defs[XRG_tempFG2Location]];
    [self.appSettings setTempFG3Location:        defs[XRG_tempFG3Location]];

    [self.appSettings setNetMinGraphScale:            [defs[XRG_netMinGraphScale] intValue]];
    [self.appSettings setNetGraphMode:                [defs[XRG_netGraphMode] intValue]];
    [self.appSettings setShowTotalBandwidthSinceBoot: [defs[XRG_showTotalBandwidthSinceBoot] boolValue]];
    [self.appSettings setShowTotalBandwidthSinceLoad: [defs[XRG_showTotalBandwidthSinceLoad] boolValue]];
    [self.appSettings setNetworkInterface:            defs[XRG_networkInterface]];

    [self.appSettings setDiskGraphMode:          [defs[XRG_diskGraphMode] intValue]];

    [self.appSettings setStockSymbols:           defs[XRG_stockSymbols]];
    [self.appSettings setStockGraphTimeFrame:    [defs[XRG_stockGraphTimeFrame] intValue]];
    [self.appSettings setStockShowChange:        [defs[XRG_stockShowChange] boolValue]];
    [self.appSettings setShowDJIA:               [defs[XRG_showDJIA] boolValue]];
            
    //Set the background color to clear
    [self setBackgroundColor:[NSColor clearColor]];

    //set the transparency close to one.
    [self setAlphaValue:0.99];

    //turn off opaqueness
    [self setOpaque:NO];

    [self setHasShadow:self.appSettings.dropShadow];
    
    // Set these after we have initialized the parentWindow
    [self setMinSize:[self.moduleManager getMinSize]];
    [self.moduleManager windowChangedToSize:self.frame.size];
    [self setWindowLevelHelper: [defs[XRG_windowLevel] intValue]];    
        
    [self.moduleManager setGraphOrientationVertical: [defs[XRG_graphOrientationVertical] boolValue]];
    [self setMinSize:[self.moduleManager getMinSize]];

    // Resize and separator cursors.
    [self setAcceptsMouseMovedEvents:YES];
    [self updateTrackingForCursor];

    // Light/dark palettes, following macOS if asked to.
    [self startFollowingAppearance];
}

void sleepNotification(void *refcon, io_service_t service, natural_t messageType, void *messageArgument) {
     switch(messageType) {
        case kIOMessageSystemWillSleep: 
            IOAllowPowerChange(powerConnection, (long) messageArgument);
            break;
        case kIOMessageCanSystemSleep:
            IOAllowPowerChange(powerConnection, (long) messageArgument);
            break;
        case kIOMessageSystemHasPoweredOn:
            systemJustWokeUp = YES;
            break;
     }
} 

- (bool)systemJustWokeUp {
    return systemJustWokeUp;
}

- (void)setSystemJustWokeUp:(bool)yesNo {
    systemJustWokeUp = yesNo;
}

- (void)checkServerForUpdates {
    self.xrgCheckURL = [[XRGURL alloc] init];
    [self.xrgCheckURL setURLString:@"https://download.gauchosoft.com/xrg/latest_version.txt"];
    [self.xrgCheckURL loadURLInBackground];
}

- (void)checkServerForUpdatesPostProcess {
    if (self.xrgCheckURL == nil) return;
    
    if ([self.xrgCheckURL didErrorOccur]) {
        self.xrgCheckURL = nil;
    }
    
    if ([self.xrgCheckURL isDataReady]) {
		NSString *myVersion = (NSString *)CFBundleGetValueForInfoDictionaryKey(CFBundleGetMainBundle(), CFSTR("CFBundleVersion"));
		NSString *s = [[NSString alloc] initWithData:[self.xrgCheckURL getData] encoding:NSASCIIStringEncoding];
        s = [s stringByTrimmingCharactersInSet:[NSCharacterSet whitespaceAndNewlineCharacterSet]];
		
		if ([self isVersion:s laterThanVersion:myVersion]) {
			NSString *mesg = [NSString stringWithFormat:@"XRG %@ is now available.  You are currently running XRG %@.  If you would like visit the XRG website to upgrade, click More Info.", s, myVersion];
			
            NSAlert *alert = [[NSAlert alloc] init];
            alert.alertStyle = NSAlertStyleInformational;
            alert.messageText = @"An XRG update is available";
            alert.informativeText = mesg;
            [alert addButtonWithTitle:@"More Info"];
            [alert addButtonWithTitle:@"Disable Checking"];
            [alert addButtonWithTitle:@"Not Yet"];

            NSModalResponse buttonClicked = [alert runModal];
            if (buttonClicked == NSAlertFirstButtonReturn) {            // More Info
                [[NSWorkspace sharedWorkspace] openURL:[NSURL URLWithString:@"https://www.gauchosoft.com/xrg/"]];
            }
            else if (buttonClicked == NSAlertSecondButtonReturn) {      // Disable Checking
                [self.appSettings setCheckForUpdates:NO];
                [[NSUserDefaults standardUserDefaults] setObject:@"NO" forKey:XRG_checkForUpdates];
            }
            // Not Yet: nothing to do.
        }
        
        self.xrgCheckURL = nil;
    }
}

- (bool)isVersion:(NSString *)latestVersion laterThanVersion:(NSString *)currentVersion {
	if ([latestVersion isEqualToString:currentVersion]) {
		return NO;
	}
	else {
		//NSLog(@"Current Version: %@   Latest Version: %@", currentVersion, latestVersion);
		NSArray *latestComponents = [latestVersion componentsSeparatedByString:@"."];
		NSArray *currentComponents = [currentVersion componentsSeparatedByString:@"."];
		
		NSInteger numLatestComponents = [latestComponents count];
		NSInteger numCurrentComponents = [currentComponents count];
		NSInteger numIterationsToDo = 0;
		
		if (numLatestComponents > numCurrentComponents) numIterationsToDo = numCurrentComponents;
		else numIterationsToDo = numLatestComponents;
		
		if (!numIterationsToDo) return NO;
		
		NSInteger i;
		for (i = 0; i < numIterationsToDo; i++) {
			NSUInteger latestBLocation = [latestComponents[i] rangeOfString:@"b"].location;
			NSUInteger currentBLocation = [currentComponents[i] rangeOfString:@"b"].location;

			int latestNumber = 0;
			int currentNumber = 0;
			int latestBetaNumber = 999999;
			int currentBetaNumber = 999999;
			
			if (latestBLocation != NSNotFound) {
				NSArray *tmpArray = [latestComponents[i] componentsSeparatedByString:@"b"];
				
				if ([tmpArray count] >= 2) {
					latestNumber = [tmpArray[0] intValue];
					latestBetaNumber = [tmpArray[1] intValue];
				}
				else if ([tmpArray count] == 1) {
					latestNumber = [tmpArray[0] intValue];
				}
				else {
					latestNumber = 0;
				}
			}
			else {
				latestNumber = [latestComponents[i] intValue];
			}
			
			if (currentBLocation != NSNotFound) {
				NSArray *tmpArray = [currentComponents[i] componentsSeparatedByString:@"b"];
				
				if ([tmpArray count] >= 2) {
					currentNumber = [tmpArray[0] intValue];
					currentBetaNumber = [tmpArray[1] intValue];
				}
				else if ([tmpArray count] == 1) {
					currentNumber = [tmpArray[0] intValue];
				}
				else {
					currentNumber = 0;
				}
			}
			else {
				currentNumber = [currentComponents[i] intValue];
			}
			
			// Error checking
			if (latestNumber == INT_MAX | latestNumber == INT_MIN) latestNumber = 0;
			if (currentNumber == INT_MAX | currentNumber == INT_MIN) currentNumber = 0;
			if (latestBetaNumber == INT_MAX | latestBetaNumber == INT_MIN) latestBetaNumber = 0;
			if (currentBetaNumber == INT_MAX | currentBetaNumber == INT_MIN) currentBetaNumber = 0;
			
			// Finally do the comparison for this revision.
			if (latestNumber > currentNumber) {
				//NSLog(@"New Version Available %d > %d (%d, %d | %d, %d)", latestNumber, currentNumber, latestNumber, latestBetaNumber, currentNumber, currentBetaNumber);
				return YES;
			}
			else if (currentNumber > latestNumber) {
				//NSLog(@"Current %d < %d (%d, %d | %d, %d)", latestNumber, currentNumber, latestNumber, latestBetaNumber, currentNumber, currentBetaNumber);
				return NO;
			}
			else if (latestNumber == currentNumber && latestBetaNumber > currentBetaNumber) {
				//NSLog(@"New Version Available %d > %d (%d, %d | %d, %d)", latestBetaNumber, currentBetaNumber, latestNumber, latestBetaNumber, currentNumber, currentBetaNumber);
				return YES;
			}
			else if (latestNumber == currentNumber && latestBetaNumber < currentBetaNumber) {
				//NSLog(@"Current %d < %d (%d, %d | %d, %d)", latestBetaNumber, currentBetaNumber, latestNumber, latestBetaNumber, currentNumber, currentBetaNumber);
				return NO;
			}
			
			// If we get here, then we need to move on to the next sub-version.
			//NSLog(@"Passed (%d, %d | %d, %d)", latestNumber, latestBetaNumber, currentNumber, currentBetaNumber);
		}
		
		if (numLatestComponents > numCurrentComponents) {
			return YES;
		}
		else {
			return NO;
		}
	}
}
///// End of Initialization Methods /////


///// Timer Methods /////

- (void)initTimers {
    if (!self.min30Timer) {
        self.min30Timer = [NSTimer scheduledTimerWithTimeInterval:1800.0
														   target:self
														 selector:@selector(min30Update:)
														 userInfo:nil
														  repeats:YES];
    }
    if (!self.min5Timer) {
        self.min5Timer = [NSTimer scheduledTimerWithTimeInterval:300.0
														  target:self
														selector:@selector(min5Update:)
														userInfo:nil
														 repeats:YES];
    }
    if (!self.graphTimer) {
        self.graphTimer = [NSTimer scheduledTimerWithTimeInterval:self.appSettings.graphRefresh
														   target:self
														 selector:@selector(graphUpdate:)
														 userInfo:nil
														  repeats:YES];
    }
    if (!self.fastTimer) {
		self.fastTimer = [NSTimer scheduledTimerWithTimeInterval:0.125
														  target:self
														selector:@selector(fastUpdate:)
														userInfo:nil
														 repeats:YES];
    }
}

- (void)min30Update:(NSTimer *)aTimer {
    [self.moduleManager min30Update];
}

- (void)min5Update:(NSTimer *)aTimer {
    [self.moduleManager min5Update];
}

- (void)graphUpdate:(NSTimer *)aTimer {
    [self.moduleManager graphUpdate];
    [self checkServerForUpdatesPostProcess];
}

- (void)fastUpdate:(NSTimer *)aTimer {
    [self.moduleManager fastUpdate];
}

///// End of Timer Methods /////


///// Methods that set up module references /////
- (void)setBackgroundView:(id)background {
    [background setFrameSize:self.frame.size];
    [background setAutoresizesSubviews:YES];
    [background setNeedsDisplay:YES];
	_backgroundView = background;
}
///// End of methods that set up module references /////


///// Action Methods /////

- (IBAction)setShowCPUGraph:(id)sender {
    [self.backgroundView expandWindow];
    [self.moduleManager setModule:@"CPU" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
    [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setShowGPUGraph:(id)sender {
	[self.backgroundView expandWindow];
	[self.moduleManager setModule:@"GPU" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
	[self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setShowMemoryGraph:(id)sender {
    [self.backgroundView expandWindow];
    [self.moduleManager setModule:@"Memory" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
    [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setShowBatteryGraph:(id)sender {
    [self.backgroundView expandWindow];
    [self.moduleManager setModule:@"Battery" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
    [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setShowTemperatureGraph:(id)sender {
    [self.backgroundView expandWindow];
    [self.moduleManager setModule:@"Temperature" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
    [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setShowNetGraph:(id)sender {    
    [self.backgroundView expandWindow];
    [self.moduleManager setModule:@"Network" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
   [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setShowDiskGraph:(id)sender {
    [self.backgroundView expandWindow];
    [self.moduleManager setModule:@"Disk" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
    [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setShowWeatherGraph:(id)sender {
    [self.backgroundView expandWindow];
    [self.moduleManager setModule:@"Weather" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
    [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setShowStockGraph:(id)sender {
    [self.backgroundView expandWindow];
    [self.moduleManager setModule:@"Stock" isDisplayed:([sender state] == NSOnState)];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
    [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setWindowTitle:(id)sender {
    [self.appSettings setWindowTitle:[sender stringValue]];
    [self.backgroundView setNeedsDisplay:YES];
}

- (IBAction)setBorderWidthAction:(id)sender {
    [self.backgroundView expandWindow];
    [self setBorderWidth: [sender intValue]];
    [self setMinSize:[self.moduleManager getMinSize]];
    [self.moduleManager windowChangedToSize:[self frame].size];
}

- (IBAction)setGraphOrientation:(id)sender {
    [self setGraphOrientationVerticalTo:([sender indexOfSelectedItem] == 0)];	// 0 = vertical, 1 = horizontal
}

- (void)setGraphOrientationVerticalTo:(BOOL)vertical {
    bool wasMinimized = [self minimized];
    if (wasMinimized) {
        [self.backgroundView expandWindow];
    }

    bool graphCurrentlyVertical = [self.moduleManager graphOrientationVertical];
	[self.moduleManager setGraphOrientationVertical:vertical];
    
    if (graphCurrentlyVertical != [self.moduleManager graphOrientationVertical]) {
        // Swap width and height, keeping the top-left corner where it is.
        NSRect tmpRect = NSMakeRect(self.frame.origin.x, self.frame.origin.y + self.frame.size.height - self.frame.size.width, self.frame.size.height, self.frame.size.width);
        NSSize minSize = [self.moduleManager getMinSize];
        tmpRect.size.width = MAX(tmpRect.size.width, minSize.width);
        tmpRect.size.height = MAX(tmpRect.size.height, minSize.height);
        [self setMinSize:minSize];
		[self setFrame:tmpRect display:YES animate:YES];
        [self.moduleManager windowChangedToSize:self.frame.size];
	}
    
    // minimize view again if it was originally.
    if (wasMinimized) {
        [self.backgroundView minimizeWindow];
    }
    
    // We need to save this parameter right away.
	[[NSUserDefaults standardUserDefaults] setObject:vertical ? @"YES" : @"NO" forKey:XRG_graphOrientationVertical];
    [self.controller.prefController setUpGeneralPanel];
}

- (IBAction)setAntiAliasing:(id)sender {
	[self.appSettings setAntiAliasing:([sender state] == NSOnState)];
}

- (IBAction)setGraphRefreshActionPart2:(id)sender {
    float f = [sender floatValue];
	f = roundf(f * 5.) * 0.2;
    [self.appSettings setGraphRefresh:f];
    
    [self.graphTimer invalidate];
    self.graphTimer = [NSTimer scheduledTimerWithTimeInterval:f
													   target:self
													 selector:@selector(graphUpdate:)
													 userInfo:nil
													  repeats:YES];
}

- (IBAction)setWindowLevel:(id)sender {
    NSInteger index = [sender indexOfSelectedItem] - 1;

    [self setWindowLevelHelper: index];

    [self.appSettings setWindowLevel: index];
}


- (IBAction)setStickyWindow:(id)sender {
    [self.appSettings setStickyWindow:([sender state] == NSOnState)];
}

- (IBAction)setCheckForUpdates:(id)sender {
    [self.appSettings setCheckForUpdates:([sender state] == NSOnState)];
}

- (IBAction)setDropShadow:(id)sender {
    [self.parentWindow setHasShadow:([sender state] == NSOnState)];
    [self.appSettings setDropShadow:([sender state] == NSOnState)];
}

- (IBAction)setAutoExpandGraph:(id)sender {
    [self.appSettings setAutoExpandGraph:([sender state] == NSOnState)];
}

- (IBAction)setForegroundWhenExpanding:(id)sender {
    [self.appSettings setForegroundWhenExpanding:([sender state] == NSOnState)];
}

- (IBAction)setShowSummary:(id)sender {
    [self.appSettings setShowSummary:([sender state] == NSOnState)];
}

- (IBAction)setMinimizeUpDown:(id)sender {
    [self.appSettings setMinimizeUpDown:[sender indexOfSelectedItem]];
}

- (IBAction)setShowTotalBandwidthSinceBoot:(id)sender {
    [self.appSettings setShowTotalBandwidthSinceBoot:([sender state] == NSOnState)];
}

- (IBAction)setShowTotalBandwidthSinceLoad:(id)sender {
    [self.appSettings setShowTotalBandwidthSinceLoad:([sender state] == NSOnState)];
}

#pragma mark - Layout

+ (NSDictionary<NSString *, NSString *> *)moduleDisplayDefaultsKeys {
    return @{
        @"CPU":         XRG_showCPUGraph,
        @"GPU":         XRG_showGPUGraph,
        @"Memory":      XRG_showMemoryGraph,
        @"Battery":     XRG_showBatteryGraph,
        @"Temperature": XRG_showTemperatureGraph,
        @"Network":     XRG_showNetworkGraph,
        @"Disk":        XRG_showDiskGraph,
        @"Weather":     XRG_showWeatherGraph,
        @"Stock":       XRG_showStockGraph,
    };
}

- (void)setModuleNamed:(NSString *)name displayed:(BOOL)displayed {
    NSString *key = [XRGGraphWindow moduleDisplayDefaultsKeys][name];
    if (key == nil) return;

    // Never hide the last module: an empty window can't be laid out.
    if (!displayed && [self.moduleManager numModulesDisplayed] <= 1 && [[self.moduleManager getModuleByName:name] isDisplayed]) {
        NSBeep();
        return;
    }

    [self.backgroundView expandWindow];
    [self.moduleManager setModule:name isDisplayed:displayed];
	[self setMinSize:[self.moduleManager getMinSize]];
	[self checkWindowSize];
    [self.moduleManager windowChangedToSize:[self frame].size];

    [[NSUserDefaults standardUserDefaults] setObject:displayed ? @"YES" : @"NO" forKey:key];
    [self.controller.prefController setUpGeneralPanel];
}

- (void)resetModuleSizes {
    [self.moduleManager resetModuleSizes];
}

#pragma mark - Themes, graph style and menu bar meter

- (void)themeDidChange {
    // Custom colors are remembered for the appearance they were chosen in.
    if (self.appliedPaletteIsDark != nil && [[[NSUserDefaults standardUserDefaults] stringForKey:XRG_themeName] length] == 0) {
        [[NSUserDefaults standardUserDefaults] setObject:[self.appSettings xtfDictionary]
                                                  forKey:(self.appliedPaletteIsDark.boolValue ? XRG_customPaletteDark : XRG_customPaletteLight)];
    }

    [self.contentView setNeedsDisplay:YES];
    for (NSView *subview in self.contentView.subviews) {
        [subview setNeedsDisplay:YES];
    }
    [self.statusItemController refresh];
}

#pragma mark - Light and dark appearance

static void *XRGAppearanceObservationContext = &XRGAppearanceObservationContext;

- (void)dealloc {
    if (self.appliedPaletteIsDark != nil) {
        [NSApp removeObserver:self forKeyPath:@"effectiveAppearance" context:XRGAppearanceObservationContext];
    }
}

- (XRGAppearanceMode)appearanceMode {
    NSInteger mode = [[NSUserDefaults standardUserDefaults] integerForKey:XRG_appearanceMode];
    return (mode == XRGAppearanceModeLight || mode == XRGAppearanceModeDark) ? (XRGAppearanceMode)mode : XRGAppearanceModeSystem;
}

- (void)setAppearanceMode:(XRGAppearanceMode)mode {
    [[NSUserDefaults standardUserDefaults] setInteger:mode forKey:XRG_appearanceMode];
    [self applyAppearanceModeToApp];
    [self.controller.prefController setUpColorPanel];
    // Changing NSApp.appearance changes its effectiveAppearance, which the observer picks up; call
    // it directly too, so the change is immediate even where that notification is coalesced.
    [self appearanceDidChange];
}

// XRG's own windows (Preferences, Sensors, About) and menus follow the chosen mode.
- (void)applyAppearanceModeToApp {
    if (@available(macOS 10.14, *)) {
        switch (self.appearanceMode) {
            case XRGAppearanceModeLight: NSApp.appearance = [NSAppearance appearanceNamed:NSAppearanceNameAqua]; break;
            case XRGAppearanceModeDark:  NSApp.appearance = [NSAppearance appearanceNamed:NSAppearanceNameDarkAqua]; break;
            case XRGAppearanceModeSystem: NSApp.appearance = nil; break;
        }
    }
}

- (BOOL)isDarkAppearance {
    if (@available(macOS 10.14, *)) {
        NSAppearanceName best = [NSApp.effectiveAppearance bestMatchFromAppearancesWithNames:@[NSAppearanceNameAqua, NSAppearanceNameDarkAqua]];
        return [best isEqualToString:NSAppearanceNameDarkAqua];
    }
    return self.appearanceMode != XRGAppearanceModeLight;
}

- (void)startFollowingAppearance {
    // Someone upgrading with custom colors: keep them as the custom palette for the current mode.
    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
    if ([[defs stringForKey:XRG_themeName] length] == 0 && ![defs dictionaryForKey:XRG_customPaletteLight] && ![defs dictionaryForKey:XRG_customPaletteDark]) {
        [defs setObject:[self.appSettings xtfDictionary] forKey:([self isDarkAppearance] ? XRG_customPaletteDark : XRG_customPaletteLight)];
    }

    [self applyAppearanceModeToApp];
    [NSApp addObserver:self forKeyPath:@"effectiveAppearance" options:0 context:XRGAppearanceObservationContext];
    [self appearanceDidChange];
}

- (void)observeValueForKeyPath:(NSString *)keyPath ofObject:(id)object change:(NSDictionary<NSKeyValueChangeKey, id> *)change context:(void *)context {
    if (context != XRGAppearanceObservationContext) {
        [super observeValueForKeyPath:keyPath ofObject:object change:change context:context];
        return;
    }
    dispatch_async(dispatch_get_main_queue(), ^{
        [self appearanceDidChange];
    });
}

// Switches to the light or dark palette when the effective appearance changes.
- (void)appearanceDidChange {
    BOOL dark = [self isDarkAppearance];
    if (self.appliedPaletteIsDark != nil && self.appliedPaletteIsDark.boolValue == dark) return;

    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
    NSString *themeName = [defs stringForKey:XRG_themeName];
    if (themeName.length > 0) {
        NSDictionary *theme = [XRGThemes xtfDictionaryForThemeNamed:themeName dark:dark];
        if (theme && [self.appSettings readXTFDictionary:theme]) {
            [defs setObject:themeName forKey:XRG_themeName];    // readXTFDictionary marks colors as custom
        }
    }
    else {
        // Custom colors: use the palette made for this mode, or keep the current colors if there isn't one.
        NSDictionary *palette = [defs dictionaryForKey:(dark ? XRG_customPaletteDark : XRG_customPaletteLight)];
        if (palette && [XRGSettings isValidXTFDictionary:palette]) {
            [self.appSettings readXTFDictionary:palette];
        }
    }

    self.appliedPaletteIsDark = @(dark);
    [self.controller.prefController setUpColorPanel];
    [self themeDidChange];
}

- (BOOL)applyThemeNamed:(NSString *)themeName {
    NSDictionary *theme = [XRGThemes xtfDictionaryForThemeNamed:themeName dark:[self isDarkAppearance]];
    if (!theme || ![self.appSettings readXTFDictionary:theme]) return NO;

    [[NSUserDefaults standardUserDefaults] setObject:themeName forKey:XRG_themeName];
    [self.controller.prefController setUpColorPanel];
    [self themeDidChange];
    return YES;
}

- (void)setModernGraphs:(BOOL)enabled {
    [self.appSettings setModernGraphs:enabled];
    [[NSUserDefaults standardUserDefaults] setBool:enabled forKey:XRG_modernGraphs];
    [self themeDidChange];
}

- (void)setShowMenuBarMeter:(BOOL)show {
    [self.appSettings setShowMenuBarMeter:show];
    [[NSUserDefaults standardUserDefaults] setBool:show forKey:XRG_showMenuBarMeter];

    if (show) {
        if (!self.statusItemController) {
            self.statusItemController = [[XRGStatusItemController alloc] initWithSettings:self.appSettings graphWindow:self];
        }
        [self.statusItemController start];
    }
    else {
        [self.statusItemController stop];
        self.statusItemController = nil;
    }
}

- (IBAction)setObjectsToColor:(id)sender {
    switch ([sender tag]) {
        case 21: [self.appSettings setBackgroundColor: [sender color]]; break;
        case 22: [self.appSettings setGraphBGColor:    [sender color]]; break;
        case 23: [self.appSettings setGraphFG1Color:   [sender color]]; break;
        case 24: [self.appSettings setGraphFG2Color:   [sender color]]; break;
        case 25: [self.appSettings setGraphFG3Color:   [sender color]]; break;
        case 26: [self.appSettings setBorderColor:     [sender color]]; break;
        case 27: [self.appSettings setTextColor:       [sender color]]; break;
    }
    [[NSUserDefaults standardUserDefaults] setObject:@"" forKey:XRG_themeName];   // custom colors
    [self themeDidChange];
}

- (void)setObjectsToTransparency:(id) sender {
    switch([sender tag]) {
        case 21: [self.appSettings setBackgroundTransparency: [sender floatValue]]; break;
        case 22: [self.appSettings setGraphBGTransparency:    [sender floatValue]]; break;
        case 23: [self.appSettings setGraphFG1Transparency:   [sender floatValue]]; break;
        case 24: [self.appSettings setGraphFG2Transparency:   [sender floatValue]]; break;
        case 25: [self.appSettings setGraphFG3Transparency:   [sender floatValue]]; break;
        case 26: [self.appSettings setBorderTransparency:     [sender floatValue]]; break;
        case 27: [self.appSettings setTextTransparency:       [sender floatValue]]; break;
    }

    [[NSUserDefaults standardUserDefaults] setObject:@"" forKey:XRG_themeName];   // custom colors
    [self themeDidChange];
}

- (IBAction)setFastCPUUsageCheckbox:(id)sender {
	[self.appSettings setFastCPUUsage:([sender state] == NSOnState)];
        
    [self.cpuView setWidth:[[self.moduleManager getModuleByName:@"CPU"] currentSize].width];
    [self.cpuView setNeedsDisplay:YES];
}

- (IBAction)setSeparateCPUColor:(id)sender {
	[self.appSettings setSeparateCPUColor:([sender state] == NSOnState)];
}

- (IBAction)setShowCPUTemperature:(id)sender {
	[self.appSettings setShowCPUTemperature:([sender state] == NSOnState)];
}

- (IBAction)setCPUTemperatureUnits:(id)sender {
    [self.appSettings setCpuTemperatureUnits:[sender indexOfSelectedItem]];
}

- (IBAction)setShowLoadAverage:(id)sender {
    [self.appSettings setShowLoadAverage:([sender state] == NSOnState)];
    
    [self.cpuView graphUpdate:nil];
}

- (IBAction)setCPUShowAverageUsage:(id)sender {
    [self.appSettings setCpuShowAverageUsage:([sender state] == NSOnState)];
    
    [self.cpuView graphUpdate:nil];
}

- (IBAction)setCPUShowUptime:(id)sender {
    [self.appSettings setCpuShowUptime:([sender state] == NSOnState)];
    
    [self.cpuView graphUpdate:nil];
}

- (IBAction)setMemoryCheckbox:(id)sender {
    switch ([sender tag]) {
        case 42:
            [self.appSettings setMemoryShowWired:([sender state] == NSOnState)];
            break;
        case 43:
            [self.appSettings setMemoryShowActive:([sender state] == NSOnState)];
            break;
        case 44:
            [self.appSettings setMemoryShowInactive:([sender state] == NSOnState)];
            break;
        case 45:
            [self.appSettings setMemoryShowFree:([sender state] == NSOnState)];
            break;
        case 46:
            [self.appSettings setMemoryShowCache:([sender state] == NSOnState)];
            break;
        case 47:
            [self.appSettings setMemoryShowPage:([sender state] == NSOnState)];
            break;
        case 48:
            [self.appSettings setShowMemoryPagingGraph:([sender state] == NSOnState)];
            break;
    }
    
    [self.memoryView setNeedsDisplay:YES];
}

- (IBAction)setTempUnits:(id)sender {
    [self.appSettings setTempUnits: [sender indexOfSelectedItem]];
    [self.temperatureView setNeedsDisplay:YES];
}

- (IBAction)setTempFG1Location:(NSMenuItem *)sender {
    [self.appSettings setTempFG1Location:sender.representedObject];
    [self.temperatureView setNeedsDisplay:YES];
}

- (IBAction)setTempFG2Location:(NSMenuItem *)sender {
    [self.appSettings setTempFG2Location:sender.representedObject];
    [self.temperatureView setNeedsDisplay:YES];
}

- (IBAction)setTempFG3Location:(NSMenuItem *)sender {
    [self.appSettings setTempFG3Location:sender.representedObject];
    [self.temperatureView setNeedsDisplay:YES];
}

- (IBAction)setNetGraphMode:(id)sender {
    [self.appSettings setNetGraphMode:[sender selectedRow]];
    [self.netView setNeedsDisplay:YES];
}

- (IBAction)setNetworkInterface:(id)sender {
    NSInteger selectedRow = [sender indexOfSelectedItem];
    if (selectedRow == 0) {
        [self.appSettings setNetworkInterface:@"All"];
    }
    else {
        NSArray *interfaces = [self.netView.miner networkInterfaces];
        if (selectedRow - 1 < [interfaces count])
            [self.appSettings setNetworkInterface:interfaces[(selectedRow - 1)]];
        else
            [self.appSettings setNetworkInterface:@"All"];
    }
}

- (IBAction)setDiskGraphMode:(id)sender {
    [self.appSettings setDiskGraphMode:[sender selectedRow]];
    [self.diskView setNeedsDisplay:YES];
}

- (IBAction)setICAO:(id)sender {
    [self.appSettings setICAO:[sender stringValue]];

    [self.weatherView setURL: [self.appSettings ICAO]];
    [self.weatherView min30Update:nil];
}

- (IBAction)setSecondaryWeatherGraph:(id)sender {
    [self.appSettings setSecondaryWeatherGraph: [sender indexOfSelectedItem]];
    [self.weatherView setNeedsDisplay:YES];
}

- (IBAction)setTemperatureUnits:(id)sender {
    [self.appSettings setTemperatureUnits: [sender indexOfSelectedItem]];
    [self.weatherView setNeedsDisplay:YES];
}

- (IBAction)setDistanceUnits:(id)sender {
    [self.appSettings setDistanceUnits: [sender indexOfSelectedItem]];
    [self.weatherView setNeedsDisplay:YES];
}

- (IBAction)setPressureUnits:(id)sender {
    [self.appSettings setPressureUnits: [sender indexOfSelectedItem]];
    [self.weatherView setNeedsDisplay:YES];
}

- (IBAction)setStockSymbols:(id)sender {
    [self.appSettings setStockSymbols:[sender stringValue]];
    
    [self.stockView setStockSymbolsFromString:[sender stringValue]];
}

- (IBAction)setStockGraphTimeFrame:(id)sender {
    [self.appSettings setStockGraphTimeFrame:[sender indexOfSelectedItem]];
    [self.stockView setNeedsDisplay:YES];
}

- (IBAction)setStockShowChange:(id)sender {
    [self.appSettings setStockShowChange:([sender state] == NSOnState)];
    [self.stockView setNeedsDisplay:YES];
}

- (IBAction)setShowDJIA:(id)sender {
    [self.appSettings setShowDJIA:([sender state] == NSOnState)];
    [self.stockView setNeedsDisplay:YES];
}


///// End of Action Methods /////


///// Action Helpers /////

- (void)setWindowLevelHelper:(NSInteger)index
{
    if (index == 0)
    {
        [self setLevel:NSNormalWindowLevel];
    }
    else if (index == 1)
    {
        [self setLevel:NSFloatingWindowLevel];
    }
    else {
        [self setLevel:kCGBackstopMenuLevel];
    }
}

- (NSColor *)colorForTag:(NSInteger)aTag {
    switch (aTag) {
        case 21:  return [self.appSettings backgroundColor];
        case 22:  return [self.appSettings graphBGColor];
        case 23:  return [self.appSettings graphFG1Color];
        case 24:  return [self.appSettings graphFG2Color];
        case 25:  return [self.appSettings graphFG3Color];
        case 26:  return [self.appSettings borderColor];
        case 27:  return [self.appSettings textColor];
    }
    
    return nil;
}

- (float)transparencyForTag:(NSInteger)aTag {
    switch (aTag) {
        case 21: return [self.appSettings backgroundTransparency];
        case 22: return [self.appSettings graphBGTransparency];
        case 23: return [self.appSettings graphFG1Transparency];
        case 24: return [self.appSettings graphFG2Transparency];
        case 25: return [self.appSettings graphFG3Transparency];
        case 26: return [self.appSettings borderTransparency];
        case 27: return [self.appSettings textTransparency];
    }
    
    return 1.0;
}

- (void)checkWindowSize {
    NSSize smallSizeLimit = [self.moduleManager getMinSize];
	NSRect newFrame = self.frame;
    if (newFrame.size.width < smallSizeLimit.width || newFrame.size.height < smallSizeLimit.height) {
        [self setMinSize:[self.moduleManager getMinSize]];
		newFrame.size.width = MAX(newFrame.size.width, smallSizeLimit.width);
		newFrame.size.height = MAX(newFrame.size.height, smallSizeLimit.height);
		[self setFrame:newFrame display:YES animate:YES];
        [self.moduleManager windowChangedToSize:self.frame.size];
    }
}

///// End of Action Helpers /////


///// Event Handlers /////

// Custom windows that use the NSBorderlessWindowMask can't become key by default.
- (BOOL) canBecomeKeyWindow {
    return YES;
}

- (void)performClose:(id)sender {
    if([[self delegate] windowShouldClose: self])
        [self close];
}

- (void)performMiniaturize:(id)sender {
    [self miniaturize: nil];
}

- (void)windowDidResize:(NSNotification *)aNotification {
    if (self.moduleManager)
        [self.moduleManager windowChangedToSize:[self frame].size];
}

- (void)cleanupBeforeExiting {
	NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
	BOOL wasMinimized = [defs boolForKey:XRG_windowIsMinimized];
	[self.backgroundView expandWindow];
	[defs setBool:wasMinimized forKey:XRG_windowIsMinimized];
    [defs synchronize];
}


- (void)mouseDown:(NSEvent *)theEvent {
    // This is to fix a bug in Cocoa where if the mouse is double-clicked causing 
    // a window move/resize, and double clicked again, the content view does not 
    // get the mouseDown.  In the content view, there is a check so the code doesn't 
    // start looping (the content view mouseDown calls [self mouseDown])
    [self.backgroundView mouseDownAction:theEvent];
    [super mouseDown:theEvent];
}

- (BOOL)isMovableByWindowBackground {
	// XRG moves itself in sendEvent: (with snapping); the system must not move it as well.
	return NO;
}

#pragma mark - Moving, resizing and separator dragging

typedef NS_OPTIONS(NSUInteger, XRGResizeEdges) {
    XRGResizeEdgeNone   = 0,
    XRGResizeEdgeLeft   = 1 << 0,
    XRGResizeEdgeRight  = 1 << 1,
    XRGResizeEdgeBottom = 1 << 2,
    XRGResizeEdgeTop    = 1 << 3,
};

typedef NS_ENUM(NSInteger, XRGMouseOperation) {
    XRGMouseOperationNone = 0,
    XRGMouseOperationMove,
    XRGMouseOperationResize,
    XRGMouseOperationSeparator,
};

static XRGMouseOperation xrgMouseOperation = XRGMouseOperationNone;
static XRGResizeEdges xrgResizeEdges = XRGResizeEdgeNone;
static NSRect xrgFrameAtDragStart;
static NSInteger xrgSeparatorIndex = -1;
static NSPoint xrgLastSeparatorPoint;

// How close to the window's edge (in points) a click has to be to resize instead of move.
- (CGFloat)resizeGrabWidth {
    return MAX(5.0, self.borderWidth + 2.0);
}

- (XRGResizeEdges)resizeEdgesAtPoint:(NSPoint)p {
    if (self.minimized) return XRGResizeEdgeNone;

    NSRect bounds = self.contentView.bounds;
    CGFloat grab = [self resizeGrabWidth];
    CGFloat corner = grab * 2.5;    // corners are easier to hit than the thin edges
    XRGResizeEdges edges = XRGResizeEdgeNone;

    BOOL nearLeft = p.x - NSMinX(bounds) < grab, nearRight = NSMaxX(bounds) - p.x < grab;
    BOOL nearBottom = p.y - NSMinY(bounds) < grab, nearTop = NSMaxY(bounds) - p.y < grab;
    BOOL cornerLeft = p.x - NSMinX(bounds) < corner, cornerRight = NSMaxX(bounds) - p.x < corner;
    BOOL cornerBottom = p.y - NSMinY(bounds) < corner, cornerTop = NSMaxY(bounds) - p.y < corner;

    if (nearLeft || ((nearBottom || nearTop) && cornerLeft)) edges |= XRGResizeEdgeLeft;
    if (nearRight || ((nearBottom || nearTop) && cornerRight)) edges |= XRGResizeEdgeRight;
    if (nearBottom || ((nearLeft || nearRight) && cornerBottom)) edges |= XRGResizeEdgeBottom;
    if (nearTop || ((nearLeft || nearRight) && cornerTop)) edges |= XRGResizeEdgeTop;
    return edges;
}

- (NSInteger)separatorIndexAtPoint:(NSPoint)p {
    if (self.minimized) return -1;

    NSArray<NSValue *> *rects = [self.moduleManager separatorRects];
    for (NSInteger i = 0; i < (NSInteger)rects.count; i++) {
        if (NSPointInRect(p, rects[i].rectValue)) return i;
    }
    return -1;
}

- (NSCursor *)cursorForResizeEdges:(XRGResizeEdges)edges {
    if (edges == XRGResizeEdgeNone) return nil;

    if (@available(macOS 15.0, *)) {
        NSCursorFrameResizePosition position = 0;
        if (edges & XRGResizeEdgeTop)    position |= NSCursorFrameResizePositionTop;
        if (edges & XRGResizeEdgeBottom) position |= NSCursorFrameResizePositionBottom;
        if (edges & XRGResizeEdgeLeft)   position |= NSCursorFrameResizePositionLeft;
        if (edges & XRGResizeEdgeRight)  position |= NSCursorFrameResizePositionRight;
        return [NSCursor frameResizeCursorFromPosition:position inDirections:NSCursorFrameResizeDirectionsAll];
    }

    BOOL horizontal = (edges & (XRGResizeEdgeLeft | XRGResizeEdgeRight)) != 0;
    BOOL vertical = (edges & (XRGResizeEdgeTop | XRGResizeEdgeBottom)) != 0;
    if (horizontal && !vertical) return [NSCursor resizeLeftRightCursor];
    if (vertical && !horizontal) return [NSCursor resizeUpDownCursor];
    return [NSCursor crosshairCursor];      // corners: no diagonal resize cursor before macOS 15
}

- (NSCursor *)separatorCursor {
    return [self.moduleManager graphOrientationVertical] ? [NSCursor resizeUpDownCursor] : [NSCursor resizeLeftRightCursor];
}

- (void)updateCursorForPoint:(NSPoint)p {
    if (xrgMouseOperation != XRGMouseOperationNone) return;

    NSCursor *cursor = [self cursorForResizeEdges:[self resizeEdgesAtPoint:p]];
    if (!cursor && [self separatorIndexAtPoint:p] >= 0) cursor = [self separatorCursor];
    [(cursor ?: [NSCursor arrowCursor]) set];
}

- (void)updateTrackingForCursor {
    NSView *view = self.contentView;
    for (NSTrackingArea *area in view.trackingAreas) {
        if (area.owner == self) [view removeTrackingArea:area];
    }
    NSTrackingArea *area = [[NSTrackingArea alloc] initWithRect:NSZeroRect
                                                        options:(NSTrackingMouseMoved | NSTrackingMouseEnteredAndExited | NSTrackingActiveAlways | NSTrackingInVisibleRect)
                                                          owner:self
                                                       userInfo:nil];
    [view addTrackingArea:area];
}

- (void)mouseMoved:(NSEvent *)event {
    [self updateCursorForPoint:[event locationInWindow]];
}

- (void)mouseExited:(NSEvent *)event {
    if (xrgMouseOperation == XRGMouseOperationNone) [[NSCursor arrowCursor] set];
}

- (NSRect)resizedFrameForMouse:(NSPoint)mouse {
    NSRect frame = xrgFrameAtDragStart;
    CGFloat dx = mouse.x - self.dragStart.x;
    CGFloat dy = mouse.y - self.dragStart.y;
    NSSize minSize = [self.moduleManager getMinSize];

    if (xrgResizeEdges & XRGResizeEdgeRight) {
        frame.size.width = MAX(minSize.width, xrgFrameAtDragStart.size.width + dx);
    }
    if (xrgResizeEdges & XRGResizeEdgeLeft) {
        frame.size.width = MAX(minSize.width, xrgFrameAtDragStart.size.width - dx);
        frame.origin.x = NSMaxX(xrgFrameAtDragStart) - frame.size.width;
    }
    if (xrgResizeEdges & XRGResizeEdgeTop) {
        frame.size.height = MAX(minSize.height, xrgFrameAtDragStart.size.height + dy);
    }
    if (xrgResizeEdges & XRGResizeEdgeBottom) {
        frame.size.height = MAX(minSize.height, xrgFrameAtDragStart.size.height - dy);
        frame.origin.y = NSMaxY(xrgFrameAtDragStart) - frame.size.height;
    }
    return NSIntegralRect(frame);
}

- (void)sendEvent:(NSEvent *)theEvent {
    NSEventType type = [theEvent type];
    NSPoint locationInWindow = [theEvent locationInWindow];
    NSPoint mouseOnScreen = [self convertPointToScreen:locationInWindow];

    switch (type) {
        case NSEventTypeLeftMouseDown:
        {
            // A double click is the title bar's minimize/expand gesture: leave it to the views.
            if (theEvent.clickCount > 1) break;

            self.dragStart = mouseOnScreen;
            self.originAtDragStart = self.frame.origin;
            xrgFrameAtDragStart = self.frame;

            XRGResizeEdges edges = [self resizeEdgesAtPoint:locationInWindow];
            NSInteger separator = (edges == XRGResizeEdgeNone) ? [self separatorIndexAtPoint:locationInWindow] : -1;

            if (edges != XRGResizeEdgeNone) {
                xrgMouseOperation = XRGMouseOperationResize;
                xrgResizeEdges = edges;
                [[self cursorForResizeEdges:edges] set];
                return;     // the views never see a resize
            }
            if (separator >= 0) {
                xrgMouseOperation = XRGMouseOperationSeparator;
                xrgSeparatorIndex = separator;
                xrgLastSeparatorPoint = mouseOnScreen;
                [[self separatorCursor] set];
                return;
            }

            xrgMouseOperation = XRGMouseOperationMove;
            self.draggingWindow = YES;
            break;          // views still get the click (e.g. a double click on the title)
        }

        case NSEventTypeLeftMouseDragged:
        {
            if (xrgMouseOperation == XRGMouseOperationResize) {
                NSRect newFrame = [self resizedFrameForMouse:mouseOnScreen];
                if (!NSEqualRects(newFrame, self.frame)) {
                    [self setFrame:newFrame display:YES];
                    [self.moduleManager windowChangedToSize:newFrame.size];
                }
                return;
            }
            if (xrgMouseOperation == XRGMouseOperationSeparator) {
                CGFloat delta = [self.moduleManager graphOrientationVertical]
                    ? xrgLastSeparatorPoint.y - mouseOnScreen.y     // dragging down grows the module above
                    : mouseOnScreen.x - xrgLastSeparatorPoint.x;    // dragging right grows the module on the left
                if (fabs(delta) >= 1) {
                    [self.moduleManager moveSeparatorAtIndex:xrgSeparatorIndex byDelta:round(delta)];
                    xrgLastSeparatorPoint = mouseOnScreen;
                }
                return;
            }
            if (xrgMouseOperation == XRGMouseOperationMove && self.draggingWindow) {
                NSPoint newOrigin = self.originAtDragStart;
                newOrigin.x += mouseOnScreen.x - self.dragStart.x;
                newOrigin.y += mouseOnScreen.y - self.dragStart.y;
                [self setFrameOrigin:[self snap:newOrigin]];
            }
            break;
        }

        case NSEventTypeLeftMouseUp:
        {
            XRGMouseOperation finished = xrgMouseOperation;
            xrgMouseOperation = XRGMouseOperationNone;
            xrgResizeEdges = XRGResizeEdgeNone;
            xrgSeparatorIndex = -1;
            self.draggingWindow = NO;

            if (finished == XRGMouseOperationResize || finished == XRGMouseOperationSeparator) {
                [self saveFrameUsingName:@"xrg_window"];
                [self updateCursorForPoint:locationInWindow];
                return;
            }
            break;
        }

        default:
            break;
    }
    
    [super sendEvent:theEvent];
}

// sticky window code
- (NSPoint)snap:(NSPoint)p {
    if (![self.appSettings stickyWindow]) return p;

    NSRect newRect = NSMakeRect(p.x, p.y, self.contentView.bounds.size.width, self.contentView.bounds.size.height);
    NSPoint rectCenter = NSMakePoint(NSMidX(newRect), NSMidY(newRect));
    
    NSScreen *screen = [self screen];
    for (NSScreen *s in [NSScreen screens]) {
        // Figure out which screen the new center would be on.
        if (NSPointInRect(rectCenter, [s frame])) {
            screen = s;
        }
    }
    if (!screen) return p;
    
    CGFloat snapThreshold = 20;
    
    NSRect screenFrame = screen.frame;
    
    BOOL snappedToTopOrBottom = NO;
    BOOL snappedToLeftOrRight = NO;
    
    // top
    if (screenFrame.origin.y + screenFrame.size.height - newRect.origin.y - newRect.size.height <= snapThreshold) {
        newRect.origin.y = screenFrame.origin.y + (screenFrame.size.height - newRect.size.height);
        snappedToTopOrBottom = YES;
    }
    
    // left
    if (newRect.origin.x - screenFrame.origin.x <= snapThreshold) {
        newRect.origin.x = screenFrame.origin.x;
        snappedToLeftOrRight = YES;
    }
    
    // bottom
    if (newRect.origin.y - screenFrame.origin.y <= snapThreshold) {
        newRect.origin.y = screenFrame.origin.y;
        snappedToTopOrBottom = YES;
    }
    
    // right
    if (screenFrame.origin.x + screenFrame.size.width - newRect.origin.x - newRect.size.width <= snapThreshold) {
        newRect.origin.x = screenFrame.origin.x + (screenFrame.size.width - newRect.size.width);
        snappedToLeftOrRight = YES;
    }

    // Middle top/bottom
    if (snappedToTopOrBottom) {
        if (fabs(NSMidX(newRect) - NSMidX(screenFrame)) <= snapThreshold) {
            newRect.origin.x = NSMidX(screenFrame) - 0.5 * newRect.size.width;
        }
    }
    
    if (snappedToLeftOrRight) {
        if (fabs(NSMidY(newRect) - NSMidY(screenFrame)) <= snapThreshold) {
            newRect.origin.y = NSMidY(screenFrame) - 0.5 * newRect.size.height;
        }
    }
    
    return newRect.origin;
}

///// End of Event Handlers /////

@end
