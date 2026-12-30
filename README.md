# E-BBQ 2027 • Powered by Pictorial Shop

এই সংস্করণে Firebase Web Config যুক্ত আছে। Vercel-এ আলাদা environment variable লাগবে না। Firebase project e-bbq-b4357। আগের সাইটের অতিথিদের তথ্য এই ডেটাবেসে স্বয়ংক্রিয়ভাবে আসবে না।

## ১. Firebase

- Security → Authentication → Get started → Sign-in method → Anonymous → Enable → Save। আগে Authentication চালু থাকলে সরাসরি Sign-in method-এ যাও।
- Firestore → (default) → Rules। এই নতুন প্রজেক্টে অন্য অ্যাপ না থাকলে firestore.rules ফাইলের সম্পূর্ণ লেখা কপি করে Rules editor-এ বসিয়ে Publish করো। অন্য অ্যাপের নিয়ম থাকলে আগে সেগুলো সংরক্ষণ করে শুধু ebbq2027 ব্লকটি মিলিয়ে নাও।
- প্রথম এন্ট্রিতেই ebbq2027 collection তৈরি হবে। হাতে ডেটা দেওয়ার দরকার নেই। নাম ও শহর সবার জন্য উন্মুক্ত। একই ব্রাউজারের anonymous ID দিয়ে নিজের এন্ট্রি পরিবর্তন করা যাবে। ব্রাউজারের ডেটা মুছে ফেললে আগের আইডি হারাতে পারো। স্প্যাম বা একাধিক ব্রাউজারে একাধিক এন্ট্রি পুরোপুরি বন্ধ হবে না।

## ২. GitHub

ZIP extract করো। github.com থেকে নতুন private repository তৈরি করে uploading an existing file বা Add file → Upload files দিয়ে ভেতরের সব ফাইল ও ফোল্ডার একসঙ্গে ড্র্যাগ করো। ZIP আপলোড কোরো না। রুটে package.json, index.html, vercel.json, app, api ও public দেখা গেলে Commit changes চাপো।

## ৩. Vercel

Vercel-এ GitHub দিয়ে লগইন করে Add New → Project থেকে repo Import করো। Framework Vite, Root Directory ./, Build Command npm run build, Output Directory dist। Deploy চাপো। নতুন লিংকেই Firebase ব্যবহার হবে। কোনো service account key যোগ করবে না।

## ৪. পরীক্ষা

দুটি আলাদা ব্রাউজারে একই Vercel লিংক খোলো। প্রথমটিতে নাম ও শহর দিয়ে Join করো। দ্বিতীয়টিতে তালিকা আপডেট হয় কি না দেখো। প্রথম ব্রাউজার থেকে Edit করলে অতিথির সংখ্যা একই থাকবে। Music ও Pause পরীক্ষা করো। রাত ১১টার আগে এই পরীক্ষা শেষ করো। নিবন্ধন বন্ধ হওয়ার পরে নতুন এন্ট্রি হবে না।

সময় বাংলাদেশ অনুযায়ী। ৩১ ডিসেম্বর ২০২৬ রাত ১১টায় প্রবেশ বন্ধ, ১ জানুয়ারি ২০২৭ রাত ১২টা থেকে ১০ মিনিট আতশবাজি এবং ১২টা ২০ মিনিটে প্লেট। তারিখ বদলাতে app/page.tsx ও firestore.rules একসঙ্গে আপডেট করতে হবে। Vercel-এর api/event.js সময় দেয়। লোকাল npm run dev-এ ডিভাইসের সময় ব্যবহার হবে। npm install ও npm run build চালাতে Node 22.13+ ব্যবহার করো।
