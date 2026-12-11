# One Last Date 3.4

## কেন এই প্রজেক্ট?
HTML, CSS ও JavaScript দিয়ে personalized New Year's Eve invitation এবং playful animation অনুশীলন।

## কীভাবে কাজ করে?
নাম দিলে invitation দেখা যায়। ডেস্কটপে No, thanks-এর কাছে মাউস এলে একবার বাটনটি স্ক্রিনের খালি জায়গায় সরে, ৭২০ মিলিসেকেন্ডে ফিরে আসে। পর্যাপ্ত খালি জায়গা না থাকলে মুভমেন্ট হয় না। স্থির Decline invitation বাটন সবসময় কাজ করে। মূল No, thanks, Yes, keyboard এবং mobile touch-ও কার্যকর। Reduced motion সম্মান করা হয়। কোনো আলাদা game নেই। পুরোনো game.html মূল পেজে redirect করে। কোনো backend বা ব্যক্তিগত তথ্য সংগ্রহ নেই।

## Local setup
index.html ব্রাউজারে খুলুন অথবা এই ফোল্ডারে `python -m http.server 8000` চালান।

## Live demo
https://one-last-date-31.vercel.app/

## পরীক্ষা ও সীমাবদ্ধতা
Chromium 144-এ Playwright দিয়ে স্থানীয় HTML পরীক্ষা: ডেস্কটপে ৬৫৬.২ পিক্সেল মুভমেন্ট, স্থির decline, ফিরে আসা, মূল No, চলমান অবস্থায় decline, Yes, emulated mobile tap, reduced motion, keyboard এবং runtime error পরীক্ষা সফল। বাস্তব মোবাইল, Firefox, Safari ও লাইভ URL-এ browser interaction পরীক্ষা হয়নি।

## Source and license
Adapted from [Proposal Website Using AI](https://github.com/istahmedrohit11/Proposal-Website-Using-AI--3-). Original LICENSE retained.
