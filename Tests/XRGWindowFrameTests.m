// Unit tests for XRGWindowFrame (restoring the graph window's saved frame).
#import <Cocoa/Cocoa.h>
#import "XRGWindowFrame.h"

static int passes = 0, failures = 0;

static void expectRect(NSString *saved, NSRect expected) {
    NSRect got = XRGFrameFromSavedFrameString(saved);
    if (NSEqualRects(got, expected)) passes++;
    else { failures++; fprintf(stderr, "FAIL: frame from \"%s\" = %s, expected %s\n", saved.UTF8String, NSStringFromRect(got).UTF8String, NSStringFromRect(expected).UTF8String); }
}

static void expectMoved(NSRect frame, NSRect area, NSRect expected) {
    NSRect got = XRGFrameMovedInside(frame, area);
    if (NSEqualRects(got, expected)) passes++;
    else { failures++; fprintf(stderr, "FAIL: %s moved inside %s = %s, expected %s\n", NSStringFromRect(frame).UTF8String, NSStringFromRect(area).UTF8String, NSStringFromRect(got).UTF8String, NSStringFromRect(expected).UTF8String); }
}

static void expectPresented(NSRect frame, NSRect area, NSRect expected) {
    NSRect got = XRGFrameForPresenting(frame, area);
    if (NSEqualRects(got, expected)) passes++;
    else { failures++; fprintf(stderr, "FAIL: %s presented in %s = %s, expected %s\n", NSStringFromRect(frame).UTF8String, NSStringFromRect(area).UTF8String, NSStringFromRect(got).UTF8String, NSStringFromRect(expected).UTF8String); }
}

static void expectRestorable(NSRect frame, NSArray<NSValue *> *screens, BOOL expected, const char *what) {
    if (XRGFrameIsRestorable(frame, screens) == expected) passes++;
    else { failures++; fprintf(stderr, "FAIL: %s: restorable should be %d\n", what, expected); }
}

int main(void) {
    @autoreleasepool {
        // Parsing what saveFrameUsingName: writes
        expectRect(@"192 390 100 710 0 0 2560 1415 ", NSMakeRect(192, 390, 100, 710));
        expectRect(@"-1335 219 854 908 -1440 -593 1440 2535 ", NSMakeRect(-1335, 219, 854, 908));
        expectRect(@"8 8 2544 1399 0 0 2560 1415 {\"tilingState\":{\"tilingPosition\":9}}", NSMakeRect(8, 8, 2544, 1399));   // macOS 15 adds tiling data
        expectRect(@"10.5 20.25 300 600", NSMakeRect(10.5, 20.25, 300, 600));
        expectRect(@"  1   2   3   4  ", NSMakeRect(1, 2, 3, 4));
        expectRect(@"", NSZeroRect);
        expectRect(@"1 2 3", NSZeroRect);
        expectRect(@"1 2 abc 4", NSZeroRect);
        expectRect(@"1 2 3x 4", NSZeroRect);
        expectRect(@"1 2 0 4", NSZeroRect);         // no size
        expectRect(@"1 2 30 -4", NSZeroRect);

        // Is it still on a connected screen?  Main 2560x1440 at the origin, a portrait display to its left.
        NSArray *screens = @[[NSValue valueWithRect:NSMakeRect(0, 0, 2560, 1440)], [NSValue valueWithRect:NSMakeRect(-1440, -593, 1440, 2560)]];
        expectRestorable(NSMakeRect(200, 200, 300, 600), screens, YES, "on the main screen");
        expectRestorable(NSMakeRect(-1340, 1333, 300, 600), screens, YES, "on the left screen");
        expectRestorable(NSMakeRect(-717, -585, 708, 2519), screens, YES, "tiled right half of the left screen");
        expectRestorable(NSMakeRect(-200, 300, 300, 600), screens, YES, "straddling both, title on the main screen");
        expectRestorable(NSMakeRect(3000, 200, 300, 600), screens, NO, "on a display that's gone");
        expectRestorable(NSMakeRect(200, 1500, 300, 600), screens, NO, "title above every screen");
        expectRestorable(NSMakeRect(200, -700, 300, 600), screens, NO, "below every screen");
        expectRestorable(NSMakeRect(200, 200, 0, 600), screens, NO, "no width");
        expectRestorable(NSMakeRect(200, 200, 300, 600), @[], NO, "no screens");

        // Bringing a lost window back onto a screen
        NSRect area = NSMakeRect(0, 0, 2560, 1415);
        expectMoved(NSMakeRect(200, 200, 300, 600), area, NSMakeRect(200, 200, 300, 600));          // already inside
        expectMoved(NSMakeRect(-2040, 509, 300, 600), area, NSMakeRect(0, 509, 300, 600));          // off to the left
        expectMoved(NSMakeRect(5000, 300, 300, 600), area, NSMakeRect(2260, 300, 300, 600));        // off to the right
        expectMoved(NSMakeRect(100, 1300, 300, 600), area, NSMakeRect(100, 815, 300, 600));         // top above the screen
        expectMoved(NSMakeRect(100, -900, 300, 600), area, NSMakeRect(100, 0, 300, 600));           // below
        expectMoved(NSMakeRect(-50, -50, 3000, 2000), area, NSMakeRect(0, 0, 2560, 1415));         // bigger than the screen
        expectMoved(NSMakeRect(100, 100, 300, 600), NSMakeRect(-1440, -593, 1440, 2535), NSMakeRect(-300, 100, 300, 600));  // onto a screen left of the main one

        // Showing Preferences or Sensors on the screen the user is working on
        NSRect left = NSMakeRect(-1440, -593, 1440, 2535);
        expectPresented(NSMakeRect(632, 551, 397, 330), left, NSMakeRect(-919, 510, 397, 330));     // on the other screen: centered here
        expectPresented(NSMakeRect(-1135, 543, 397, 330), left, NSMakeRect(-1135, 543, 397, 330));  // already here: left alone
        expectPresented(NSMakeRect(-300, 543, 397, 330), left, NSMakeRect(-397, 543, 397, 330));    // mostly here: moved fully onto it
        expectPresented(NSMakeRect(-1278, -700, 780, 600), left, NSMakeRect(-1278, -593, 780, 600)); // middle here, bottom below it
        expectPresented(NSMakeRect(5000, 5000, 3000, 3000), area, NSMakeRect(0, 0, 2560, 1415));    // bigger than the screen
    }
    printf("%d passed, %d failed\n", passes, failures);
    return failures == 0 ? 0 : 1;
}
