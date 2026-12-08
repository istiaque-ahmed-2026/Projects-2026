# Ghorer Hisab 2.0 — Phase 04 preview

Preview (not production): https://ghorer-hisab-demo-11ld6i7yt-rohit-8086.vercel.app/
Production V1 remains https://ghorer-hisab-demo.vercel.app/.

## Setup
Add the exact preview URL including trailing slash to Supabase Authentication > URL Configuration > Redirect URLs. If necessary add its origin without trailing slash to Google OAuth Authorized JavaScript origins. The Supabase Google callback remains unchanged. Do not promote until Phase 05 tests pass.

## Implementation
Original V1 bundled calculator is preserved in main. v2/index.html is a modified copy with cloud-backed state. v2/cloud.js verifies the user, mounts the calculator only after cloud load, uses account-bound RPCs, immediately saves confirmed edits, and refreshes on focus and every 30 seconds when safe. Conflicts reject stale revisions. Failed edits remain in memory and can be exported; offline automatic retry and durable offline queues are not implemented.
JSON backups contain private household data: keep locally, never commit. Import requires confirmation and rejects the entire batch if any month already exists. Browser localStorage is origin-specific; the preview cannot see V1's production storage. Same-origin migration will be available after release; a V1 JSON copy can be exported manually from browser developer tools for preview testing. Do not clear V1 storage.

## Verified
- SQL: atomic save, revision conflicts, rollback, account-bound snapshot/save/import, anonymous denial, duplicate collision rollback. All synthetic rows rolled back.
- JavaScript syntax parsed for both bundle and adapter.
- Vercel preview READY; index.html and cloud.js HTTP 200.
- Main V1 blob unchanged; previous production deployment still READY.

## Pending browser acceptance
- Add redirect URL; login with Google; verify empty initial account, save a synthetic record, refresh and re-login, and verify the same record on another device.
- Backup and import a synthetic new month; reject duplicate month without changes.
- Simulate network failure and concurrent edits; verify backup and conflict recovery.
- Verify account switching and full authenticated API isolation with a second consenting Google account in Phase 05.
- Verify Google-only sign-in settings and existing leaked-password protection advisory; no paid upgrade.
- Original bundle is minified; comprehensive UI regression tests and real migration remain pending. No real household records were imported.
