# One Last Date 3.1

## কেন এই প্রজেক্ট?
একটি personalized New Year's Eve invitation-এর মাধ্যমে HTML, CSS ও JavaScript pointer animation অনুশীলন।

## কীভাবে কাজ করে?
নাম দিয়ে invitation খুললে Yes ও No দেখা যায়। মাউস কাছে এলে প্রকৃত No, thanks বাটনটি একবার viewport-এর নিরাপদ কোণে সরে, ৭০০ ms পরে মূল অবস্থানে ফিরে স্থির থাকে। বাটন ক্লিক করে প্রত্যাখ্যান করা যায়; touch এবং reduced-motion-এ পালায় না। ছোট viewport-এ নিরাপদ জায়গা না থাকলে বাটন স্থির থাকে। Reduced-motion preference সম্মান করা হয়। আলাদা game সরানো হয়েছে। পুরোনো game.html লিংক invitation-এ redirect করে। কোনো backend বা ব্যক্তিগত তথ্য সংগ্রহ নেই।

## Local setup
index.html ব্রাউজারে খুলুন অথবা এই ফোল্ডারে `python -m http.server 8000` চালান।

## Live demo
https://one-last-date-31.vercel.app/

## পরীক্ষা ও সীমাবদ্ধতা
JavaScript syntax এবং mocked DOM-এ viewport movement, return, repeat prevention ও decline click সফল। লাইভ ব্রাউজার/বাস্তব ফোনে এই সংস্করণ পরীক্ষা হয়নি। GitHub Pages সক্রিয় নয়।

## Source and license
Adapted from [Proposal Website Using AI](https://github.com/istahmedrohit11/Proposal-Website-Using-AI--3-). Original LICENSE retained.
