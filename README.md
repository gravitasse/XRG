XRG
===

A system monitor for macOS.

https://gaucho.software/xrg/

What's new in this rework
-------------------------

**A modern look**
- Graphs are drawn with gradient fills, a crisp bright edge on the data and a soft glow in the
  same color. Per-core CPU bars, memory gauges and temperature/fan meters get rounded gradient bars.
  Right-click the XRG window and untick **Modern Graph Style** to go back to the classic flat look.
- Seven built-in themes, one click away: right-click the window → **Theme** → Neon Night (the new
  default), Synthwave, Matrix, Deep Ocean, Ember, Daylight or Classic (the original XRG colors).
  **Customize Colors...** opens the Appearance preferences, and saving or loading `.xtf` themes works
  as before.

**Light, Dark or Match System**
- Right-click → **Appearance** (also in the menu bar meter's menu and in Preferences → Appearance)
  picks Light, Dark or Match System (the default). In Match System, XRG switches the moment macOS
  does, with no relaunch.
- Every built-in theme has a light and a dark palette, tuned to keep text and graph colors readable
  on both. Preferences, the Sensors window and XRG's menus follow the same choice.
- Custom colors are remembered separately for light and dark, so tuning one never overwrites the other.
- The menu bar meter picks the palette that suits the menu bar it is drawn in.

**Menu bar meter**
- Right-click the window → **Show Menu Bar Meter** for a live CPU sparkline, a memory gauge and the
  current CPU percentage in the menu bar. It follows your theme colors. Its menu shows CPU and memory
  details and has Show XRG Window, Preferences, Hide Menu Bar Meter and Quit, which makes it a good
  companion to hiding the Dock icon.

**Resize and arrange it your way**
- Drag any edge or corner of the window to resize it. The cursor changes when you're on an edge.
- Drag the thin gap between two graphs to give one more room than the other. Your split is saved,
  survives window resizes and relaunches, and **Layout → Equalize Graph Sizes** resets it.
- Right-click anywhere → **Layout** to switch between Vertical (stacked) and Horizontal
  (side by side) or to show and hide individual graphs.
- Drag anywhere inside the window to move it. Double-click the title to collapse it.

**Check for Updates**
- **Check for Updates…** is in the XRG menu, the right-click menu and the menu bar meter's menu.
  It looks at this project's GitHub Releases (gravitasse/XRG) and shows what's new, with
  **Download**, **Skip This Version** and **Later**.
- XRG also checks by itself at most once a day, if "Check for updates" is on in Preferences →
  General. Automatic checks stay quiet unless there's a version you haven't skipped.
- Earlier versions checked the original XRG website. This version only talks to GitHub.

**Fixes**
- Right-click menus now work on every graph. Their items used to have no target, so most of them
  did nothing unless the XRG window happened to be the key window. Every graph's menu now also has
  Theme, Layout, Preferences and Quit.
- Resizing the borderless window was unreliable, and dragging the gaps between graphs had never been
  implemented. Both are now handled by XRG itself.
- Preferences comes to the front when opened from the window or the menu bar meter.
- Network Utility (removed from macOS in Big Sur) is only offered where it still exists.
- Weather: aviationweather.gov changed its API, and XRG's request had been rejected (HTTP 400), so the
  weather graph stayed empty. It now uses the current API and parses its one-report-per-line format.
- Network loads now treat HTTP errors (404, 429, ...) as failures, so the weather module falls back
  to its second data source instead of trying to parse an error page.
- A line graph with no data yet no longer writes past the start of its point buffer.
- The CPU right-click menu no longer assumes there are at least 10 processes.
- A theme file that fails to load is no longer half-applied and saved to your preferences.

**Modernized internals (no more deprecated APIs)**
- The clean build has gone from 93 deprecation warnings to zero.
- Colors and fonts are stored with `NSKeyedArchiver` (secure coding). Preferences and `.xtf` themes
  written by XRG 3.2.1 and earlier are still read. Themes saved by this version use the new format,
  which older XRG versions can't open.
- Alerts use `NSAlert`, the open and save panels use the completion-handler APIs, network loads use
  `NSURLSession`, and drag-and-drop uses file URLs.

Building
--------

XRG is a universal app: one `XRG.app` runs natively on Apple silicon and on Intel Macs (macOS 10.13
or later on Intel, macOS 11 or later on Apple silicon). Release builds contain both slices.

Open `XRG.xcodeproj` in Xcode, choose **Any Mac** as the destination and build the `XRG` scheme (or
Product → Archive), or from Terminal:

    xcodebuild -project XRG.xcodeproj -scheme XRG -configuration Release \
      -destination 'generic/platform=macOS' -derivedDataPath build \
      CODE_SIGN_IDENTITY=- CODE_SIGNING_REQUIRED=NO DEVELOPMENT_TEAM= build

The app is written to `build/Build/Products/Release/XRG.app`; `lipo -archs` on
`XRG.app/Contents/MacOS/XRG` lists `x86_64 arm64`. (With "My Mac" as the destination, or without
`-destination`, Xcode builds only the Mac's own architecture.) Debug builds are always for the Mac's own
architecture only. To try the Intel slice on an Apple silicon Mac, run
`arch -x86_64 XRG.app/Contents/MacOS/XRG` (it runs under Rosetta).

Run the unit tests with `Tests/run-tests.sh`.

Releasing
---------

Push a version tag, for example `git tag v3.3.0 && git push origin v3.3.0`. The Release workflow
(`.github/workflows/release.yml`) runs the tests, builds a universal (Apple silicon + Intel)
ad-hoc-signed `XRG.app` with the tag as its version, and attaches `XRG-3.3.0.zip` to a GitHub
Release. That release is what "Check for Updates…" finds. The builds aren't notarized, so the first
launch needs right-click → Open.

Known limitation
----------------
The stock module uses Yahoo Finance's unofficial chart API, which now often answers automated
requests with HTTP 429 (Too Many Requests). When that happens the stock graph shows no data.
