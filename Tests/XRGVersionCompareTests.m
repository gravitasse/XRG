//
//  XRGVersionCompareTests.m
//
//  Tests for XRGUpdateChecker's version comparison.  Run with Tests/run-tests.sh.
//

#import <Cocoa/Cocoa.h>
#import "XRGUpdateChecker.h"

static int failures = 0, passes = 0;

static void expect(NSString *a, NSString *b, NSComparisonResult expected) {
    NSComparisonResult got = [XRGUpdateChecker compareVersion:a toVersion:b];
    if (got == expected) {
        passes++;
    }
    else {
        failures++;
        fprintf(stderr, "FAIL: compare(%s, %s) = %ld, expected %ld\n", a.UTF8String, b.UTF8String, (long)got, (long)expected);
    }
}

int main(void) {
    @autoreleasepool {
        expect(@"3.2.1", @"3.2.1", NSOrderedSame);
        expect(@"v3.2.1", @"3.2.1", NSOrderedSame);
        expect(@"V3.2.1", @"3.2.1", NSOrderedSame);
        expect(@"3.2", @"3.2.0", NSOrderedSame);
        expect(@"3.2.0.0", @"3.2", NSOrderedSame);
        expect(@"3.3.0", @"3.2.1", NSOrderedDescending);
        expect(@"3.2.1", @"3.3.0", NSOrderedAscending);
        expect(@"3.10", @"3.9", NSOrderedDescending);       // numeric, not alphabetical
        expect(@"3.9", @"3.10", NSOrderedAscending);
        expect(@"4", @"3.99.99", NSOrderedDescending);
        expect(@"v3.3.0-beta", @"3.3.0", NSOrderedSame);    // suffixes are ignored
        expect(@"3.3.1 (42)", @"3.3.1", NSOrderedSame);
        expect(@" v3.4 ", @"3.3.9", NSOrderedDescending);   // surrounding whitespace
        expect(@"", @"0", NSOrderedSame);                   // nothing parses as 0
        expect(@"garbage", @"0.0.1", NSOrderedAscending);
        expect(@"10.0.0", @"9.99.99", NSOrderedDescending);
        expect(@"3.02", @"3.2", NSOrderedSame);             // leading zeros

        // Release notes
        NSString *notes = [XRGUpdateChecker plainTextFromMarkdown:@"## What's new\r\n- **Faster** graphs\n  * nested `item`\nSee [the docs](https://example.com/d).\n#hashtag-free line"];
        NSString *expected = @"What's new\n•  Faster graphs\n  •  nested item\nSee the docs (https://example.com/d).\nhashtag-free line";
        if ([notes isEqualToString:expected]) passes++;
        else { failures++; fprintf(stderr, "FAIL: plainTextFromMarkdown gave:\n%s\n", notes.UTF8String); }
    }
    printf("%d passed, %d failed\n", passes, failures);
    return failures == 0 ? 0 : 1;
}
