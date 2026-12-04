# Original Localhost Version | মূল PHP/MySQL সংস্করণ

This directory is reserved for the original Campus Connect application, sanitized for public sharing. The standalone Vercel demo is maintained separately in [index.html](../index.html).

মূল PHP/MySQL সংস্করণটি এই ফোল্ডারে রাখা হবে। Vercel-এর জন্য তৈরি Frontend Demo আলাদাভাবে রাখা হয়েছে।

**Archive status:** The sanitized package has been prepared, but the ZIP has not yet been uploaded to this directory.

## Local setup / লোকালহোস্টে চালানোর নিয়ম

Once `Campus-Connect-Original-Localhost.zip` is available:

1. Extract the included `campus-connect` folder into XAMPP's `htdocs`.
2. Start Apache and MySQL.
3. Open `http://localhost/campus-connect/setup.php` and choose your own admin email and password. Configure the local database connection in `includes/config.php` if necessary.
4. Open `http://localhost/campus-connect/`. Disable the installer after setup.

ZIP ফাইল পাওয়া গেলে XAMPP-এর htdocs-এ ফোল্ডারটি রাখুন। Apache ও MySQL চালু করে setup.php থেকে নিজের অ্যাডমিন অ্যাকাউন্ট তৈরি করুন।

The sanitized package excludes private database records, existing uploads, fixed admin credentials, Git history and the accompanying report PDF. It retains the nine-table schema and a generic skills catalog. Intended for localhost development, not a production security audit.

[Live frontend demo](https://campus-connect-demo-orcin.vercel.app)
