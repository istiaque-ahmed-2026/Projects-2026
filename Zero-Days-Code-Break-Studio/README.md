# Zero Days Code — Break Studio V2.0

**YouTube Live-এর বিরতি পরিচালনার জন্য ব্রাউজারভিত্তিক স্টুডিও।**

[Live app](https://zero-days-code-break-studio.vercel.app) · [Broadcast view](https://zero-days-code-break-studio.vercel.app/broadcast.html) · [Changelog](CHANGELOG.md) · [Development roadmap](DEVELOPMENT-ROADMAP.md)

## ১. প্রজেক্টটি কেন তৈরি করা হয়েছে?

দীর্ঘ YouTube Live বা Study With Me সম্প্রচারের মাঝে বিরতি নেওয়ার সময় দর্শকদের জানানো প্রয়োজন কখন সম্প্রচার আবার শুরু হবে। বারবার হাতে সময় লিখে রাখা বা আলাদা কাউন্টডাউন ও ব্রডকাস্ট স্ক্রিন পরিচালনা করা অসুবিধাজনক।

Zero Days Code-এর মতো লাইভ সম্প্রচারে এই কাজ সহজ করার জন্য Break Studio তৈরি করা হয়েছে। স্ট্রিমার একটি কন্ট্রোল প্যানেল থেকে বিরতির সময়, বার্তা এবং ডিজাইন নির্ধারণ করতে পারেন। দর্শকদের জন্য আলাদা read-only স্ক্রিনে কাউন্টডাউন ও ফেরার সম্ভাব্য সময় দেখা যায়।

## ২. প্রজেক্টটি কীভাবে কাজ করে?

কন্ট্রোলার থেকে বিরতির সময়, মোড, ভাষা ও থিম নির্বাচন করে টাইমার শুরু করা হয়। Timer core নির্ধারিত শেষ সময় থেকে বর্তমান সময় বাদ দিয়ে অবশিষ্ট সময় হিসাব করে। ফলে পেজ রিফ্রেশ হলেও সংরক্ষিত deadline থেকে টাইমার পুনর্গঠন করা যায়। Asia/Dhaka সময় অনুযায়ী ঘড়ি প্রদর্শিত হয়।

কন্ট্রোলারের timer, branding ও design state একই origin ও browser storage ব্যবহারকারী broadcast tab-এ স্থানীয়ভাবে sync হয়। OBS-এর আলাদা browser profile বা নিজের অন্য ডিভাইসের জন্য ঐচ্ছিক private relay প্রয়োজন। শুধু পাবলিক static URL দিয়ে cross-device sync হয় না।

```mermaid
flowchart TD
    A[Controller: সময়, বার্তা ও থিম] --> B[Timer core: deadline হিসাব]
    B --> C[State ও স্থানীয় সেটিংস]
    C --> D[একই ব্রাউজারের Broadcast view]
    C --> E[ঐচ্ছিক private relay]
    E --> F[OBS read-only Broadcast view]
```

### প্রধান ফিচার

- ১২ ঘণ্টার AM/PM ঘড়ি, countdown, preset, pause/resume, সময় সমন্বয়, overtime ও প্রত্যাশিত ফেরার সময়।
- দশটি broadcast mode, বাংলা/ইংরেজি/মিশ্র বার্তা, ঐচ্ছিক channel avatar, QR code, featured video, তারিখযুক্ত statistics ও announcement।
- ছয়টি থিম, 16:9/9:16/transparent output ও আলাদা read-only broadcast screen।
- ঐচ্ছিক chime, এক মিনিটের reminder, স্থানীয় music, session history, CSV/JSON export এবং settings backup।
- Performance ও reduced-motion controls, keyboard shortcut, PWA manifest ও offline static shell।
- ঐচ্ছিক authenticated private relay; বিস্তারিত [Relay setup](RELAY-SETUP.md)।

## ৩. নিজের কম্পিউটারে কীভাবে সেটআপ করবেন?

### সাধারণ ব্যবহার

[Live app](https://zero-days-code-break-studio.vercel.app) খুলুন, সময়, বার্তা ও থিম নির্বাচন করে Start করুন। Output panel থেকে broadcast view খুলুন।

### লোকাল সেটআপ

প্রয়োজন: Git, আধুনিক ব্রাউজার এবং Python 3 অথবা অন্য static HTTP server। Build ও regression test-এর জন্য Node.js প্রয়োজন।

```bash
git clone https://github.com/istiaque-ahmed-2026/Projects-2026.git
cd Projects-2026/Zero-Days-Code-Break-Studio
python -m http.server 8000
```

সিস্টেম অনুযায়ী `python3` বা `py` ব্যবহার করতে পারেন। ব্রাউজারে `http://localhost:8000/` খুলুন। আলাদা broadcast tab-এর জন্য `http://localhost:8000/broadcast.html` ব্যবহার করুন। উভয় পেজ একই origin ও browser profile-এ রাখুন।

### OBS-এর জন্য ঐচ্ছিক লোকাল relay

Node.js ইনস্টল করে প্রজেক্ট ফোল্ডারে চালান:

```bash
node relay-server.cjs
```

ডিফল্টভাবে relay শুধু 127.0.0.1:8787-এ চলে। টার্মিনালে প্রদর্শিত controller URL নিজের ব্রাউজারে এবং read-only broadcast URL OBS Browser Source-এ ব্যবহার করুন। Controller URL/keys কখনো প্রকাশ করবেন না। নিজস্ব trusted private LAN-এ ফোন থেকে ব্যবহার করতে TLS প্রয়োজন; [Relay setup](RELAY-SETUP.md) অনুসরণ করুন। পাবলিক ইন্টারনেটে relay প্রকাশ করবেন না।

## ব্যবহৃত প্রযুক্তি

| প্রযুক্তি | উদ্দেশ্য |
| --- | --- |
| HTML, CSS, JavaScript | Controller ও broadcast UI |
| Web Storage API | স্থানীয় state, theme ও history |
| Web Audio API | ঐচ্ছিক chime |
| Service Worker, PWA | Static shell caching |
| Node.js | ঐচ্ছিক private relay ও build/test |
| Vercel | Static deployment |

## Build ও QA

- `node tests.cjs`: dependency-free regression assertions।
- `node relay-tests.cjs`: loopback HTTP authentication, origin, malformed schema, conflict, no-store ও public allowlist checks।
- `node build.cjs`: regression-gated static dist/ build; relay ও test source বাদ দেওয়া হয়।
- `node browser-tests.cjs`: Playwright ও browser binaries ইনস্টল থাকলে Chromium, Firefox ও WebKit tests।
- [আগের যাচাইকৃত CI run](https://github.com/istiaque-ahmed-2026/Projects-2026/actions/runs/47892855784): regression ও cross-browser jobs সফল; 61 assertions, syntax/inventory, loopback relay ও basic browser flows।
- Production deployment-এর পরীক্ষিত source commit: `cdfd15eb765a384c63c39e73332b4d296df48077`। পূর্বের release documentation অনুযায়ী Git push-এ automatic deployment চালু হয়নি।

## সীমাবদ্ধতা

Physical OBS capture, বাস্তব ফোনে private TLS setup, audio playback, PWA installation/offline behavior ও CPU/GPU benchmark target device-এ যাচাই করা হয়নি। আগের browser tests basic timer, theme, sync, reload ও width checks কভার করেছে; সব UI flow নয়। Channel statistics নির্দিষ্ট তারিখের snapshot। External media-তে ইন্টারনেট প্রয়োজন। Music ও observed analytics স্থানীয়। Relay session memory-তে থাকে, restart-এ reset হয়; এটি cloud service নয়। Offline cache relay বা external media অন্তর্ভুক্ত করে না।

## সংস্করণ সংরক্ষণ

V1.0 [break-studio-v1-preserved](https://github.com/istiaque-ahmed-2026/Projects-2026/tree/break-studio-v1-preserved/Zero-Days-Code-Break-Studio) branch-এ রয়েছে। Original Vercel deployment rollback-এর জন্য সংরক্ষিত।

## Developer

[Istiaque Ahmed Rohit](https://github.com/istiaque-ahmed-2026)
