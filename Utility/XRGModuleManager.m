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
//  XRGModuleManager.m
//

#import "XRGModuleManager.h"
#import "XRGGraphWindow.h"

@implementation XRGModuleManager

- (XRGModuleManager *)init {
	self = [super init];
	if (self) {
		allModules = [NSMutableArray arrayWithCapacity:10];
		displayModules = [NSMutableArray arrayWithCapacity:10];
		alwaysUpdateModules = [NSMutableArray arrayWithCapacity:5];
		self.moduleSeparatorWidth = 2;
		self.graphOrientationVertical = YES;
		myWindow = nil;
	}
    return self;
}

- (XRGModuleManager *)initWithWindow:(XRGGraphWindow *)gw {
    self = [self init];
	if (self) {
		if (gw != nil) {
			myWindow = gw;
		}
		else {
			myWindow = nil;
		}
	}
    return self;
}

- (void)addModule:(XRGModule *)m {
    // if it exists already, then update it based on name
    int i;
    for (i = 0; i < [allModules count]; i++) {
        if ([[allModules[i] name] isEqualToString:[m name]]) { // we found the module, update it
            [self updateModule:m];
            return;
        }
    }
    
    // we didn't find it, add it instead
    [allModules addObject:m];
    if ([m isDisplayed]) {
        // find the location that the new module should be added at.
        for (i = 0; i < [displayModules count]; i++) {
            if ([displayModules[i] displayOrder] > [m displayOrder]) {
                // this is the spot where we want to insert
                break;
            }
        }
        [displayModules insertObject:m atIndex:i];
        [myWindow checkWindowSize];	
        [myWindow setMinSize:[self getMinSize]];
    }
    if ([m alwaysDoesGraphUpdate]) {
        [alwaysUpdateModules addObject:m];
    }
}

// updates a module based on it's name
- (void)updateModule:(XRGModule *)m {
    int i;
        
    for (i = 0; i < [allModules count]; i++) {
        if ([[allModules[i] name] isEqualToString:[m name]]) { // we found the module, update it
			[allModules removeObjectAtIndex:i];
            [allModules addObject:m];
            break;
        }
    }
    
    for (i = 0; i < [displayModules count]; i++) {
        if ([[displayModules[i] name] isEqualToString:[m name]]) { // we found the module, update it
			[displayModules removeObjectAtIndex:i];
            break;
        }
    }
    
    if ([m isDisplayed]) {
        // find the location that the new module should be added at.
        for (i = 0; i < [displayModules count]; i++) {
            if ([displayModules[i] displayOrder] > [m displayOrder]) {
                // this is the spot where we want to insert
                break;
            }
        }
        [displayModules insertObject:m atIndex:i];
        [myWindow checkWindowSize];
    }
    
    for (i = 0; i < [alwaysUpdateModules count]; i++) {
        if ([[alwaysUpdateModules[i] name] isEqualToString:[m name]]) {  // we found the module, update it
            [alwaysUpdateModules removeObjectAtIndex:i];
            break;
        }
    }
    if ([m alwaysDoesGraphUpdate]) {
        [alwaysUpdateModules addObject:m];
    }
    [myWindow setMinSize:[self getMinSize]];
}

- (void)updateModuleWithName:(NSString *)name toReference:(id)graphView {
    XRGModule *m = [self getModuleByName:name];
    [m setReference:graphView];
    
    return;
}

- (void)setModule:(NSString *)name isDisplayed:(bool)yesNo {
    XRGModule *foundModule = nil;
    int i;
     
    // find the module
    for (i = 0; i < [allModules count]; i++) {
        if ([[allModules[i] name] isEqualToString:name]) { // we found the module, update it
            foundModule = allModules[i];
            break;
        }
    }
    
    if (foundModule != nil) {
        // set the displayed value
        [foundModule setIsDisplayed:yesNo];
        
        // remove the module from the displayed modules
        [displayModules removeObject:foundModule];
        
        // re-add it to the displayed modules if we want to display it
        if (yesNo == YES) {
            // find the location that the new module should be added at.
            for (i = 0; i < [displayModules count]; i++) {
                if ([displayModules[i] displayOrder] > [foundModule displayOrder]) {
                    // this is the spot where we want to insert
                    break;
                }
            }
            [displayModules insertObject:foundModule atIndex:i];
            [myWindow checkWindowSize];
            
            // reload data in module if needed
            if ([foundModule doesMin30Update]) [[foundModule reference] min30Update:nil];
            if ([foundModule doesMin5Update])  [[foundModule reference] min5Update:nil];
            if ([foundModule doesGraphUpdate]) [[foundModule reference] graphUpdate:nil];
            if ([foundModule doesFastUpdate])  [[foundModule reference] fastUpdate:nil];
        }
    }
    [myWindow setMinSize:[self getMinSize]];
}


- (XRGModule *)getModuleByName:(NSString *)name {
    int i;
    for (i = 0; i < [allModules count]; i++) {
        if ([[allModules[i] name] isEqualToString:name]) { 
            return allModules[i];
        }
    }
    
    return nil;
}

- (XRGModule *)getModuleByReference:(id)reference {
    int i;
    for (i = 0; i < [allModules count]; i++) {
        if ([allModules[i] reference] == reference) {
            return allModules[i];
        }
    }
    
    return nil;
}

- (NSSize)getMinSize {
    int i;

  //  NSLog(@"getting min size");
    
    NSSize minSize = NSMakeSize(0, 0);
        
    if (self.graphOrientationVertical) {
        for (i = 0; i < [displayModules count]; i++) {
            if (minSize.width < [(XRGModule *)displayModules[i] minWidth]) {
                minSize.width = [(XRGModule *)displayModules[i] minWidth];
            }
            if (minSize.height < [(XRGModule *)displayModules[i] minHeight]) {
                minSize.height = [(XRGModule *)displayModules[i] minHeight];
            }
        }
        if ([myWindow minimized]) {
            minSize.height = [[myWindow appSettings] textRectHeight];
        }
        else {
            minSize.height = [[myWindow appSettings] textRectHeight] + ((int)minSize.height * [displayModules count]) + (self.moduleSeparatorWidth * [displayModules count]);
        }
    }
    else {
        for (i = 0; i < [displayModules count]; i++) {
            if (minSize.height < [(XRGModule *)displayModules[i] minHeight]) {
                minSize.height = [(XRGModule *)displayModules[i] minHeight];
            }
            if (minSize.width < [(XRGModule *)displayModules[i] minWidth]) {
                minSize.width = [(XRGModule *)displayModules[i] minWidth];
            }
        }
        if ([myWindow minimized]) {
            minSize.width = [[myWindow appSettings] textRectHeight];
        }
        else {
            minSize.width = [[myWindow appSettings] textRectHeight] + ((int)minSize.width * [displayModules count]) + (self.moduleSeparatorWidth * [displayModules count]);
        }
    }
    
    minSize.width  += [myWindow borderWidth] * 2;
    minSize.height += [myWindow borderWidth] * 2;
    
    return minSize;
}

- (void)redisplayModules {
    if (myWindow == nil) {
        NSLog(@"XRGModuleManager.redisplayModules():  Couldn't redisplay modules because I don't have a window object.");
        return;
    }
    
    [[myWindow contentView] setNeedsDisplay:YES];
}

- (NSArray *)moduleList {
	return allModules;
}

- (NSArray *)displayList {
	return displayModules;
}

- (int)numModulesDisplayed {
    int i, count = 0;
    for (i = 0; i < [displayModules count]; i++) {
        if (![displayModules[i] isEmptyModule]) {
            count++;
        }
    }
    
    return count;
}

- (void)windowChangedToSize:(NSSize)newSize {
    if ([myWindow minimized]) return;
	
    NSInteger i;
    NSInteger n = [displayModules count];
    CGFloat border = [myWindow borderWidth];
    CGFloat title = [[myWindow appSettings] textRectHeight];
    CGFloat separators = self.moduleSeparatorWidth * n;

    // The length shared by the modules along the stacking axis, and the fixed cross-axis size.
    CGFloat available, crossSize;
    if (self.graphOrientationVertical) {
        available = newSize.height - 2 * border - title - separators;
        crossSize = newSize.width - 2 * border;
    }
    else {
        available = newSize.width - 2 * border - title - separators;
        crossSize = newSize.height - 2 * border;
    }
    NSArray<NSNumber *> *axisSizes = [self axisSizesForAvailableLength:MAX(0, available)];

    NSSize zeroSize = NSMakeSize(0,0);
    // Undisplay all the modules
    for (i = 0; i < [allModules count]; i++) {
		XRGModule *m = allModules[i];
        if ([m reference] != nil && [m isDisplayed] == NO) {
            [m setCurrentSize:zeroSize];
            [[m reference] setGraphSize:zeroSize];
            [[m reference] setFrameSize:zeroSize];
        }
    }

    // Size each displayed module, then position them.  Vertical: the first module is at the top,
    // just under the title.  Horizontal: the first module is at the left, just after the title.
    for (i = 0; i < n; i++) {
		XRGModule *m = displayModules[i];
        if ([m reference] == nil) continue;
        CGFloat axis = axisSizes[i].doubleValue;
        NSSize size = self.graphOrientationVertical ? NSMakeSize(crossSize, axis) : NSMakeSize(axis, crossSize);
        [m setCurrentSize:size];
        [[m reference] setGraphSize:size];
        [[m reference] setFrameSize:size];
    }

    NSPoint newOriginPoint = NSMakePoint(border, border);
    if (self.graphOrientationVertical) {
        for (i = n - 1; i >= 0; i--) {
            if ([displayModules[i] reference] != nil) {
                [[displayModules[i] reference] setFrameOrigin: newOriginPoint];
                newOriginPoint.y += [displayModules[i] currentSize].height + self.moduleSeparatorWidth;
            }
        }
    }
    else {
        newOriginPoint.x += title + self.moduleSeparatorWidth;
        for (i = 0; i < n; i++) {
            if ([displayModules[i] reference] != nil) {
                [[displayModules[i] reference] setFrameOrigin:newOriginPoint];
                newOriginPoint.x += [displayModules[i] currentSize].width + self.moduleSeparatorWidth;
            }
        }
    }

    [[myWindow contentView] setNeedsDisplay:YES];
}

- (void)graphFontChanged {
    // go through the displayed modules and reset the min size.
    NSInteger i, n = [displayModules count];
    
    for (i = 0; i < n; i++) {
        if ([displayModules[i] reference]) [[displayModules[i] reference] updateMinSize];
    }
    
    if (myWindow != nil) {
        NSSize newMin = [self getMinSize];
		NSRect newFrame = [myWindow frame];
        if ([myWindow frame].size.width < newMin.width) 
            newFrame.size.width = newMin.width;
        if ([myWindow frame].size.height < newMin.height) 
			newFrame.size.height = newMin.height;
		[myWindow setFrame:newFrame display:YES animate:YES];
        [myWindow setMinSize:[self getMinSize]];
    }
}

- (void)min30Update {
//    NSLog(@"min30");
    
    NSInteger i;
    NSInteger N = [displayModules count];
    id module;
    for (i = 0; i < N; i++) {
        module = displayModules[i];
        if ([module doesMin30Update] && [module reference] != nil) {
            [[module reference] min30Update:nil];
        }
    }
}

- (void)min5Update {
//    NSLog(@"min5");
    
    NSInteger i;
    NSInteger N = [displayModules count];
    id module;
    for (i = 0; i < N; i++) {
        module = displayModules[i];
        if ([module doesMin5Update] && [module reference] != nil) {
            [[module reference] min5Update:nil];
        }
    }
}

- (void)graphUpdate {
//    NSLog(@"graph");

    NSInteger i;
    NSInteger N = [displayModules count];
    id obj;
    for (i = 0; i < N; i++) {
        obj = displayModules[i];
        if ([obj doesGraphUpdate] && [obj reference] != nil) {
            [[obj reference] graphUpdate:nil];
        }
    }
    
    for (i = 0; i < [alwaysUpdateModules count]; i++) {
        obj = alwaysUpdateModules[i];
        if (![obj isDisplayed] && [obj reference] != nil) {
            [[obj reference] graphUpdate:nil];
        }
    }

    if (self.forceHardwareModulesUpdate) {
        static NSSet<NSString *> *hardwareNames = nil;
        static dispatch_once_t onceToken;
        dispatch_once(&onceToken, ^{
            hardwareNames = [NSSet setWithObjects:@"CPU", @"GPU", @"Memory", @"Battery", @"Temperature", @"Network", @"Disk", nil];
        });
        for (XRGModule *module in allModules) {
            if (!module.isDisplayed && !module.alwaysDoesGraphUpdate && module.doesGraphUpdate && module.reference != nil && module.name != nil && [hardwareNames containsObject:module.name]) {
                [module.reference graphUpdate:nil];
            }
        }
    }
}

- (void)fastUpdate {
    //NSLog(@"fast");
    
    NSInteger i;
    NSInteger N = [displayModules count];
    id obj;
    for (i = 0; i < N; i++) {
        obj = displayModules[i];
        if ([obj doesFastUpdate] && [obj reference] != nil) {
            [[obj reference] fastUpdate:nil];
        }
    }

    if (self.forceHardwareModulesUpdate) {
        XRGModule *cpuModule = [self getModuleByName:@"CPU"];
        if (cpuModule && !cpuModule.isDisplayed && cpuModule.doesFastUpdate && cpuModule.reference != nil) {
            [cpuModule.reference fastUpdate:nil];
        }
    }
}

#pragma mark - Layout

static NSString * const XRGModuleLayoutWeightsKey = @"moduleLayoutWeights";

// Each displayed module gets a share of the stacking axis proportional to its weight (1 by default).
// Weights change when a separator is dragged and are saved, so a custom layout survives window
// resizes, orientation changes and relaunches.
- (CGFloat)layoutWeightForModule:(XRGModule *)module {
    NSDictionary *weights = [[NSUserDefaults standardUserDefaults] dictionaryForKey:XRGModuleLayoutWeightsKey];
    id w = module.name ? weights[module.name] : nil;
    double value = [w respondsToSelector:@selector(doubleValue)] ? [w doubleValue] : 1.0;
    return (isfinite(value) && value > 0.01) ? value : 1.0;
}

- (CGFloat)minimumAxisSizeForModule:(XRGModule *)module {
    return ceil(self.graphOrientationVertical ? module.minHeight : module.minWidth);
}

// Splits `available` points among the displayed modules by weight, never giving a module less than
// its minimum (unless even the minimums don't fit, in which case the split is simply proportional).
- (NSArray<NSNumber *> *)axisSizesForAvailableLength:(CGFloat)available {
    NSInteger n = displayModules.count;
    if (n == 0) return @[];

    CGFloat weights[n], mins[n], sizes[n];
    BOOL fixed[n];
    CGFloat minTotal = 0;
    for (NSInteger i = 0; i < n; i++) {
        weights[i] = [self layoutWeightForModule:displayModules[i]];
        mins[i] = [self minimumAxisSizeForModule:displayModules[i]];
        fixed[i] = NO;
        minTotal += mins[i];
    }
    BOOL enforceMinimums = available >= minTotal;

    // Proportional split; each pass pins modules that fell below their minimum and redistributes the rest.
    for (NSInteger pass = 0; pass <= n; pass++) {
        CGFloat freeLength = available, freeWeight = 0;
        for (NSInteger i = 0; i < n; i++) {
            if (fixed[i]) freeLength -= mins[i]; else freeWeight += weights[i];
        }
        BOOL pinnedAny = NO;
        for (NSInteger i = 0; i < n; i++) {
            if (fixed[i]) { sizes[i] = mins[i]; continue; }
            sizes[i] = freeWeight > 0 ? freeLength * weights[i] / freeWeight : 0;
            if (enforceMinimums && sizes[i] < mins[i]) { fixed[i] = YES; pinnedAny = YES; }
        }
        if (!pinnedAny) break;
    }

    // Whole points.  Rounding the running total (not each size) keeps whole-point sizes exactly as
    // they are, spreads the rounding evenly and makes the sizes add up to exactly `available`.
    NSMutableArray<NSNumber *> *result = [NSMutableArray arrayWithCapacity:n];
    CGFloat total = 0, previousEdge = 0;
    for (NSInteger i = 0; i < n; i++) {
        total += sizes[i];
        CGFloat edge = (i == n - 1) ? round(available) : round(total);
        [result addObject:@(MAX(0, edge - previousEdge))];
        previousEdge = edge;
    }

    // Rounding can leave a module that sits right at its minimum a point short: take it from the
    // module with the most room to spare.
    if (enforceMinimums) {
        for (NSInteger i = 0; i < n; i++) {
            CGFloat shortBy = mins[i] - result[i].doubleValue;
            if (shortBy <= 0) continue;
            NSInteger donor = -1;
            CGFloat bestSpare = 0;
            for (NSInteger j = 0; j < n; j++) {
                CGFloat spare = result[j].doubleValue - mins[j];
                if (j != i && spare > bestSpare) { bestSpare = spare; donor = j; }
            }
            if (donor < 0) break;
            CGFloat give = MIN(shortBy, bestSpare);
            result[i] = @(result[i].doubleValue + give);
            result[donor] = @(result[donor].doubleValue - give);
        }
    }
    return result;
}

- (NSArray<NSValue *> *)separatorRects {
    NSMutableArray<NSValue *> *rects = [NSMutableArray array];
    NSMutableArray<XRGModule *> *shown = [NSMutableArray array];
    for (XRGModule *m in displayModules) {
        if (m.reference != nil) [shown addObject:m];
    }

    for (NSInteger i = 0; i + 1 < (NSInteger)shown.count; i++) {
        NSRect a = shown[i].reference.frame;
        NSRect b = shown[i + 1].reference.frame;
        CGFloat slop = 3;    // make the thin gap easy to grab
        if (self.graphOrientationVertical) {
            // Module i is above module i + 1.
            CGFloat top = NSMinY(a), bottom = NSMaxY(b);
            [rects addObject:[NSValue valueWithRect:NSMakeRect(NSMinX(a), MIN(top, bottom) - slop, a.size.width, fabs(top - bottom) + 2 * slop)]];
        }
        else {
            // Module i is to the left of module i + 1.
            CGFloat left = NSMaxX(a), right = NSMinX(b);
            [rects addObject:[NSValue valueWithRect:NSMakeRect(MIN(left, right) - slop, NSMinY(a), fabs(right - left) + 2 * slop, a.size.height)]];
        }
    }
    return rects;
}

- (void)moveSeparatorAtIndex:(NSInteger)index byDelta:(CGFloat)delta {
    NSInteger n = displayModules.count;
    if (index < 0 || index + 1 >= n || delta == 0) return;

    NSMutableArray<NSNumber *> *sizes = [NSMutableArray arrayWithCapacity:n];
    for (XRGModule *m in displayModules) {
        [sizes addObject:@(self.graphOrientationVertical ? m.currentSize.height : m.currentSize.width)];
    }

    CGFloat first = sizes[index].doubleValue, second = sizes[index + 1].doubleValue;
    CGFloat firstMin = [self minimumAxisSizeForModule:displayModules[index]];
    CGFloat secondMin = [self minimumAxisSizeForModule:displayModules[index + 1]];
    // Clamp so neither neighbour goes below its minimum.
    delta = MIN(delta, second - secondMin);
    delta = MAX(delta, firstMin - first);
    if (delta == 0) return;

    sizes[index] = @(first + delta);
    sizes[index + 1] = @(second - delta);

    // The current sizes become the new weights.
    NSMutableDictionary *weights = [NSMutableDictionary dictionary];
    for (NSInteger i = 0; i < n; i++) {
        if (displayModules[i].name) weights[displayModules[i].name] = @(MAX(1.0, sizes[i].doubleValue));
    }
    // Keep the weights of hidden modules, so showing one again doesn't reset the others.
    NSDictionary *old = [[NSUserDefaults standardUserDefaults] dictionaryForKey:XRGModuleLayoutWeightsKey];
    for (XRGModule *m in allModules) {
        if (m.name && weights[m.name] == nil && old[m.name] != nil) weights[m.name] = old[m.name];
    }
    [[NSUserDefaults standardUserDefaults] setObject:weights forKey:XRGModuleLayoutWeightsKey];

    [self windowChangedToSize:[myWindow frame].size];
}

- (void)resetModuleSizes {
    [[NSUserDefaults standardUserDefaults] removeObjectForKey:XRGModuleLayoutWeightsKey];
    [self windowChangedToSize:[myWindow frame].size];
}

@end
