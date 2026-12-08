# 🎫 Online Ticket Booking System | অনলাইন টিকিট বুকিং সিস্টেম

**Web Development + Database Management System Lab — Academic Group Project**

[![Live Demo](https://img.shields.io/badge/Live-Demo-2563eb)](https://online-ticket-booking-demo.vercel.app/)

| বিষয় | তথ্য |
| --- | --- |
| বিশ্ববিদ্যালয় | University of Liberal Arts Bangladesh (ULAB) |
| কোর্স ১ | Web Development — Nasir Sir |
| কোর্স ২ | Database Management System Lab (CSE 2302) — Jannatul Ferdous Ruma (Ruma Ma'am) |
| সেমিস্টার | 07 |
| প্রকল্পের সময় | সেপ্টেম্বর–নভেম্বর ২০২৫ |
| ভূমিকা | Group Leader & Main Developer — Istiaque Ahmed Rohit |
| মূল প্রযুক্তি | HTML, CSS, PHP, MySQL |
| বর্তমান অনলাইন ডেমো | HTML, CSS, Vanilla JavaScript, Vercel (V1.1) |

## ১. প্রজেক্টটি কেন তৈরি করা হয়েছে?

ULAB-এর Web Development ও Database Management System Lab, এই দুই কোর্সে শেখা বিষয়গুলো একটি বাস্তবধর্মী দলীয় প্রজেক্টে একসঙ্গে প্রয়োগ করার জন্য Online Ticket Booking System তৈরি করা হয়েছিল। Web Development কোর্সে নাসির স্যারের অধীনে ওয়েব ইন্টারফেস, ফর্ম এবং PHP-ভিত্তিক সার্ভার লজিকের অনুশীলন করা হয়। Database Lab-এ জান্নাতুল ফেরদৌস রুমা ম্যামের অধীনে relational database design, SQL, primary ও foreign key, ডেটার সম্পর্ক এবং CRUD operations প্রয়োগ করা হয়।

বাসের টিকিটের তথ্য, যাত্রার তারিখ, আসন, ভাড়া ও পেমেন্টের অবস্থা একটি ওয়েব অ্যাপ থেকে পরিচালনা করার ধারণাটি প্রজেক্টের ভিত্তি। মূল উদ্দেশ্য ছিল শেখা প্রযুক্তিগুলোকে একত্র করে একটি কার্যকর academic prototype তৈরি করা; এটি বাণিজ্যিক বুকিং সেবা নয়।

## ২. প্রজেক্টটি কীভাবে কাজ করে?

মূল একাডেমিক সংস্করণে PHP ও MySQL ব্যবহার করে login, dashboard, ticket management ও ticket edit page তৈরি করা হয়েছিল। সংরক্ষিত schema review অনুযায়ী User, Bus ও Ticket entity রয়েছে। Ticket-এর সঙ্গে User ও Bus-এর foreign key সম্পর্ক এবং বিস্তৃত schema-তে bus, journey date ও seat-এর unique constraint আছে। মূল সোর্স পুনরায় চালিয়ে যাচাই করা হয়নি।

Vercel-এ প্রকাশিত V1.1 ডেমোতে PHP/MySQL নির্ভরতা ও login সরিয়ে browser-based JavaScript ব্যবহার করা হয়েছে। মূল dashboard/edit form ও stylesheet থেকে আংশিক পুনর্গঠন করা হয়েছে; হোমপেজ পরে নতুন করে ডিজাইন করা হয়েছে। Ticket Management-এর সম্পূর্ণ মূল পেজ উদ্ধার করা যায়নি, তাই তা পুনর্গঠিত। বর্তমান ডেমোতে:

- নতুন ডেমো টিকিট তৈরি, তালিকা দেখা, সম্পাদনা ও মুছে ফেলা।
- আসন, যাত্রার তারিখ, ভাড়া ও simulated payment status প্রদর্শন।
- ইন্টারেক্টিভ Dashboard, session-based total/paid/pending counters এবং quick actions।
- মোবাইল উপযোগী লেআউট ও boarding pass illustration।

```mermaid
flowchart TD
 A[Dashboard] --> B[Manage Tickets]
 B --> C[Add fictional ticket]
 B --> D[View ticket list]
 D --> E[Edit or delete]
 C --> F[JavaScript session data]
 E --> F
 F --> G[Dashboard counters]
```

## ৩. নিজের কম্পিউটারে কীভাবে সেটআপ করবেন?

### Online demo

[Live Demo](https://online-ticket-booking-demo.vercel.app/) খুলুন। কোনো login, database বা account প্রয়োজন নেই। কেবল কাল্পনিক তথ্য দিয়ে পরীক্ষা করুন; phone field-এ DEMO-002-এর মতো নমুনা মান ব্যবহার করুন।

### Local setup

Git এবং একটি আধুনিক ওয়েব ব্রাউজার থাকলেই চলবে।

```bash
git clone https://github.com/istiaque-ahmed-2026/Projects-2026.git
cd Projects-2026/Online-Ticket-Booking-System
```

ফাইল ম্যানেজার থেকে index.html খুলুন, অথবা Python থাকলে:

```bash
python -m http.server 8000
```

তারপর browser-এ http://localhost:8000 খুলুন। Node.js, PHP বা MySQL ডেমোর জন্য প্রয়োজন নেই।

## ব্যবহৃত প্রযুক্তি

| প্রযুক্তি | উদ্দেশ্য |
| --- | --- |
| HTML, CSS | ওয়েব ইন্টারফেস ও responsive design |
| PHP | ঐতিহাসিক academic backend |
| MySQL | ঐতিহাসিক relational database |
| JavaScript | বর্তমান ডেমোর CRUD, navigation ও counters |
| Vercel | static demo deployment |

## সোর্স ও একাডেমিক ডকুমেন্টেশন

এই ফোল্ডারে প্রকাশিত V1.1 browser demo-এর HTML, CSS, JavaScript ও Vercel config আছে। মূল PHP/MySQL একাডেমিক আর্কাইভ আলাদা রাখা হয়েছে।

- [Academic source reviews](https://github.com/istiaque-ahmed-2026/University-Academic-Works/tree/main/Semester-07/CSE-2301-Database-Management-System/Group-Project)
- [Project requirements](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-07/CSE-2301-Database-Management-System/Group-Project/Ticket-and-Waste-Project-Requirements.md)
- [ER diagram review](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-07/CSE-2301-Database-Management-System/Group-Project/Ticket-Booking-ER-Diagram-Review.md)
- [Expanded SQL schema review](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-07/CSE-2301-Database-Management-System/Group-Project/Ticket-Booking-Expanded-Schema-Review.md)

মূল archive-এ থাকা ব্যক্তিগত রেকর্ড, credentials বা দলের অপ্রকাশিত উপকরণ এখানে প্রকাশ করা হয়নি। পূর্ণ final project report উদ্ধার নিশ্চিত নয়। এই ওয়েব অ্যাপটি OS Lab-এর পৃথক C++ Ticket Booking System নয়।

## যাচাই ও সীমাবদ্ধতা

- Vercel production deployment READY; পাঁচটি live web file-এর SHA-1 deployment source IDs-এর সঙ্গে মিলেছে। app.js ও home.js-এর Node syntax check সফল হয়েছে।
- সম্পূর্ণ browser end-to-end ও responsive visual testing এখনও করা হয়নি।
- Demo records কেবল চলতি browser session-এর memory-তে থাকে; refresh করলে reset হয়। কোনো real booking, payment, authentication, shared database বা cloud sync নেই।
- মূল database-এর seat uniqueness constraint ডেমোতে বাস্তব booking enforcement হিসেবে প্রয়োগ করা হয়নি।
- মূল শিক্ষকদের নাম ও দুই কোর্সের সমন্বিত প্রকল্পের তথ্য developer-এর দেওয়া। কোনো grading, endorsement বা course outcome দাবি করা হচ্ছে না।

## Developer / Academic contribution

**Istiaque Ahmed Rohit** — Group Leader & Main Developer, CSE, University of Liberal Arts Bangladesh (ULAB).

মূল কাজ দলীয় একাডেমিক প্রজেক্ট। [GitHub Profile](https://github.com/istiaque-ahmed-2026)
