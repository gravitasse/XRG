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
