# SoundNest

[Open SoundNest](https://peterkuo.github.io/sound-nest/) · [App Directory](https://peterkuo.github.io/webApps/)

SoundNest is a zero-file, procedural WebAudio white noise and study-room ambient mixer for iPhone, iPad, Android phones and tablets, and desktop browsers. Every sound is synthesized live in your browser with zero MP3 downloads, zero ads, and full offline support.

> **Status:** `v004` — Core 6-track mixer (coprime crossfaded buffers), presets, sleep timer, shareable URL hash recipes, Reset + Undo, offline download, version history archive, and defensive local preference saving (`schemaVersion: 1`) are live. UI copy is handcrafted in English and Traditional Chinese (`zh-TW`) alongside the full 18-language system/help shell.

## Features

- **6-track live WebAudio DSP engine:** Brown Noise, Pink Noise, Midnight Rain (steady rain + sparse droplets), Forest Wind (dual-LFO bandpass sweep), Warm Hum, and Deep Drone (136.1 Hz harmonic singing bowl).
- **Zero click/pop & clipping protection:** All toggles and faders ramp smoothly via `setTargetAtTime()` through a master `DynamicsCompressorNode`, and audio suspends cleanly after pause to save battery.
- **4 one-tap presets** with smooth 520 ms fader interpolation: Deep Coding, Taipei Rainy Study, 3-Min Deep Sleep, and Office Blocker.
- **Sleep fade timer:** 15, 30, or 60 minutes with a gentle 15-second fade-out before pausing.
- **Shareable mix links & clean share:** Compact URL hash (for example `#b74-r52-d18-m65`) restores any soundscape without overwriting your saved default. Both **Share Mix** and **? → Share SoundNest** prefer native `navigator.share` with clipboard and manual copy fallback.
- **Surprise Me & Reset All (with Undo)** helpers, plus desktop **Spacebar** play/pause, **?** help, **Esc** close, and **Ctrl/⌘+S** offline HTML export.
- **Ambient fluid visualizer:** Retina-capped `waveCanvas` and optional floating particles (respects `prefers-reduced-motion`).
- **Media Session integration:** Supports basic lock-screen / media key metadata where available.

## Mobile & Audio Notes

On iPhone and iPad, disable the physical **Silent / Ring switch** if you hear no WebAudio output. Locking the screen or switching apps may pause browser audio depending on OS power management.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/sound-nest/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, hash mix recipes, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs and directory launches check for a new release when opened or reloaded. An installed app keeps a separate copy and only updates when you choose **? → Check for updates and install** (it will never reload mid-playback). Both modes keep their last complete copy offline. Clearing site data can remove cached versions.

Use Ctrl+S, ⌘S, or **? → Download offline HTML** to save a standalone single-file copy. The saved HTML stays fixed on that version even when online.

For **iPhone and iPad**, open the site in Safari and choose **Share → Add to Home Screen → Add**. For **Android phones and tablets**, open the Chrome **⋮** menu and choose **Install** or **Add to Home screen**.

## Languages

Automatic uses the browser’s primary language or falls back to English if unsupported. The language selector lists all 18 languages for system/help/install instructions. Mix controls and presets are handcrafted in English and Traditional Chinese (`zh-TW`) during Beta, falling back to English for other languages.

## Privacy

SoundNest stores only your language preference, last mix settings, and particle toggle in `localStorage` on your device. Shared mix links stay in the URL fragment (`#`) and are never sent to GoatCounter or any server.

## Version history

Open Help (?) and expand **Version history** while online. Each archived release opens in a separate tab with isolated storage or downloads as a fixed standalone HTML file.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root.

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Publish from clean `main` after review and authorization with `node tools/publish.mjs`. Fill all 18 localized display names in `tools/directory-names.json` before publishing (included).

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md) · [Rights](docs/RIGHTS.md)
