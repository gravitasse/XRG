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

**Menu bar meter**
- Right-click the window → **Show Menu Bar Meter** for a live CPU sparkline, a memory gauge and the
  current CPU percentage in the menu bar. It follows your theme colors. Its menu shows CPU and memory
  details and has Show XRG Window, Preferences, Hide Menu Bar Meter and Quit, which makes it a good
  companion to hiding the Dock icon.

**Fixes**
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

Open `XRG.xcodeproj` in Xcode and build the `XRG` scheme, or from Terminal:

    xcodebuild -project XRG.xcodeproj -scheme XRG -configuration Release -derivedDataPath build \
      CODE_SIGN_IDENTITY=- CODE_SIGNING_REQUIRED=NO DEVELOPMENT_TEAM= build

The app is written to `build/Build/Products/Release/XRG.app`.

Known limitation
----------------
The stock module uses Yahoo Finance's unofficial chart API, which now often answers automated
requests with HTTP 429 (Too Many Requests). When that happens the stock graph shows no data.
