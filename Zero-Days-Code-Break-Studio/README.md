# Zero Days Code — Break Studio V2.0

A configurable browser-based broadcast studio for YouTube Live intermissions.

[Live app](https://zero-days-code-break-studio.vercel.app) · [Broadcast view](https://zero-days-code-break-studio.vercel.app/broadcast.html) · [Changelog](CHANGELOG.md) · [Development roadmap](DEVELOPMENT-ROADMAP.md)

## Features
- Asia/Dhaka clock, 12-hour AM/PM by default, absolute-deadline countdown, presets, pause/resume, adjustments, overtime, expected return time and saved durations.
- Ten broadcast modes, English/Bangla/mixed copy, optional official channel avatar, QR codes, featured videos, dated statistics and announcements.
- Independent read-only broadcast view, local same-origin synchronization, six themes, 16:9/9:16/transparent output and customizable design.
- Original opt-in chimes, one-minute reminder, local music, observed local break history, CSV/JSON export, settings backup, performance and reduced-motion controls.
- PWA manifest and offline static app shell; custom keyboard shortcuts.
- Optional authenticated local/private-LAN relay for separate OBS browser profile and mobile controller. See [relay setup](RELAY-SETUP.md).

## Getting started
Open the live app and select the duration, message and theme. Start the countdown. Open the separate broadcast page via the controller's output panel. Same-origin tabs in the same browser storage can synchronize automatically. For OBS Browser Source or separate devices, configure the optional private relay; the public static URL alone does not provide cross-device synchronization. Keep controller keys private.

## Build and QA
- `node tests.cjs`: dependency-free regression assertions.
- `node relay-tests.cjs`: actual loopback HTTP authentication, origin, malformed schema, conflict, no-store and public allowlist checks.
- `node build.cjs`: regression-gated static `dist/` output (relay and test sources excluded).
- `node browser-tests.cjs`: Chromium, Firefox and WebKit tests with Playwright installed.
- [Verified CI run](https://github.com/istiaque-ahmed-2026/Projects-2026/actions/runs/47892855784): both regression and cross-browser jobs succeeded; 61 regression assertions plus syntax/inventory, real loopback relay and basic browser flows passed.
- Production deployment uses existing Vercel project and tested source commit `cdfd15eb765a384c63c39e73332b4d296df48077`. Automatic deployment on Git pushes is not yet enabled; the existing project can deploy specific Git commits.

## Limitations
Physical OBS capture, private TLS setup on actual phones, audio playback, PWA installation/offline behavior and CPU/GPU benchmarks have not been validated on target devices. Browser tests covered basic timer, theme, sync, reload and width checks, not every UI path. Channel statistics are dated snapshots; external media require connectivity. Music and observed analytics are local; relay sessions are in-memory, reset on server restart and are not a cloud service. Offline caching does not cover the relay or external media.

## Version preservation
V1.0 remains in branch [break-studio-v1-preserved](https://github.com/istiaque-ahmed-2026/Projects-2026/tree/break-studio-v1-preserved/Zero-Days-Code-Break-Studio). Original Vercel deployment retained as rollback target.

## পরিচিতি
Zero Days Code-এর লাইভ সম্প্রচারের বিরতি পরিচালনার জন্য বাংলা ও ইংরেজি সমর্থিত টাইমার, ব্রডকাস্ট স্ক্রিন, থিম, সেশন হিসাব ও সেটিংস ব্যাকআপ। একই ব্রাউজারে স্থানীয়ভাবে sync করা যায়; OBS বা আলাদা ডিভাইসে ব্যবহার করতে ঐচ্ছিক private relay setup প্রয়োজন।
