XRG
===

**A system monitor for macOS.** XRG graphs CPU, GPU, memory, battery, temperature and fans,
network, disk, weather and stocks in a compact window you can park at the edge of your screen.

This is a modernized fork of [mikepj/XRG](https://github.com/mikepj/XRG) (original project:
[gaucho.software/xrg](https://gaucho.software/xrg/)). Version 3.3 introduced a new look, themes,
light and dark mode, a menu bar meter, working menus and resizing, a full Preferences overhaul,
Open at Login and a universal (Apple silicon + Intel) build; Version 3.4 adds an optional 3D Mode
with selectable Three.js and Native Metal renderers, a Real-Time Waterfall Spectrogram (telemetry
and live audio STFT), and Sparkle 2 EdDSA in-app updates. XRG is free software under the GNU GPL v2;
see [LICENSE](LICENSE).

![XRG in the Neon Night, Synthwave, Deep Ocean (light) and Neon Night (light) themes](docs/themes.png)

Download
--------

Get **XRG-3.4.0.zip** from the [latest release](https://github.com/gravitasse/XRG/releases/latest),
unzip it and move `XRG.app` to Applications.

The app is ad-hoc signed and not notarized, so the first time you open it, right-click `XRG.app` and
choose **Open**, then **Open** again. (Or try to open it once, then go to System Settings →
Privacy & Security and click **Open Anyway**.)

After that, **Check for Updates…** tells you when a new version is out. To have XRG start when you
log in, turn on **Open XRG at login** in Preferences → General (see [Open at Login](#open-at-login)).

Requirements
------------

- One universal `XRG.app` that runs natively on both kinds of Mac.
- Apple silicon: macOS 11 Big Sur or later.
- Intel: macOS 10.13 High Sierra or later.

What's new in 3.4
-----------------

- **3D Mode (`⌘3`)** — Press **`⌘3`**, right-click → **Open 3D Mode**, or use the menu bar meter
  to open 3D Mode as a separate stage window, hide the 2D strip while open, or replace the main
  window in-place.
- **Two selectable 3D rendering engines** — Choose in **Preferences → 3D Mode** between
  **Three.js (`WebGPU` / `WebGL2` auto-fallback)** (offline `WKWebView` bundle) and **Native Metal**
  (`MTKView` with low memory overhead). Both support damped camera controls, half-/quarter-resolution
  HDR bloom, and an adjustable **Bloom Strength (`0%–200%`)** slider in **Preferences → 3D Mode** and
  the in-window HUD (whenever HDR bloom is enabled in dark themes).
- **Archorus System Topology & 3D Time-Ribbons** — Live 3D view of CPU cores, GPU/VRAM, memory,
  disk, network, thermal sensors/fans, battery, and top processes with **Tactical Neon**,
  **Polyhedra**, **Hollow Wireframe**, and **Thermal Heat** styles, plus extruded 3D history ribbons.
- **Real-Time Waterfall Spectrogram** — Switch between System Telemetry (*System Spectrum*,
  *CPU Core Cascade*, *Thermal Topography*) and live **`Accelerate/vDSP` 2048-point Audio STFT**
  (*Microphone / Line-In* or macOS 14.2+ *System Audio* via Core Audio Process Tap), with *3D Mesh*,
  *Neon Ridges*, and *Top-Down 2D* styles and 5 colormaps. Press **`H`** to toggle Cinema Mode.
- **Sparkle 2 in-app updates** — Integrates **Sparkle 2.9.6** for EdDSA-verified in-app updates
  (`SUPublicEDKey` + `appcast.xml`), falling back to checking GitHub Releases directly when no
  Appcast key is active. See [docs/3D_AND_SPARKLE.md](docs/3D_AND_SPARKLE.md) for setup, local
  testing, and the future Sparkle 2.10+ / macOS 12+ upgrade path.

What's new in 3.3
-----------------

3.3.3 opens Preferences and the Sensors window on the screen you're working on, in front of other
apps, and shortens the Temperature menu. 3.3.2 made **Window → Move & Resize** work and reopens XRG on the display
where you left it. 3.3.1 added **Open at Login**. Everything else below arrived in 3.3.0.

**A modern look**
- Graphs are drawn with gradient fills, a crisp bright edge on the data and a soft glow in the same
  color. Per-core CPU bars, memory gauges and temperature and fan meters get rounded gradient bars.
  Right-click the window and untick **Modern Graph Style** to go back to the classic flat look.
- Seven built-in themes, one click away: right-click the window → **Theme** → Neon Night (the new
  default), Synthwave, Matrix, Deep Ocean, Ember, Daylight or Classic (the original XRG colors).
  **Customize Colors…** opens the Appearance preferences. Saving and loading `.xtf` themes works as
  before.

**Light, Dark or Match System**
- Right-click → **Appearance** (also in the menu bar meter's menu and in Preferences → Appearance)
  picks Light, Dark or Match System (the default). In Match System, XRG switches the moment macOS
  does.
- Every built-in theme has its own light and dark palette, tuned so text and graphs stay readable.
  Preferences, the Sensors window and XRG's menus follow the same choice.
- Custom colors are remembered separately for light and dark, so tuning one never overwrites the
  other.

**Menu bar meter**
- Right-click → **Show Menu Bar Meter** for a live CPU sparkline, a memory gauge and the current CPU
  percentage in the menu bar, in your theme's colors. Its menu shows CPU and memory details and has
  Show XRG Window, Preferences, Hide Menu Bar Meter and Quit.

**Resize and arrange it your way**
- Drag any edge or corner of the window to resize it.
- Drag the thin gap between two graphs to give one more room. Your split is saved, survives resizes
  and relaunches, and **Layout → Equalize Graph Sizes** resets it.
- Right-click → **Layout** switches between Vertical (stacked) and Horizontal (side by side) and shows
  or hides individual graphs.
- Drag anywhere inside the window to move it. Double-click the title to collapse it.
- New in 3.3.2: on macOS 15 and later, **Window → Fill**, **Center** and every **Window → Move & Resize** item
  (halves, quarters, Arrange, Return to Previous Size) work on the XRG window. They're unavailable
  while the window is collapsed to its title.
- XRG reopens where you left it, including on a second display. If that display isn't connected, the
  window comes back on the main screen instead of off screen.

**Preferences that all work**

![The General preferences pane in dark mode](docs/preferences-dark.png)

Every control in every Preferences pane was checked end to end (291 automated checks), and these were
fixed:
- Turning graphs on and off from Preferences now updates the window.
- Window Level (Background, Normal, Floating) and the drop shadow take effect right away.
- **Show Summary Statistics when graph is minimized** works: a collapsed window shows live CPU and
  memory.
- The Disk graph can follow one disk or all of them (new disk picker).
- The temperature sensor pickers and **Show Unknown Sensors** update correctly.
- The weather station list link opens, and the station field explains the ICAO code it needs.
- The Stocks toolbar button selects its pane, and the window keeps a sensible size for every pane.
- Changes made while Preferences is open are saved when you quit.

**Check for Updates**
- **Check for Updates…** is in the XRG menu, the right-click menu and the menu bar meter's menu. It
  uses **Sparkle 2** (`2.9.6`) for EdDSA-verified in-app updates via `appcast.xml` (see
  [docs/3D_AND_SPARKLE.md](docs/3D_AND_SPARKLE.md)), and falls back to checking
  [GitHub Releases](https://github.com/gravitasse/XRG/releases) directly if EdDSA signing is disabled.
- XRG also checks by itself at most once a day if "Check for updates" is on in Preferences → General.

<a id="open-at-login"></a>**Open at Login** (new in 3.3.1)
- Turn on **Open XRG at login** in Preferences → General, or **Open at Login** in the right-click
  menu or the menu bar meter's menu. All three stay in step, and so does the switch in System Settings
  → General → Login Items. If macOS asks for approval, XRG tells you and opens Login Items for you.
- Needs macOS 13 Ventura or later. On older versions XRG explains how to add it in System Preferences
  → Users & Groups → Login Items.
- Keep XRG in Applications before turning this on: the login item remembers where the app was.

**Universal app**
- One download runs natively on Apple silicon and Intel. Memory readings are correct in the Intel
  build (also under Rosetta), and Apple silicon temperature sensors appear in both builds.

**Other fixes**
- Right-click menus work on every graph. Their items used to do nothing unless the XRG window happened
  to be the key window. Every graph's menu now also has Theme, Layout, Preferences and Quit.
- Weather works again: XRG uses aviationweather.gov's current API, and HTTP errors fall back to the
  second data source instead of being parsed as data.
- New in 3.3.3: Preferences and the Temperature Sensors window open on the screen you're working on, in front of
  other apps. They used to open on another display, or behind the active app.
- New in 3.3.3: the Temperature graph's menu lists 12 sensors and puts the rest in **More Sensors**. Apple silicon
  Macs report hundreds of sensors, which pushed **Open XRG Temperature Preferences…** and **Open
  Temperature Sensors Window…** off the bottom of the screen.
- New in 3.3.3: the stock graph's **View Detailed Status** links use https.
- Network Utility (removed in macOS Big Sur) is only offered where it still exists.
- A line graph with no data no longer writes past the start of its buffer, and the CPU menu no longer
  assumes at least 10 processes.
- A theme file that fails to load is no longer half-applied.

**Modernized internals**
- No deprecated APIs: the build went from 93 warnings to zero.
- Colors and fonts are stored with `NSKeyedArchiver` (secure coding). Preferences and `.xtf` themes
  from XRG 3.2.1 and earlier are still read; themes saved by 3.3 can't be opened by older versions.
- Alerts use `NSAlert`, open and save panels use completion handlers, network loads use
  `NSURLSession` and drag-and-drop uses file URLs.

Building
--------

Requires Xcode 26. Open `XRG.xcodeproj`, choose **Any Mac** as the destination and build the `XRG`
scheme (or Product → Archive) to get a universal app. Or from Terminal:

    xcodebuild -project XRG.xcodeproj -scheme XRG -configuration Release \
      -destination 'generic/platform=macOS' -derivedDataPath build \
      CODE_SIGN_IDENTITY=- CODE_SIGNING_REQUIRED=NO DEVELOPMENT_TEAM= build

The app is written to `build/Build/Products/Release/XRG.app`, and `lipo -archs` on
`XRG.app/Contents/MacOS/XRG` lists `x86_64 arm64`. For ad-hoc Terminal builds with Hardened
Runtime, re-sign the bundle so embedded `Sparkle.framework` matches the app's ad-hoc identity:

    /usr/bin/codesign --force --deep --sign - build/Build/Products/Release/XRG.app

With "My Mac" as the destination, or without
`-destination`, Xcode builds only your Mac's own architecture, and Debug builds are always native-only.
To try the Intel build on an Apple silicon Mac, run `arch -x86_64 XRG.app/Contents/MacOS/XRG`.

Rebuilding the offline Three.js bundle (`Resources/3D/`, only needed if editing `3D/web/src/`):

    npm --prefix 3D/web install
    npm --prefix 3D/web run build

Run the unit tests with `Tests/run-tests.sh`.

Releasing
---------

Push a version tag, for example `git tag -a v3.4.0 -m "XRG 3.4.0" && git push origin v3.4.0`. The
Release workflow (`.github/workflows/release.yml`) runs the tests, builds a universal ad-hoc-signed
`XRG.app` with the tag as its version, and attaches `XRG-<version>.zip`, `.sha256`, and a Sparkle
EdDSA-signed `appcast.xml` (using the `SPARKLE_EDDSA_PRIVATE_KEY` repository secret) to the GitHub
Release. That release and appcast are what **Check for Updates…** uses.

Known limitations
-----------------

- The stock graph uses Yahoo Finance's unofficial chart API, which often answers automated requests
  with HTTP 429 (Too Many Requests). When that happens the stock graph shows no data.
- Builds are not notarized (see Download for the first-launch step).

Credits
-------

XRG was created by Mike Piatek-Jimenez and contributors ([mikepj/XRG](https://github.com/mikepj/XRG)).
This fork builds on their work under the same GPL v2 license.
