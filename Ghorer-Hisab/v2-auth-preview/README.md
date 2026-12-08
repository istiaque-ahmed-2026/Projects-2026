# Phase 03 — Google authentication preview

This is an isolated authentication shell. It does not read, migrate, or display Version 1 household data. Do not promote this preview to production.

- Supabase project: ghorer-hisab-v2
- Google OAuth callback: https://nillajebexfcwdoxfcrg.supabase.co/auth/v1/callback
- Exact Supabase redirect allowlist entry for the current preview: https://ghorer-hisab-demo-gsylk6hln-rohit-8086.vercel.app/
- Preview deployment: https://ghorer-hisab-demo-gsylk6hln-rohit-8086.vercel.app/
- Production stays at https://ghorer-hisab-demo.vercel.app/

## Owner configuration required
1. In Google Auth Platform, configure the consent screen and a Web application OAuth client. Use an external audience if other eligible Google accounts should use the application; use test users during testing.
2. Enter the exact Supabase callback above in Authorized redirect URIs. Add the preview origin (no trailing slash) in Authorized JavaScript origins if needed.
3. In Supabase Authentication > Sign In / Providers > Google, enter the client ID and secret directly into the dashboard, enable Google, and save. Never commit or paste the secret into chat.
4. In Authentication > URL Configuration add the exact preview URL to Redirect URLs. Do not use broad wildcards. Keep production deployment unchanged.
5. Disable unintended sign-in methods before release, including anonymous sign-ins; check existing settings before changing them.

## Acceptance checklist (pending)
- Signed-out page, OAuth redirect to Google, callback and verified getUser result.
- Refresh page; verify session persistence.
- Sign out; verify profile disappears and reload remains signed out.
- Repeat using a second consenting test account, preferably a separate browser profile.
- Verify account switching, rejected consent, expired or revoked session, and network failure.
- Verify direct unauthenticated API calls cannot access expense tables and authenticated users cannot access each other's records.
- Record test outcomes without tokens, secrets or real household data.

## References
https://supabase.com/docs/guides/auth/social-sign-in/auth-google
https://supabase.com/docs/guides/auth/redirect-urls

Deployment READY is a deployment status only. Actual OAuth and browser session acceptance tests have not run. Phase 04 must wait for this gate. The original bundled app is not integrated in this authentication-only preview.
