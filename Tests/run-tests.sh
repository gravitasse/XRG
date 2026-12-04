#!/bin/sh
# Builds and runs XRG's standalone unit tests (no Xcode test target needed).
set -e
cd "$(dirname "$0")/.."
out="$(mktemp -d)"
clang -fobjc-arc -framework Cocoa \
    -I Controllers -I "Other Sources" \
    Tests/XRGVersionCompareTests.m Controllers/XRGUpdateChecker.m \
    -o "$out/XRGVersionCompareTests"
"$out/XRGVersionCompareTests"
clang -fobjc-arc -framework Cocoa \
    -I Utility \
    Tests/XRGWindowFrameTests.m Utility/XRGWindowFrame.m \
    -o "$out/XRGWindowFrameTests"
"$out/XRGWindowFrameTests"
clang -fobjc-arc -Wall -Werror \
    -mmacosx-version-min=10.13 \
    -framework Foundation -framework Accelerate -framework AVFoundation -framework CoreAudio \
    -I "Data Miners" \
    Tests/XRGAudioSpectrumTests.m "Data Miners/XRGAudioSpectrumMiner.m" \
    -o "$out/XRGAudioSpectrumTests"
"$out/XRGAudioSpectrumTests"
clang -fobjc-arc -Wall -Werror \
    -mmacosx-version-min=10.13 \
    -framework Cocoa \
    -I 3D -I Utility -I "Other Sources" \
    Tests/XRGTelemetryHubTests.m Utility/XRGTelemetrySnapshot.m Utility/XRGSettings.m Utility/XRGCompat.m Utility/XRGThemes.m \
    -o "$out/XRGTelemetryHubTests"
"$out/XRGTelemetryHubTests"
