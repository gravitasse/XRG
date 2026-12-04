// Unit tests for XRGTelemetrySnapshot, theme serialization, and telemetry waterfall rows.
#import <Cocoa/Cocoa.h>
#import <math.h>
#import "XRGTelemetrySnapshot.h"
#import "XRGSettings.h"
#import "XRGThemes.h"

static int passes = 0, failures = 0;

static void check(BOOL cond, const char *what) {
    if (cond) passes++;
    else { failures++; fprintf(stderr, "FAIL: %s\n", what); }
}

int main(void) {
    @autoreleasepool {
        // 1. JSON serialization handles missing battery/fans cleanly without faking values.
        XRGTelemetrySnapshot *snap = [[XRGTelemetrySnapshot alloc] init];
        snap.hostModel = @"Mac14,14";
        snap.hostname = @"studio";
        snap.cpuAverage = 42.5;
        snap.cpuCores = @[
            @{@"index": @0, @"user": @30.0, @"system": @10.0, @"nice": @0.0, @"total": @40.0, @"fast": @45.0},
            @{@"index": @1, @"user": @35.0, @"system": @10.0, @"nice": @0.0, @"total": @45.0, @"fast": @50.0},
        ];
        snap.gpus = @[@{@"index": @0, @"vendor": @"Apple", @"utilization": @60.0, @"usedVRAM": @100.0, @"totalVRAM": @200.0}];
        snap.memory = @{@"usedPercent": @65.0};
        snap.disk = @{@"readBps": @1048576, @"writeBps": @0, @"maxBps": @2097152};
        snap.network = @{@"rxBps": @512, @"txBps": @512, @"maxBps": @1024};
        snap.thermalSensors = @[@{@"key": @"Tp09", @"label": @"CPU", @"value": @65.0, @"units": @"°C"}];

        NSDictionary *json = [snap JSONDictionary];
        check([json[@"schemaVersion"] integerValue] == 1, "schemaVersion is 1");
        check([json[@"host"][@"model"] isEqualToString:@"Mac14,14"], "host model serialized");
        check([json[@"cpu"][@"coreCount"] integerValue] == 2, "coreCount matches");
        check([json[@"battery"][@"present"] boolValue] == NO, "missing battery stays present=NO");
        check([(NSArray *)json[@"thermal"][@"fans"] count] == 0, "fanless Mac emits empty fans array");

        NSError *jsonErr = nil;
        NSData *jsonData = [NSJSONSerialization dataWithJSONObject:json options:0 error:&jsonErr];
        check(jsonData != nil && jsonErr == nil, "snapshot JSON is valid NSJSONSerialization payload");

        // 2. Theme serialization produces valid sRGB hex + RGBA for Neon Night.
        XRGSettings *settings = [[XRGSettings alloc] init];
        NSDictionary *xtf = [XRGThemes xtfDictionaryForThemeNamed:@"Neon Night" dark:YES];
        check([settings readXTFDictionary:xtf], "Neon Night theme reads cleanly");
        NSDictionary *themeDict = [XRGTelemetrySnapshot themeDictionaryFromSettings:settings isDark:YES themeName:@"Neon Night"];
        check([themeDict[@"themeName"] isEqualToString:@"Neon Night"], "themeName preserved");
        check([themeDict[@"isDark"] boolValue] == YES, "isDark preserved");
        check([themeDict[@"fg1"][@"hex"] isEqualToString:@"#00E5FF"], "Neon Night fg1 hex matches #00E5FF");
        check([(NSArray *)themeDict[@"fg1"][@"rgba"] count] == 4, "fg1 rgba has 4 components");

        // 3. Telemetry waterfall rows (SystemSpectrum, CPUCores, Thermals) stay finite and in [0, 1].
        float bins[128];
        XRG3DWaterfallSource sources[3] = {
            XRG3DWaterfallSourceSystemSpectrum,
            XRG3DWaterfallSourceCPUCores,
            XRG3DWaterfallSourceThermals,
        };
        for (int s = 0; s < 3; s++) {
            [XRGTelemetrySnapshot computeTelemetryWaterfallRowForSource:sources[s] snapshot:snap outBins:bins binCount:128];
            BOOL bounded = YES;
            float maxVal = 0.0f;
            for (int i = 0; i < 128; i++) {
                if (!isfinite(bins[i]) || bins[i] < 0.0f || bins[i] > 1.0f) bounded = NO;
                if (bins[i] > maxVal) maxVal = bins[i];
            }
            check(bounded && maxVal > 0.1f, "telemetry waterfall row bounded and non-zero");
        }
    }
    printf("%d passed, %d failed\n", passes, failures);
    return failures == 0 ? 0 : 1;
}
