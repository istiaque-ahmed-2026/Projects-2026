# 🏠 Ghorer Hisab | ঘরের হিসাব

**Shared Household Expense Calculator · যৌথ বাসার মাসিক খরচের হিসাব**

[Live Demo / সরাসরি ব্যবহার করুন](https://ghorer-hisab-demo.vercel.app)

## Overview / পরিচিতি

Ghorer Hisab helps four household members divide monthly shared expenses and calculate the total amount each person owes, including individual rent.

একই বাসায় থাকা চারজনের মাসিক যৌথ খরচ সমানভাবে ভাগ করা এবং প্রত্যেকের বাসাভাড়াসহ মোট প্রদেয় টাকা হিসাব করার ওয়েব অ্যাপ।

## Features / সুবিধাসমূহ

| English | বাংলা |
| --- | --- |
| Add, edit and delete expenses; record extra costs and notes | খরচ যোগ, সম্পাদনা, মুছে ফেলা ও অতিরিক্ত খরচের নোট |
| Automatic four-way expense split with rounding adjustment | চারজনের মধ্যে স্বয়ংক্রিয় খরচ ভাগ ও পয়সার সমন্বয় |
| Individual rent and total payable amount | ব্যক্তিগত বাসাভাড়া ও মোট প্রদেয় টাকা |
| Save and reopen monthly records; start a new month | মাসিক হিসাব সংরক্ষণ, পুরোনো হিসাব দেখা ও নতুন মাস শুরু |
| Download expense reports as PNG | হিসাবের রিপোর্ট PNG ছবি হিসেবে ডাউনলোড |
| Bengali interface and BDT currency | বাংলা ইন্টারফেস ও বাংলাদেশি টাকা |

## How it works / হিসাবের নিয়ম

- Shared expenses / যৌথ খরচ = Listed expenses + extra expenses
- Member share / একজনের ভাগ = Shared expenses ÷ 4 (with rounding adjustment)
- Individual total / ব্যক্তিগত মোট = Rent + allocated share
- Grand total / সর্বমোট = All rents + shared expenses

## Technology / প্রযুক্তি

React 19.2.6, JavaScript, HTML5, CSS3, Web Storage API, Canvas API, Vercel.

## Getting started / ব্যবহার

Open the live demo or download [index.html](index.html) and open it in a modern browser. Replace the sample values and save your monthly record. No build step or account is required.

লাইভ ডেমো অথবা HTML ফাইল ব্রাউজারে খুলুন। নমুনা তথ্য পরিবর্তন করে নিজের হিসাব লিখুন ও সেভ করুন।

## Data & limitations / তথ্য ও সীমাবদ্ধতা

The public build uses fictional member labels and sample expenses. Records stay in browser localStorage, without cloud sync or encryption. Clearing browser data may remove saved records. This is a standalone bundled HTML build, not the unbundled React source tree.

পাবলিক ডেমোতে নমুনা তথ্য রয়েছে। হিসাব ব্রাউজারে সংরক্ষিত হয়, ক্লাউডে সিঙ্ক বা এনক্রিপশন হয় না। ব্রাউজারের ডেটা মুছে ফেললে হিসাব হারাতে পারে।

## Developer

[Istiaque Ahmed Rohit](https://github.com/istiaque-ahmed-2026)
