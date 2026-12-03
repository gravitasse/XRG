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
//  XRGGenericView.m
//

#import "XRGGenericView.h"
#import "XRGCommon.h"
#import "XRGNonInteractableTextField.h"
#import "XRGBackgroundView.h"
#import "XRGGraphWindow.h"

@implementation XRGGenericView

- (instancetype)initWithFrame:(NSRect)frame {
    self = [super initWithFrame:frame];
    if (self) {
        // Initialization code here.
    }
    return self;
}

- (void)awakeFromNib {
    [super awakeFromNib];
    
    NSRect textRect = NSInsetRect(self.bounds, 3, 0);
    
    self.leftLabel = [[XRGNonInteractableTextField alloc] initWithFrame:textRect];
    self.leftLabel.alignment = NSTextAlignmentLeft;
    self.leftLabel.selectable = NO;
    self.leftLabel.editable = NO;
    self.leftLabel.bordered = NO;
    self.leftLabel.drawsBackground = NO;
    self.leftLabel.enabled = NO;
    [self addSubview:self.leftLabel];
    
    self.centerLabel = [[XRGNonInteractableTextField alloc] initWithFrame:textRect];
    self.centerLabel.alignment = NSTextAlignmentCenter;
    self.centerLabel.selectable = NO;
    self.centerLabel.editable = NO;
    self.centerLabel.bordered = NO;
    self.centerLabel.drawsBackground = NO;
    self.centerLabel.enabled = NO;
    [self addSubview:self.centerLabel];

    self.rightLabel = [[XRGNonInteractableTextField alloc] initWithFrame:textRect];
    self.rightLabel.alignment = NSTextAlignmentRight;
    self.rightLabel.selectable = NO;
    self.rightLabel.editable = NO;
    self.rightLabel.bordered = NO;
    self.rightLabel.drawsBackground = NO;
    self.rightLabel.enabled = NO;
    [self addSubview:self.rightLabel];
}

- (void)setLabelRects:(NSRect)newRect {
    self.leftLabel.frame = newRect;
    self.centerLabel.frame = newRect;
    self.rightLabel.frame = newRect;
}

- (void)drawGraphWithData:(CGFloat *)samples size:(NSInteger)nSamples currentIndex:(NSInteger)cIndex maxValue:(CGFloat)max inRect:(NSRect)rect flipped:(BOOL)flipped color:(NSColor *)color {
    // call drawRangedGraphWithData to avoid a lot of code duplication.
    [self drawRangedGraphWithData:samples size:nSamples currentIndex:cIndex upperBound:max lowerBound:0 inRect:rect flipped:flipped filled:YES color:color];
}

- (void)drawGraphWithDataFromDataSet:(XRGDataSet *)dataSet maxValue:(CGFloat)max inRect:(NSRect)rect flipped:(BOOL)flipped filled:(BOOL)filled color:(NSColor *)color {
    size_t numVals = [dataSet numValues];
    CGFloat *values = alloca(numVals * sizeof(CGFloat));
    [dataSet valuesInOrder:values];

    // call drawRangedGraphWithData to avoid a lot of code duplication.
    [self drawRangedGraphWithData:values size:numVals currentIndex:numVals - 1 upperBound:max lowerBound:0 inRect:rect flipped:flipped filled:filled color:color];
}


// Adapted from original drawGraphWithData, but added UpperBound and LowerBound in place of Max, and Filled
- (void)drawRangedGraphWithData:(CGFloat *)samples size:(NSInteger)nSamples currentIndex:(NSInteger)cIndex upperBound:(CGFloat)max lowerBound:(CGFloat)min inRect:(NSRect)rect flipped:(BOOL)flipped filled:(BOOL)filled color:(NSColor *)color {
	if (nSamples == 0) return;
	
    NSInteger filledOffset = 0;
    NSInteger currentPointIndex;

    NSPoint origin = rect.origin;
    if (flipped) origin.y += rect.size.height;

    NSPoint *points;
    if (filled) {
        // Allocate points on to the stack, so we don't have to free (also much cheaper than malloc)
        points = (NSPoint *)alloca((nSamples+2)*sizeof(NSPoint));

        points[0] = origin;
        points[nSamples+1] = NSMakePoint(origin.x + rect.size.width, origin.y);
    }
    else {
        // Allocate points on to the stack, so we don't have to free (also much cheaper than malloc)
        points = (NSPoint *)alloca(nSamples * sizeof(NSPoint));
        filledOffset = 1;
    }

    NSInteger i, j;
    CGFloat height;
    CGFloat height_scaled;
    CGFloat dx = rect.size.width / nSamples;
    CGFloat x;
	
	if (fabs(max - min) < 0.001) {
		// Set the difference of max and min to 1 to avoid a divide by 0.
		max += 0.5;
		min -= 0.5;
	}

    CGFloat scale = rect.size.height / (max - min);
    if (flipped) scale *= -1.0f;

    for (i = currentPointIndex = 1 - filledOffset, x= origin.x; i <= nSamples - filledOffset; ++i, x+=dx) {
        j = (i + cIndex + filledOffset) % nSamples;
        
        if (samples[j] != NOVALUE) {
            height = samples[j] - min;
            height_scaled = (height >=  0.0f ? height * scale : 0.0f);

            if (height_scaled + origin.y < rect.origin.y) {
                points[currentPointIndex++] = NSMakePoint(x, rect.origin.y);
            }
            else if (height_scaled + origin.y > rect.origin.y + rect.size.height) {
                points[currentPointIndex++] = NSMakePoint(x, rect.origin.y + rect.size.height);
            }
            else {
                points[currentPointIndex++] = NSMakePoint(x, height_scaled + origin.y);
            }
        }
    }
    // Nothing to draw if every sample was empty (and, for a line graph, writing to
    // points[currentPointIndex - 1] would be out of bounds).
    if (currentPointIndex <= 1 - filledOffset) return;

    // close any gap at the edge of the graph resulting from floating point rounding of dx
    points[currentPointIndex - 1].x = origin.x + rect.size.width;
    
    if (filled) points[currentPointIndex] = NSMakePoint(origin.x + rect.size.width, origin.y);

    NSInteger pointCount = currentPointIndex + (1 - filledOffset);

    if ([appSettings modernGraphs]) {
        // The data points without the two baseline corners that close a filled area.
        NSPoint *edgePoints = filled ? points + 1 : points;
        NSInteger edgeCount = filled ? currentPointIndex - 1 : pointCount;
        [self drawModernGraphWithPoints:points count:pointCount edgePoints:edgePoints edgeCount:edgeCount inRect:rect flipped:flipped filled:filled color:color];
        return;
    }

    [color set];
    NSBezierPath *bp = [NSBezierPath bezierPath];
    [bp appendBezierPathWithPoints:points count:pointCount];
    if (filled) {
        [bp setLineWidth:0.0f];
        [bp setFlatness: 0.6f];
        [bp closePath];
        [bp fill];
    }
    else {
        [bp setLineWidth:1.2f];
        [bp setFlatness: 10.0f];
        [bp setLineCapStyle:NSRoundLineCapStyle];
        [bp setLineJoinStyle:NSRoundLineJoinStyle];
        [bp stroke];
	}
}

#pragma mark - Modern rendering

// Lightens (positive amount) or darkens (negative amount) a color, keeping its alpha.
+ (NSColor *)color:(NSColor *)color shiftedBy:(CGFloat)amount {
    NSColor *rgb = [color colorUsingColorSpace:[NSColorSpace sRGBColorSpace]];
    if (rgb == nil) return color;

    NSColor *target = amount >= 0 ? [NSColor whiteColor] : [NSColor blackColor];
    NSColor *shifted = [[rgb blendedColorWithFraction:fabs(amount) ofColor:target] colorUsingColorSpace:[NSColorSpace sRGBColorSpace]];
    return [(shifted ?: rgb) colorWithAlphaComponent:rgb.alphaComponent];
}

- (void)drawModernGraphWithPoints:(NSPoint *)points count:(NSInteger)count edgePoints:(NSPoint *)edgePoints edgeCount:(NSInteger)edgeCount inRect:(NSRect)rect flipped:(BOOL)flipped filled:(BOOL)filled color:(NSColor *)color {
    if (color.alphaComponent <= 0.001) return;

    NSColor *edgeColor = [XRGGenericView color:color shiftedBy:0.35];

    if (filled && count > 2) {
        // Area: a gradient that is brightest at the peak and darker toward the baseline.  The gradient
        // spans the whole graph rect (not the path), so a color always means the same height.
        NSBezierPath *area = [NSBezierPath bezierPath];
        [area appendBezierPathWithPoints:points count:count];
        [area closePath];

        NSGradient *gradient = [[NSGradient alloc] initWithStartingColor:[XRGGenericView color:color shiftedBy:-0.55]
                                                             endingColor:[XRGGenericView color:color shiftedBy:0.12]];
        [NSGraphicsContext saveGraphicsState];
        [area addClip];
        [gradient drawInRect:rect angle:flipped ? -90 : 90];
        [NSGraphicsContext restoreGraphicsState];
    }

    if (edgeCount < 2) return;

    // Edge: a crisp, bright line along the data with a soft glow in the same hue.
    NSBezierPath *edge = [NSBezierPath bezierPath];
    [edge appendBezierPathWithPoints:edgePoints count:edgeCount];
    edge.lineWidth = filled ? 1.25 : 1.5;
    edge.lineCapStyle = NSLineCapStyleRound;
    edge.lineJoinStyle = NSLineJoinStyleRound;

    NSShadow *glow = [[NSShadow alloc] init];
    glow.shadowBlurRadius = 4.0;
    glow.shadowOffset = NSZeroSize;
    glow.shadowColor = [color colorWithAlphaComponent:MIN(1.0, color.alphaComponent * 0.9)];

    [NSGraphicsContext saveGraphicsState];
    NSRectClip(rect);
    [glow set];
    [edgeColor set];
    [edge stroke];
    [NSGraphicsContext restoreGraphicsState];
}

- (void)fillBarRect:(NSRect)rect color:(NSColor *)color horizontal:(BOOL)horizontal {
    if (rect.size.width <= 0 || rect.size.height <= 0) return;

    if (![appSettings modernGraphs]) {
        [color set];
        NSRectFill(rect);
        return;
    }

    CGFloat radius = MIN(2.0, MIN(rect.size.width, rect.size.height) / 2.0);
    NSBezierPath *bar = [NSBezierPath bezierPathWithRoundedRect:rect xRadius:radius yRadius:radius];
    NSGradient *gradient = [[NSGradient alloc] initWithStartingColor:[XRGGenericView color:color shiftedBy:-0.35]
                                                         endingColor:[XRGGenericView color:color shiftedBy:0.15]];
    [gradient drawInBezierPath:bar angle:horizontal ? 0 : 90];
}

- (void)drawRangedGraphWithDataFromDataSet:(XRGDataSet *)dataSet upperBound:(CGFloat)max lowerBound:(CGFloat)min inRect:(NSRect)rect flipped:(BOOL)flipped filled:(BOOL)filled color:(NSColor *)color {
    size_t numVals = [dataSet numValues];
    CGFloat *values = alloca(numVals * sizeof(CGFloat));
    [dataSet valuesInOrder:values];
	
    // call drawRangedGraphWithData to avoid a lot of code duplication.
	[self drawRangedGraphWithData:values size:numVals currentIndex:numVals - 1 upperBound:max lowerBound:min inRect:rect flipped:flipped filled:filled color:color];
}

- (void)drawMiniGraphWithValues:(NSArray<NSNumber *> *)values upperBound:(double)max lowerBound:(double)min leftLabel:(NSString *)leftLabel printValueBytes:(UInt64)printValue printValueIsRate:(BOOL)isRate {
    NSString *rightLabel = nil;
    
    rightLabel = [NSString stringWithFormat:@"%@%@", [XRGCommon formattedStringForBytes:printValue], isRate ? @"/s" : @""];

    [self drawMiniGraphWithValues:values upperBound:max lowerBound:min leftLabel:leftLabel rightLabel:rightLabel];
}

- (void)drawMiniGraphWithValues:(NSArray<NSNumber *> *)values upperBound:(double)max lowerBound:(double)min leftLabel:(NSString *)leftLabel rightLabel:(NSString *)rightLabel {
    NSGraphicsContext *gc = [NSGraphicsContext currentContext];
    
    NSRect bounds = self.bounds;
    NSRect barRect = bounds;
    barRect.size.height /= values.count;
    barRect.origin.y = barRect.origin.y + bounds.size.height - barRect.size.height;
    CGFloat spacing = barRect.size.height > 2 ? 1 : 0;

    [gc setShouldAntialias:[appSettings antiAliasing]];

    NSColor *barColor = [appSettings graphFG1Color];
    double range = (max - min) == 0 ? 1 : (max - min);
    for (NSInteger i = 0; i < values.count; i++) {
        if ((i == 1) && (values.count == 2)) {
            barColor = [appSettings graphFG2Color];
        }
        
        double value = [values[i] doubleValue];
        CGFloat width = MIN(barRect.size.width, MAX(1, ((value - min) / range) * barRect.size.width));
        [self fillBarRect:NSMakeRect(barRect.origin.x, barRect.origin.y, width, (i == 0) ? barRect.size.height : floor(barRect.size.height - spacing)) color:barColor horizontal:YES];
        barRect.origin.y -= barRect.size.height;
    }

    // draw the text
    [self drawLeftText:leftLabel centerText:nil rightText:rightLabel inRect:[self paddedTextRect]];
}

- (void)fillRect:(NSRect)rect withColor:(NSColor *)color {
    NSPoint *pointsA;
    NSPoint *pointsB;

    // Allocate points on to the stack, so we don't have to free (also much cheaper than malloc)
    pointsA = (NSPoint *)alloca(2 * sizeof(NSPoint));
    pointsB = (NSPoint *)alloca(2 * sizeof(NSPoint));

    pointsA[0] = rect.origin;
    pointsA[1] = NSMakePoint(rect.origin.x, rect.origin.y + rect.size.height);
    pointsB[0] = NSMakePoint(rect.origin.x + rect.size.width, rect.origin.y + rect.size.height);
    pointsB[1] = NSMakePoint(rect.origin.x + rect.size.width, rect.origin.y);

    [color set];
    NSBezierPath *bp = [NSBezierPath bezierPath];
    [bp setLineWidth:0.0f];
    [bp appendBezierPathWithPoints:pointsA count:2];
    [[NSColor blackColor] set];
    [bp appendBezierPathWithPoints:pointsB count:2];
    [bp fill];
}

- (void)drawLeftText:(NSString *)leftText centerText:(NSString *)centerText rightText:(NSString *)rightText inRect:(NSRect)rect {
    NSGraphicsContext *gc = [NSGraphicsContext currentContext];
    CGFloat textRectHeight = [appSettings textRectHeight];
    
    [gc setShouldAntialias:YES];

    NSArray<NSString *> *leftLines = [leftText componentsSeparatedByCharactersInSet:[NSCharacterSet newlineCharacterSet]];
    NSArray<NSString *> *centerLines = [centerText componentsSeparatedByCharactersInSet:[NSCharacterSet newlineCharacterSet]];
    NSArray<NSString *> *rightLines = [rightText componentsSeparatedByCharactersInSet:[NSCharacterSet newlineCharacterSet]];
    
    if ([self shouldDrawMiniGraph]) {
        // Draw one line centered vertically.
        NSString *left = [leftLines firstObject];
        NSString *center = [centerLines firstObject];
        NSString *right = [rightLines firstObject];
        
        CGRect adjustedRect = rect;
        adjustedRect.origin.y -= 0.5 * (rect.size.height - textRectHeight);
        
        [self setLabelRects:adjustedRect];
        self.leftLabel.attributedStringValue = left ? [[NSAttributedString alloc] initWithString:left attributes:[appSettings alignLeftAttributes]] : nil;
        self.centerLabel.attributedStringValue = center ? [[NSAttributedString alloc] initWithString:center attributes:[appSettings alignCenterAttributes]] : nil;
        self.rightLabel.attributedStringValue = right ? [[NSAttributedString alloc] initWithString:right attributes:[appSettings alignRightAttributes]] : nil;
    }
    else {
        // Draw as many lines as we can, aligned to the top.
        NSInteger maxDisplayLines = floor(rect.size.height / textRectHeight);
        
        [self setLabelRects:rect];

        if (leftLines.count > 0) {
            NSArray<NSString *> *showLines = [leftLines subarrayWithRange:NSMakeRange(0, MIN(leftLines.count, maxDisplayLines))];
            NSString *joined = [showLines componentsJoinedByString:@"\n"];
            self.leftLabel.attributedStringValue = [[NSAttributedString alloc] initWithString:joined attributes:[appSettings alignLeftAttributes]];
        }
        else {
            self.leftLabel.stringValue = @"";
        }
        
        if (centerLines.count > 0) {
            NSArray<NSString *> *showLines = [centerLines subarrayWithRange:NSMakeRange(0, MIN(centerLines.count, maxDisplayLines))];
            NSString *joined = [showLines componentsJoinedByString:@"\n"];
            self.centerLabel.attributedStringValue = [[NSAttributedString alloc] initWithString:joined attributes:[appSettings alignCenterAttributes]];
        }
        else {
            self.centerLabel.stringValue = @"";
        }

        if (rightLines.count > 0) {
            NSArray<NSString *> *showLines = [rightLines subarrayWithRange:NSMakeRange(0, MIN(rightLines.count, maxDisplayLines))];
            NSString *joined = [showLines componentsJoinedByString:@"\n"];
            self.rightLabel.attributedStringValue = [[NSAttributedString alloc] initWithString:joined attributes:[appSettings alignRightAttributes]];
        } else {
            self.rightLabel.stringValue = @"";
        }
    }
    
    [gc setShouldAntialias:[appSettings antiAliasing]];
}

#pragma mark - Context menus

- (NSMenu *)finishContextMenu:(NSMenu *)menu {
    [XRGBackgroundView setTarget:self forUntargetedItemsInMenu:menu];

    XRGBackgroundView *background = [(XRGGraphWindow *)self.window backgroundView];
    if ([background isKindOfClass:[XRGBackgroundView class]]) {
        [menu addItem:[NSMenuItem separatorItem]];
        [background addCommonItemsToMenu:menu];
    }
    return menu;
}

// Modules without a menu of their own (e.g. GPU) still get the app-wide items.
- (NSMenu *)menuForEvent:(NSEvent *)event {
    return [self finishContextMenu:[[NSMenu alloc] initWithTitle:@"XRG"]];
}

- (BOOL)shouldDrawMiniGraph {
    return self.bounds.size.height < XRG_MINI_HEIGHT * 2;
}

- (NSRect)paddedTextRect {
    return NSInsetRect(self.bounds, 3, 0);
}

// The following methods are to be implemented in subclasses.
- (void)setGraphSize:(NSSize)newSize {
#ifdef XRG_DEBUG
	NSLog(@"Subclass should override setGraphSize.");
#endif
}

- (void)updateMinSize {
#ifdef XRG_DEBUG
	NSLog(@"Subclass should override updateMinSize.");
#endif
}

- (void)graphUpdate:(NSTimer *)aTimer {
#ifdef XRG_DEBUG
	NSLog(@"Subclass should override graphUpdate.");
#endif
}

- (void)fastUpdate:(NSTimer *)aTimer {
#ifdef XRG_DEBUG
	NSLog(@"Subclass should override fastUpdate.");
#endif
}

- (void)min5Update:(NSTimer *)aTimer {
#ifdef XRG_DEBUG
	NSLog(@"Subclass should override min5Update.");
#endif
}

- (void)min30Update:(NSTimer *)aTimer {
#ifdef XRG_DEBUG
	NSLog(@"Subclass should override min30Update.");
#endif
}

@end
