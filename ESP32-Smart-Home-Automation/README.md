# ESP32 Smart Home Automation System

**Academic group project | CSE 3102 — Microprocessor and Microcontroller Lab | University of Liberal Arts Bangladesh (ULAB)**

**Status:** Academic prototype built by the group, as confirmed by a team member in December 2026. This repository is a documentation-based retrospective, not a release of the original firmware. The available presentation records describe design intentions; individual feature completion and performance are not independently verified.

## ১. কেন এই প্রজেক্ট?

বৃষ্টি বা বাড়ির আশপাশে পানি জমার মতো পরিস্থিতিতে পরিবেশের পরিবর্তন শনাক্ত করে স্বয়ংক্রিয় প্রতিক্রিয়া ও স্থানীয় সতর্কবার্তা দেওয়ার ধারণা নিয়ে আমাদের একাডেমিক গ্রুপ প্রজেক্টটি তৈরি করা হয়েছিল। ESP32 ব্যবহার করে সেন্সর, নিয়ন্ত্রণ ব্যবস্থা এবং অটোমেশনের সমন্বয় বোঝাই ছিল এর শিক্ষামূলক উদ্দেশ্য।

## ২. কীভাবে কাজ করার জন্য ডিজাইন করা হয়েছিল?

| Design module | উদ্দেশ্য |
| --- | --- |
| Environmental sensing | বৃষ্টি ও পানি জমার অবস্থা পর্যবেক্ষণ |
| ESP32 controller | সেন্সর থেকে প্রাপ্ত তথ্যের ভিত্তিতে সিদ্ধান্ত গ্রহণ |
| Door/window model | প্রোটোটাইপে স্বয়ংক্রিয় অবস্থান পরিবর্তনের ধারণা |
| Local alert | পরিবেশগত অবস্থার পরিবর্তনে সতর্কবার্তা |
| Remote monitoring / RFID | সম্প্রসারিত প্রেজেন্টেশনে প্রস্তাবিত; বাস্তবায়ন নিশ্চিত নয় |

### Conceptual architecture

```mermaid
flowchart LR
    A[Rain and water sensing concept] --> B[ESP32 decision logic]
    B --> C[Model automation response]
    B --> D[Local alert concept]
    B -. Proposed extension .-> E[Remote monitoring]
```

চিত্রটি রিপোর্ট থেকে নতুন করে তৈরি করা ধারণাগত মডেল, মূল সার্কিট বা firmware নয়।

## ৩. Technologies & learning outcomes

- ESP32 microcontroller
- Embedded systems and sensor-based decision logic
- IoT architecture concepts
- Automation and alert-system design
- Academic group collaboration

## ৪. Local setup / পুনরায় চালানোর অবস্থা

মূল firmware, circuit files ও hardware demo video বর্তমানে এই repository-তে নেই। তাই এখন স্থানীয়ভাবে চালানোর নির্দেশনা বা কার্যকর live demo দেওয়া সম্ভব নয়। মূল কোড ফিরে পাওয়া গেলে দলের অনুমতি, source review এবং উপযুক্ত তত্ত্বাবধানে পরীক্ষার পরে আলাদা সংস্করণ প্রকাশ করা যাবে।

এই প্রকল্পটি শ্রেণিকক্ষের prototype হিসেবে নথিভুক্ত; বাস্তব বাড়ির নিরাপত্তা, বন্যা প্রতিরোধ বা প্রবেশ নিয়ন্ত্রণের জন্য যাচাইকৃত ব্যবস্থা নয়।

## ৫. Academic evidence & attribution

- [Rain and water detection — academic presentation overview](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-08/Microprocessor-and-Microcontroller/Group-Projects/CSE3102-Smart-Home-Rain-Water-Overview.md)
- [RFID and IoT extension — alternative design overview](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-08/Microprocessor-and-Microcontroller/Group-Projects/CSE3102-Smart-Home-RFID-Extended-Overview.md)
- [Evidence and limitations](docs/EVIDENCE.md)

Semester 08 archive placement is provisional. Group work is credited collectively; individual roles are not reconstructed without records. Original slides, images and source code have not been republished. No measured accuracy, reliability or energy savings are claimed.

[Back to Projects-2026](../README.md)
