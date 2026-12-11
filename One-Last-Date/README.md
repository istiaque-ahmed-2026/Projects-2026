# One Last Date 3.3

## কেন এই প্রজেক্ট?
একটি personalized New Year's Eve invitation-এর মাধ্যমে HTML, CSS ও JavaScript interaction এবং animation অনুশীলন।

## কীভাবে কাজ করে?
নাম দিয়ে invitation খুললে Yes! ও No, thanks দেখা যায়। No, thanks-এর চারপাশে মাউস এলে লেখায় ৪২০ মিলিসেকেন্ডের ছোট CSS animation হয়। মাউস বাইরে নিয়ে পুনরায় আনলে animation আবার চলে। প্রকৃত clickable area স্থির এবং দুইটি উত্তরই কার্যকর। Keyboard focus, touch ও reduced-motion preference সম্মান করা হয়। কোনো আলাদা game নেই। পুরোনো game.html লিংক মূল invitation-এ redirect করে। কোনো backend বা ব্যক্তিগত তথ্য সংগ্রহ নেই।

## Local setup
index.html ব্রাউজারে খুলুন অথবা এই ফোল্ডারে `python -m http.server 8000` চালান।

## Live demo
https://one-last-date-31.vercel.app/

## পরীক্ষা ও সীমাবদ্ধতা
Chromium 144 ও Playwright-এ স্থানীয় HTML পরীক্ষা: তিনবার mouse proximity animation, স্থির hitbox, mouse decline, keyboard decline, Yes, emulated mobile touch, reduced motion এবং JavaScript runtime error পরীক্ষা সফল। প্রকৃত ফোন, Firefox ও Safari-তে পরীক্ষা হয়নি। GitHub Pages সক্রিয় নয়।

## Source and license
Adapted from [Proposal Website Using AI](https://github.com/istahmedrohit11/Proposal-Website-Using-AI--3-). Original LICENSE retained.
