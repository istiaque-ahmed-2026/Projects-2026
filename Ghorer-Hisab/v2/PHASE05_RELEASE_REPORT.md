# Ghorer Hisab 2.0 — Phase 05 release candidate

Release candidate: https://ghorer-hisab-demo-ctyb7yvc6-rohit-8086.vercel.app/
Production V1 (unchanged): https://ghorer-hisab-demo.vercel.app/
Original production deployment: dpl_4mNEtzoZFUv1h2LKTgfzWbyfBVnd

## Verified
- RLS: 4 tables, 16 policies; anonymous SELECT/INSERT denied.
- All 4 cloud RPCs are SECURITY INVOKER; anonymous EXECUTE denied.
- RLS, atomic-save, snapshot/import SQL suites passed again with rolled-back synthetic fixtures.
- Browser tests for earlier preview reported successful by owner: login, import, save, recovery, backup, duplicate prevention, logout/recovery, cross-device sync.
- Latest release candidate READY; both deployed files return HTTP 200; JavaScript syntax parsed.
- December 2026 cloud record preserved. No real records modified or deleted.

## Changes
- Bind selected JSON files to the account and session epoch that initiated selection; discard if account changes while reading.
- Isolate pending poll operations across account transitions.
- Require a verified Google identity before mounting the calculator.
- Offer original V1 JSON backup on same-origin migration; never delete legacy storage.
- For backup imports containing existing months, explicitly confirm import of missing months only; never overwrite existing cloud months.

## Outstanding / release gate
- Owner waived the exact 2099-01 fixture re-test; that record was not found, so its specific value is not verified.
- Actual second Google account test remains deferred; synthetic SQL isolation passed. Latest browser build has not been independently end-to-end tested. Google-only provider configuration is not independently verified; password protection advisory remains. Do not claim full security certification.
- Supabase Authentication URL Configuration must allow exact production URL https://ghorer-hisab-demo.vercel.app/ and set Site URL to that URL before production deployment. Google OAuth callback stays unchanged; production origin should be allowed in Google OAuth client. No broad wildcard.
- Current integration cannot change these dashboard settings directly. Production is not published until the redirect configuration is confirmed. No paid plan was enabled.
- On release preserve original deployment and source for rollback; keep legacy localStorage intact and never automatically overwrite cloud months.
