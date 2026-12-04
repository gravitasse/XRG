# XRG 3D Mode, Waterfall Spectrogram, and Sparkle Updates

## 3D Mode Overview

XRG includes an optional **3D Mode** (`⌘3`, right-click → **Open 3D Mode**, or from the menu bar meter) powered by two switchable rendering engines in **Preferences → 3D Mode**:

1. **Three.js (`WebGPU` → `WebGL2` auto-fallback)** — Hosted in an offline `WKWebView` using a custom `xrg3d://` scheme (`Resources/3D/`). Uses Three.js `WebGPURenderer` when `navigator.gpu` and a valid GPU adapter are exposed, and falls back seamlessly to `WebGLRenderer` (WebGL2 + `EffectComposer` + half-resolution `UnrealBloomPass` + `ReinhardToneMapping`) with cached 256-entry colormap LUTs.
2. **Native Metal (`MTKView`)** — Pure Metal renderer (`3D/metal/XRG3DShaders.metal`) with custom quarter-resolution offscreen HDR bloom, triple-buffered `MTLBuffer` waterfall ring (`dispatch_semaphore_t` frame synchronization), raised frequency ridge overlay, damped camera controls, procedural geometry, and lightweight AppKit overlay controls (`~20–30 MB` RAM while open).

Both engines share `XRGTelemetryHub` (`Utility/XRGTelemetryHub.{h,m}`) and `XRGTelemetrySnapshot`, so switching engines in Preferences swaps the renderer cleanly and tears down the previous backend with zero leftover GPU or helper-process overhead.

### Window Modes
Configurable in **Preferences → 3D Mode**:
- **Separate 3D Stage Window** (default, resizable, full-screen capable, multi-display frame memory)
- **Hide 2D Strip While 3D Mode is Open**
- **Replace Main Window In-Place**

### 3D Views & Visual Styles
- **Archorus System Topology**: SoC core, 8 Hz per-core CPU ring, GPU slab + VRAM ring, Memory Vault, Disk monolith, Network beacon, Thermal sensors & spinning fans (only when physical fans exist), Battery cell (only on battery-equipped Macs), orbiting top processes, and throughput-driven directional particle streams. Supports **Tactical Neon**, **Polyhedra** (faceted + glowing edges), **Hollow Wireframe**, and **Thermal Heat** modes.
- **Real-Time Waterfall Spectrogram**:
  - **System Telemetry Sources** (zero extra permissions): *System Spectrum*, *CPU Core Cascade*, *Thermal Topography*.
  - **Real-Time Audio STFT Sources** (`Accelerate/vDSP` 2048-point Hann-windowed STFT mapped to 128 log-spaced frequency bins from 20 Hz to 20 kHz): *Audio STFT (Microphone / Line-In)* and *Audio STFT (System Audio, macOS 14.2+ Core Audio Process Tap)*. Audio capture only runs while an Audio STFT waterfall source is actively selected.
  - **Waterfall Render Styles**: *3D Spectrogram Mesh*, *Neon Ridges*, and *Top-Down 2D Spectrogram*.
  - **Colormaps**: *XRG Active Theme*, *Inferno*, *Magma*, *Plasma*, and *Viridis*.
- **3D Time-Ribbons**: Extruded glowing history ribbons for CPU, GPU, Memory, Disk, and Network.

Press **`H`** inside 3D Mode to toggle Cinema Mode (hide/show the floating HUD). When HDR Bloom is enabled in a dark theme, use the **Bloom** slider (`0%–200%`) in **Preferences → 3D Mode** or in the bottom 3D HUD bar to dial glow intensity up or down live.

### Updating the 3D Web Bundle
The prebuilt Three.js assets are committed under `Resources/3D/`, so `xcodebuild` and GitHub Actions do not require Node.js. When editing files in `3D/web/src/`, rebuild the offline bundle with:

```sh
npm --prefix 3D/web install
npm --prefix 3D/web run build
```

In `Debug` builds, setting `XRG_3D_DEV_URL` in the Xcode scheme environment loads a local dev server URL for instant iteration.

---

## Sparkle Auto-Updater (2.9.6)

XRG integrates the official **Sparkle 2** framework (`https://github.com/sparkle-project/Sparkle`) pinned to **2.9.6** in `XRG.xcodeproj`.

- `XRGUpdateChecker` automatically uses Sparkle (`SPUStandardUpdaterController`) when both `SUFeedURL` and `SUPublicEDKey` in `XRG-Info.plist` are populated.
- If `SUPublicEDKey` is empty (such as local fork builds before generating keys), `XRGUpdateChecker` falls back gracefully to checking GitHub Releases directly.

### EdDSA Key Setup for Releases
XRG is already configured with `SUPublicEDKey` in `XRG-Info.plist` and the matching `SPARKLE_EDDSA_PRIVATE_KEY` secret in GitHub Actions (`gravitasse/XRG`). If you ever need to rotate or re-create keys:
1. Build XRG once (or download Sparkle `2.9.6`) and run Sparkle's `generate_keys` tool:
   ```sh
   ./build/SourcePackages/artifacts/sparkle/Sparkle/bin/generate_keys
   ```
   (Run `generate_keys -p` to print the active public key from your Keychain.)
2. Copy the printed **public key** into `XRG-Info.plist` under `SUPublicEDKey`.
3. Export the **private key** from your Keychain (`generate_keys -x /path/to/private.key`) and save its contents in the GitHub repository secret `SPARKLE_EDDSA_PRIVATE_KEY` (then delete the temporary key file).
4. Push a version tag (`v3.4.0`). `.github/workflows/release.yml` signs `XRG-<version>.zip`, generates `appcast.xml`, and attaches both to the GitHub Release (`https://github.com/gravitasse/XRG/releases/latest/download/appcast.xml`).

### Testing Sparkle Updates Locally
To verify Sparkle's EdDSA download, signature check, and relaunch against your local build without publishing a GitHub release:
1. Build and sign a newer test version (`3.4.1`) in `/tmp/xrg-sparkle-test/`, archive it with `ditto -c -k --keepParent XRG.app XRG-3.4.1.zip`, and sign it with `./build/SourcePackages/artifacts/sparkle/Sparkle/bin/sign_update -p XRG-3.4.1.zip`.
2. Serve `appcast.xml` and `XRG-3.4.1.zip` over localhost (`python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/xrg-sparkle-test`).
3. Point XRG to the local feed:
   ```sh
   defaults write com.piatekjimenez.XRG SUFeedURL "http://127.0.0.1:8765/appcast.xml"
   ```
4. Launch XRG and click **Check for Updates…**. When finished testing, restore the production GitHub Releases feed:
   ```sh
   defaults delete com.piatekjimenez.XRG SUFeedURL
   ```

---

## Future Upgrade Note: Sparkle 2.10+ & macOS 12.0+

Sparkle is intentionally pinned to **2.9.6** right now to preserve XRG's **`MACOSX_DEPLOYMENT_TARGET = 10.13`** (High Sierra) support for older Intel Macs while keeping Sparkle 2's recent security and `LSUIElement` activation fixes.

**Sparkle 2.10.0+** raised its minimum deployment target to **macOS 12.0 (Monterey)** (and dropped CocoaPods). Ongoing upstream Sparkle security patches, delta-update improvements, and future macOS SDK fixes will ship on the **2.10+** branch.

When you are ready to drop macOS 10.13–11 support and move to Sparkle 2.10+:
1. Raise `MACOSX_DEPLOYMENT_TARGET` from `10.13` to `12.0` in `XRG.xcodeproj/project.pbxproj` (and update `README.md` requirements).
2. Update the `XCRemoteSwiftPackageReference "Sparkle"` version requirement in `XRG.xcodeproj/project.pbxproj` from `2.9.6` to `2.10.x` (or `upToNextMajorVersion` from `2.10.0`).
3. Update `sparkle:minimumSystemVersion` in `.github/workflows/release.yml` from `10.13` to `12.0`.
