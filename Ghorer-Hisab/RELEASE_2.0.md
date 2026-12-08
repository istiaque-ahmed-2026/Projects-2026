# Ghorer Hisab 2.0 release

Production: https://ghorer-hisab-demo.vercel.app/

The root index.html and cloud.js are the release files. The user confirmed production OAuth URL configuration and authorized release. Version 1.0 is retained on branch ghorer-hisab-v1-rollback (original HTML blob dc3ea4ac82e2644cb8583fe248146bf2c7b5ac88) and Vercel deployment dpl_4mNEtzoZFUv1h2LKTgfzWbyfBVnd. Do not clear browser localStorage key ghorer-hisab-v1. Sign in, export the original legacy backup if available, then explicitly import missing months. Existing cloud months are never overwritten by migration; keep the backup and reconcile overlapping months manually. Cloud data is not deleted by a frontend rollback.

Phase 04 browser tests were reported successful by the user on the earlier preview. Phase 05 SQL regressions and asset delivery passed. The exact 2099-01 fixture was not found and its re-test was waived. A real second Google-account test and browser testing of the latest release are still pending. Password protection advisory remains; provider dashboard settings are not independently verified. No paid plan was enabled. No original records were changed by the release process.
