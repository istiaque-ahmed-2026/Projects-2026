# 🏠 Ghorer Hisab | ঘরের হিসাব 2.0

**Shared Household Expense Calculator**

[Live App](https://ghorer-hisab-demo.vercel.app/) · [Version 2.0 release notes](RELEASE_2.0.md)

## ১. প্রজেক্টটি কেন তৈরি করা হয়েছে?

একই বাসায় চারজন থাকলে মাসের বাজার, বিদ্যুৎ, ইন্টারনেট ও অন্যান্য যৌথ খরচের হিসাব রাখা এবং সবার মধ্যে সমানভাবে ভাগ করা সময়সাপেক্ষ হতে পারে। তার সঙ্গে প্রত্যেকের আলাদা বাসাভাড়া যোগ করলে হাতে হিসাব করতে গিয়ে ভুলও হতে পারে।

ঘরের হিসাব তৈরি করা হয়েছে এই সমস্যার সমাধানের জন্য। এক জায়গায় যৌথ খরচ ও ব্যক্তিগত ভাড়া লিখলে অ্যাপ প্রত্যেকের প্রদেয় টাকা হিসাব করে দেয়। 2.0 সংস্করণে Google sign-in ও cloud সংরক্ষণ যুক্ত করা হয়েছে, যাতে একই অ্যাকাউন্টে মাসিক হিসাব পুনরায় পাওয়া যায়।

## ২. প্রজেক্টটি কীভাবে কাজ করে?

ব্যবহারকারী Google অ্যাকাউন্টে প্রবেশ করে মাস নির্বাচন করেন। খরচের তালিকা, অতিরিক্ত খরচ এবং চারজনের ব্যক্তিগত ভাড়া লিখলে অ্যাপ স্বয়ংক্রিয়ভাবে হিসাব করে।

- যৌথ খরচ = তালিকাভুক্ত খরচ + অতিরিক্ত খরচ।
- প্রত্যেকের যৌথ খরচের ভাগ = যৌথ খরচ ÷ ৪ (পয়সার রাউন্ডিং সমন্বয়সহ)।
- ব্যক্তির মোট প্রদেয় = ব্যক্তিগত ভাড়া + নির্ধারিত ভাগ।
- সর্বমোট = সবার ভাড়া + যৌথ খরচ।

উদাহরণ: যৌথ খরচ ৪,০০০ টাকা হলে প্রত্যেকের ভাগ ১,০০০ টাকা। কারও ভাড়া ৩,০০০ টাকা হলে তাঁর মোট প্রদেয় ৪,০০০ টাকা।

```mermaid
flowchart TD
    A[Google sign-in] --> B[অ্যাকাউন্টের মাসিক হিসাব লোড]
    B --> C[খরচ ও ভাড়া লিখুন]
    C --> D[চারজনের মধ্যে ভাগ ও মোট গণনা]
    D --> E[রিপোর্ট এবং ক্লাউডে সেভ]
```

Cloud adapter ব্যবহারকারীর পরিচয় যাচাই করে Supabase থেকে হিসাব লোড ও সেভ করে। Revision conflict হলে পুরোনো তথ্য দিয়ে নতুন তথ্য ওভাররাইট করা প্রতিরোধ করা হয়। JSON ইমপোর্টে বিদ্যমান মাস ওভাররাইট করা হয় না।

### প্রধান ফিচার

- খরচ যোগ, সম্পাদনা, মুছে ফেলা ও নোট।
- চারজনের যৌথ খরচ ভাগ এবং ব্যক্তিগত ভাড়া হিসাব।
- মাসিক হিসাব সেভ, পুরোনো মাস দেখা ও নতুন মাস শুরু।
- PNG রিপোর্ট, JSON ব্যাকআপ ও নিরাপদ ইমপোর্ট।
- বাংলা ইন্টারফেস ও বাংলাদেশি টাকা।
- Google sign-in, অ্যাকাউন্টভিত্তিক cloud sync ও revision conflict handling।

## ৩. নিজের কম্পিউটারে কীভাবে সেটআপ করবেন?

### সহজ পদ্ধতি: প্রকাশিত অ্যাপ

[Live App](https://ghorer-hisab-demo.vercel.app/) খুলে Google দিয়ে সাইন ইন করুন। বর্তমান 2.0 সংস্করণে cloud ব্যবহারের জন্য ইন্টারনেট প্রয়োজন।

### লোকাল ডেভেলপমেন্ট

প্রয়োজন: Git, আধুনিক ব্রাউজার এবং একটি static HTTP server (উদাহরণে Python 3)।

```bash
git clone https://github.com/istiaque-ahmed-2026/Projects-2026.git
cd Projects-2026/Ghorer-Hisab
python -m http.server 8000
```

Python-এর কমান্ড সিস্টেমভেদে `python3` বা Windows-এ `py` হতে পারে। ব্রাউজারে `http://localhost:8000/` খুলুন। index.html ও cloud.js একই ফোল্ডারে রাখতে হবে। শুধু HTML ফাইল ডাউনলোড করে খোলা 2.0-এর পূর্ণ cloud login চালানোর জন্য যথেষ্ট নয়।

নিজস্ব backend-এ চালাতে হলে:

1. আলাদা Supabase project তৈরি করুন; বিদ্যমান production ডেটাবেজে পরীক্ষামূলক পরিবর্তন করবেন না।
2. [migrations](supabase/migrations/) ফোল্ডারের SQL ফাইলগুলো ক্রমানুসারে প্রয়োগ করুন, তারপর [atomic_save.sql](supabase/phase04/atomic_save.sql) ও [sync_and_safe_import.sql](supabase/phase04/sync_and_safe_import.sql) পর্যালোচনা করে প্রয়োগ করুন। প্রকাশিত cloud.js-এর RPC signatures-এর সঙ্গে মিলিয়ে যাচাই করুন।
3. নিজের Supabase project URL ও publishable key দিয়ে cloud.js-এর client configuration পরিবর্তন করুন। service-role key বা অন্য গোপন credential frontend-এ রাখবেন না।
4. Supabase-এ Google provider সেটআপ করুন। Google OAuth client-এ নিজের Supabase callback URL এবং প্রয়োজনীয় origin কনফিগার করুন।
5. Supabase Authentication URL Configuration-এ সঠিক localhost URL, যেমন `http://localhost:8000/`, অনুমোদন করুন।
6. নতুন পরীক্ষামূলক অ্যাকাউন্ট ও কৃত্রিম রেকর্ড দিয়ে login, save, refresh, backup এবং import যাচাই করুন।

এই নির্দেশনা source ও release notes অনুযায়ী প্রস্তুত; নতুন Supabase project-এ সম্পূর্ণ সেটআপ এই README আপডেটে চালিয়ে পরীক্ষা করা হয়নি।

## ব্যবহৃত প্রযুক্তি

| প্রযুক্তি | উদ্দেশ্য |
| --- | --- |
| React 19.2.6, JavaScript | হিসাব ও ইন্টারফেস |
| HTML5, CSS3, Canvas API | লেআউট ও PNG রিপোর্ট |
| Supabase, PostgreSQL, RLS | অ্যাকাউন্টভিত্তিক cloud records |
| Google OAuth | সাইন ইন |
| Web Storage API | পুরোনো সংস্করণের স্থানীয় তথ্য |
| Vercel | ডেপ্লয়মেন্ট |

## তথ্য সংরক্ষণ, সীমাবদ্ধতা ও সংস্করণ

- 2.0-এর cloud records অ্যাকাউন্টভিত্তিক; পূর্ণ offline auto-retry বা durable offline queue নেই।
- JSON ব্যাকআপ ব্যক্তিগত তথ্য ধারণ করতে পারে; কখনো পাবলিক রিপোজিটরিতে commit করবেন না।
- V1-এর স্থানীয় তথ্য মুছবেন না। আগে ব্যাকআপ নিয়ে শুধু অনুপস্থিত মাসগুলো import করুন। [Release notes](RELEASE_2.0.md) অনুসরণ করুন।
- আগের release report অনুযায়ী SQL regression ও asset delivery যাচাই করা হয়েছিল; বাস্তব দ্বিতীয় Google account ও সর্বশেষ browser build-এর পূর্ণ end-to-end পরীক্ষা বাকি। কোনো পূর্ণ নিরাপত্তা সার্টিফিকেশন দাবি করা হচ্ছে না।
- এটি bundled HTML build; unbundled React source tree নয়।
- V1.0 [rollback branch](https://github.com/istiaque-ahmed-2026/Projects-2026/tree/ghorer-hisab-v1-rollback/Ghorer-Hisab)-এ সংরক্ষিত। Preview documentation ঐতিহাসিক, বর্তমান production status-এর জন্য release notes দেখুন।

## Developer

[Istiaque Ahmed Rohit](https://github.com/istiaque-ahmed-2026)
