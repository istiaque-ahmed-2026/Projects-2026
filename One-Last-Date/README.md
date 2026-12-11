# One Last Date 2.9

## কেন এই প্রজেক্ট?
HTML, CSS ও JavaScript ব্যবহার করে একটি ছোট interactive frontend experiment তৈরি করা হয়েছে। এটি personalized New Year's Eve invitation এবং একটি আলাদা runaway-button game-এর সমন্বয়।

## কীভাবে কাজ করে?
- নাম দিয়ে invitation খোলা যায়। Yes ও No দুটোই কার্যকর।
- মূল পেজে Yes এবং একটি স্থির clickable No area। No-এর ভেতরের label ধারাবাহিকভাবে X/Y অক্ষে সরে; পুরো No area-তে ক্লিক করলে প্রত্যাখ্যান করা যায়। পৃথক game mode-এও animation আছে।
- উভয় পেজ একই requestAnimationFrame animation engine ব্যবহার করে। Desktop pointer এবং mobile touch support, screen boundary এবং reduced-motion preference বিবেচনা করা হয়েছে।
- Dark purple, rose gold ও champagne theme। কোনো backend বা ব্যক্তিগত তথ্য সংগ্রহ নেই।

## Local setup
index.html ব্রাউজারে খুলুন। প্রয়োজনে এই ফোল্ডারে `python -m http.server 8000` চালিয়ে http://localhost:8000 খুলুন। game.html থেকে game mode চালু হবে।

## Live demo
- [Invitation](https://one-last-date-31.vercel.app/)
- [Runaway Button Game](https://one-last-date-31.vercel.app/game.html)

## পরীক্ষা ও সীমাবদ্ধতা
স্থানীয় Chromium-এ DOM injection দিয়ে desktop movement, keyboard decline, game-এ ছয়টি ধারাবাহিক movement এবং mobile touch emulation পরীক্ষা সফল হয়েছে। বাস্তব মোবাইল বা লাইভ URL-এ end-to-end test করা হয়নি। Game route-এর স্থানীয় পরীক্ষায় game mode condition চালু করা হয়েছিল। GitHub Pages আলাদা করে সক্রিয় করতে হবে।

## Source and license
Adapted from [Proposal Website Using AI](https://github.com/istahmedrohit11/Proposal-Website-Using-AI--3-). Original LICENSE retained. See LICENSE.

## Version 2.6
অ্যানিমেশনের response interval ৩৫০ থেকে ১৬০ ms এবং interpolation factor ০.১৭ থেকে ০.৩৪ করা হয়েছে। Game mode-এ pointerdown তাৎক্ষণিক animation frame চালায়। মূল invitation-এ উভয় উত্তর কার্যকর; game mode-এ ক্লিকের কোনো উত্তর বা popup নেই। নতুন পরিবর্তনের JavaScript syntax যাচাই করা হয়েছে; live browser retest বাকি।

## Version 2.7
মূল invitation-এ প্রথম proximity movement তাৎক্ষণিক শুরু হয়; একই জায়গায় pointer স্থির থাকলে দ্বিতীয় movement ব্যয় হয় না। প্রত্যক্ষ press-এ animation থামে এবং No উত্তর কার্যকর থাকে। Game mode-এ সীমাহীন movement অপরিবর্তিত। JavaScript syntax ও mocked DOM interaction পরীক্ষা সফল; বাস্তব live browser পরীক্ষা হয়নি।

## Version 2.8
মূল পেজে পৃথক Catch me! game target যোগ করা হয়েছে। ১০০ ms response interval, ০.৪২ interpolation factor, সীমাহীন proximity movement ও তাৎক্ষণিক pointerdown animation। Yes ও No স্থির এবং কার্যকর। Mocked DOM-এ ১২টি mouse/touch press-এর movement test সফল; live browser test করা হয়নি। Reduced-motion preference সম্মান করা হয়।

## Version 2.9
মূল invitation থেকে Catch me! সরানো হয়েছে। No-এর দৃশ্যমান label দ্রুত এবং সীমাহীনভাবে সরে; পুরো outlined No area একটি কার্যকর decline button। Mocked DOM-এ ১২টি ধারাবাহিক movement ও decline click সফল হয়েছে। বাস্তব browser-এ এই সংস্করণের end-to-end test হয়নি।
