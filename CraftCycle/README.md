# ♻️ CraftCycle | ক্রাফটসাইকেল

**Java OOP Academic Group Project — Craft & Second-Hand Goods Marketplace**

[![Live Demo](https://img.shields.io/badge/Live-Demo-2563eb)](https://craftcycle-java-demo.vercel.app/)

| বিষয় | তথ্য |
| --- | --- |
| বিশ্ববিদ্যালয় | University of Liberal Arts Bangladesh (ULAB) |
| কোর্স | CSE 2200 — Design Project I (DP1) |
| সেমিস্টার | 06 |
| প্রকল্পের ধরন | Academic group project |
| মূল প্রযুক্তি | Java, Object-Oriented Programming |
| GUI | Java Swing |
| IDE | NetBeans |
| Browser demo | CheerpJ + Vercel |

## ১. প্রজেক্টটি কেন তৈরি করা হয়েছে?

Design Project I কোর্সে Java শেখার পর বাস্তবধর্মী একটি সফটওয়্যার তৈরি করে OOP-এর চারটি মূল ধারণা (Encapsulation, Inheritance, Polymorphism ও Abstraction) অনুশীলন করাই ছিল প্রধান একাডেমিক উদ্দেশ্য। Java মূল প্রোগ্রামিং ভাষা; Swing ব্যবহৃত হয়েছে ব্যবহারকারী ইন্টারফেস তৈরির জন্য।

CraftCycle দলীয় প্রজেক্টে হস্তশিল্প ও ব্যবহৃত পণ্যের একটি marketplace prototype তৈরি করা হয়। ছোট বিক্রেতা পণ্য প্রদর্শন করতে পারবেন, ক্রেতা পণ্য খুঁজতে ও কার্টে রাখতে পারবেন। পুনর্ব্যবহার ও circular consumption ছিল প্রকল্পের ধারণাগত সামাজিক লক্ষ্য; বাস্তব পরিবেশগত প্রভাব পরিমাপ করা হয়নি।

## ২. প্রজেক্টটি কীভাবে কাজ করে?

মূল Java Swing অ্যাপ্লিকেশনে MainUI থেকে পণ্য দেখা, সার্চ করা এবং কার্টে যোগ করা যায়। আলাদা Buyer, Seller ও Admin login screens, SignupPage, BecomeSellerPage, ProductUploadPage ও HelpPage আছে। Swing event listener ব্যবহারকারীর বাটন ক্লিক পরিচালনা করে; স্থানীয় text files থেকে প্রোটোটাইপের তথ্য পড়া ও লেখা হয়।

অনলাইন Classic Bangladesh Edition-এ মূল নীল হেডার, লোগো, বাটনের ক্রম ও তিন কলামের Swing বিন্যাস বজায় রেখে উন্নত করা হয়েছে। ছয়টি বাংলাদেশি নমুনা পণ্যের বাংলা নাম, ছবি ও দাম, বাংলা/ইংরেজি সার্চ, ডেমো নিবন্ধন ও লগইন, বিক্রেতার নমুনা পণ্য যোগ, কার্ট এবং পরীক্ষামূলক অর্ডারের ব্যবস্থা রয়েছে।

```mermaid
flowchart TD
 A[Java Swing MainUI] --> B[পণ্য দেখা ও সার্চ]
 A --> C[Login বা Sign Up]
 B --> D[কার্ট ও ডেমো অর্ডার]
 C --> E[Buyer]
 C --> F[Seller]
 C --> G[Admin]
 F --> H[নমুনা পণ্য যোগ]
 G --> I[স্থানীয় ডেমো তথ্য দেখা]
 H --> B
```

### Java এবং OOP-এর চারটি Pillar

| Pillar | সোর্সভিত্তিক উদাহরণ ও সীমা |
| --- | --- |
| Encapsulation | MainUI-এর private cart, products ও GUI fields; methods দিয়ে কাজ পরিচালনা। |
| Inheritance | MainUI, BuyerLoginPage, SellerLoginPage ও অন্য JFrame subclasses। |
| Polymorphism | DocumentListener-এর insertUpdate, removeUpdate, changedUpdate overriding এবং Swing listener callbacks। |
| Abstraction | Swing ও listener interfaces-এর abstraction ব্যবহার; আলাদা screen ও method দিয়ে কাজ ভাগ করা। নিজস্ব domain abstract class/interface-এর বিস্তৃত প্রয়োগ মূল সোর্সে প্রতিষ্ঠিত নয়। |

চারটি pillar শেখা ও প্রয়োগ প্রকল্পের একাডেমিক লক্ষ্য। এটি চারটি pillar-এর পূর্ণাঙ্গ স্বাধীন design audit পাস করেছে, এমন দাবি করা হচ্ছে না।

### বাংলাদেশি ডেমো ক্যাটালগ

| পণ্য | নমুনা দাম (BDT) |
| --- | ---: |
| বাঁশের ঝুড়ি | 350 |
| মাটির পাত্র | 450 |
| পাটের ব্যাগ | 550 |
| নকশিকাঁথা | 1250 |
| জামদানি কাপড় | 2800 |
| শীতল পাটি | 850 |

এগুলো বাস্তব বিক্রয়মূল্য নয়। [ছবির উৎস ও লাইসেন্স](https://craftcycle-java-demo.vercel.app/photo-credits.txt)।

## ৩. নিজের কম্পিউটারে কীভাবে সেটআপ করবেন?

### অনলাইনে ডেমো

[Live Demo](https://craftcycle-java-demo.vercel.app/) খুলে Launch Java application চাপুন। ডেস্কটপ ব্রাউজার প্রস্তাবিত। CheerpJ রানটাইম ব্রাউজারে Java Swing JAR চালায়; আলাদা Java ইনস্টল করার প্রয়োজন হয় না। ডেমো অ্যাকাউন্টের নমুনা তথ্য ওয়েবপেজেই আছে।

### ঐতিহাসিক Java source স্থানীয়ভাবে চালানো

এই ফোল্ডারের Original-Java-Swing অংশে বিশ্ববিদ্যালয়ের প্রকাশিত source-review সংস্করণের Java, NetBeans form ও build configuration সংরক্ষিত হয়েছে। এটি অনলাইন অভিযোজিত সংস্করণের হুবহু সোর্স নয়।

প্রয়োজন: Git, JDK 21, desktop GUI সমর্থিত কম্পিউটার।

```bash
git clone https://github.com/istiaque-ahmed-2026/Projects-2026.git
cd Projects-2026/CraftCycle/Original-Java-Swing
mkdir -p out
javac -encoding UTF-8 -d out src/com/craftcycle/*.java
java -cp out com.craftcycle.MainUI
```

Windows PowerShell:

```powershell
git clone https://github.com/istiaque-ahmed-2026/Projects-2026.git
cd Projects-2026/CraftCycle/Original-Java-Swing
$files = Get-ChildItem src/com/craftcycle -Filter *.java | ForEach-Object { $_.FullName }
javac -encoding UTF-8 -d out $files
java -cp out com.craftcycle.MainUI
```

NetBeans-এ Open Project দিয়ে Original-Java-Swing ফোল্ডার খুলুন। ঐতিহাসিক Ant configuration Java 23 এবং স্থানীয় library reference চায়, তাই missing library resolve করতে হতে পারে। NetBeans/Ant build পুনরায় পরীক্ষা করা হয়নি।

### সোর্স ও ডেপ্লয়মেন্ট

- [Original-Java-Swing](./Original-Java-Swing/): প্রকাশিত একাডেমিক সোর্স ও form files।
- [Browser-Live-Demo](./Browser-Live-Demo/): অনলাইন সংস্করণের build ও test record, সরাসরি JAR ও credits link।
- [সর্বশেষ Browser Demo-এর পূর্ণ সোর্স ZIP](./Browser-Live-Demo/craftcycle-browser-source.zip): production deployment-এর ২৩টি source file, byte-level SHA-1 মিলিয়ে সংরক্ষিত।
- [Academic source archive](https://github.com/istiaque-ahmed-2026/University-Academic-Works/tree/main/Semester-06/CSE-2200-Design-Project-I/CraftCycle-Source-Review/): অপরিবর্তিত মূল একাডেমিক সংগ্রহ।
- [Group report overview](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-06/CSE-2200-Design-Project-I/Group-Project/CraftCycle-Group-Report-Overview.txt): মূল রিপোর্টের প্রকাশিত সারসংক্ষেপ।

## ব্যবহৃত প্রযুক্তি

| প্রযুক্তি | উদ্দেশ্য |
| --- | --- |
| Java | মূল প্রোগ্রাম লজিক ও OOP |
| Java Swing | Desktop GUI |
| NetBeans / Ant | ঐতিহাসিক development environment |
| Local text files | বিচ্ছিন্ন প্রোটোটাইপ ডেটা |
| CheerpJ | ব্রাউজারে Java runtime |
| Vercel | Browser demo hosting |

## যাচাই ও সীমাবদ্ধতা

- ঐতিহাসিক ১০টি Java সোর্স পূর্বে JDK 21 দিয়ে কম্পাইল হয়েছে। এই প্রকাশনায় নতুন করে GUI বা NetBeans build চালানো হয়নি।
- সর্বশেষ Vercel deployment READY, HTTP 200; JDK 21 build, ছয়টি ছবির যাচাই, registration, role login, product save ও headless layout smoke tests সফল।
- ব্রাউজারে সব Swing বাটন, বাংলা rendering ও পূর্ণ কার্যপ্রবাহের স্বাধীন end-to-end পরীক্ষা সম্পন্ন হয়নি।
- কোনো বাস্তব payment, production authentication, shared server database বা cloud synchronization নেই। ডেমোতে কেবল কাল্পনিক তথ্য ব্যবহার করুন।
- মূল source review স্থানীয় plaintext password ব্যবহারের ঐতিহাসিক প্রোটোটাইপ; production service হিসেবে ব্যবহার করা যাবে না।
- অনলাইন অভিযোজিত সোর্সের ২৩টি ফাইল আলাদা ZIP-এ সংরক্ষিত। Vercel deployment file digest ও ZIP-এর SHA-256 যাচাই করা হয়েছে; মূল academic source আলাদা রাখা হয়েছে।
- দলের প্রকাশিত source review-এর attribution বজায় রাখা হয়েছে; কোনো নতুন সাধারণ redistribution license দাবি করা হয়নি।

## Developer / Academic contribution

**Istiaque Ahmed Rohit** — CSE, University of Liberal Arts Bangladesh (ULAB), CraftCycle academic project team member.

মূল কাজ CraftCycle দলের সম্মিলিত একাডেমিক প্রজেক্ট। [GitHub Profile](https://github.com/istiaque-ahmed-2026)
