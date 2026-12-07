# V2.0 release gate

1. Run `node tests.cjs` and `node build.cjs`. Only dist files are public, never relay/server/test sources.
2. Run `node browser-tests.cjs` with Playwright and Chromium, Firefox, WebKit installed. Verify actual audio, offline service worker/installation, long-duration and midnight, mobile widths, and OBS browser-source/private TLS relay separately. Browser tests are not substitutes for physical OBS/mobile/audio QA.
3. Stage and verify exact commit/static dist on existing Vercel project. Publish only when release gate passes; keep V1 rollback target.
4. For automatic GitHub–Vercel deploy, connect the existing project to Projects-2026, root Zero-Days-Code-Break-Studio, build `node build.cjs`, output `dist`, no framework. Configure deployment checks before enabling automatic production. Do not create a new project or expose relay files. No credentials in repo.
5. Update existing GitHub project README/profile and portfolio case study only after production verification. 

Current status: V2.0 production READY. Automated regression, loopback HTTP and three browser engines passed in CI run 47892855784. Physical device/OBS/audio/PWA/offline validation remains pending. Automatic Git push deployment remains unconfigured; explicit Git commit deployment verified.

Automated private relay QA: `node relay-tests.cjs`. CI workflow uses read-only repository access and does not deploy.
