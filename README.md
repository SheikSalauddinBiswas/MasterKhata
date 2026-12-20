# MasterKhata 📱

**মোবাইল/গ্যাজেট দোকানের ইনভেন্টরি ও হিসাবের অ্যাপ** — a mobile-first inventory & accounts web app for mobile/gadget shops.

কোন প্রোডাক্ট আসলো, কোনটা গেলো, কোথা থেকে টাকা আসলো আর কোথায় খরচ হলো — সব হিসাব এক জায়গায়। পরে এটাকে মোবাইল অ্যাপে নেওয়ার পরিকল্পনা আছে, তাই ডিজাইন পুরোপুরি মোবাইল-ফার্স্ট।

Track products coming in and going out, money coming in and being spent — all in one place. Designed mobile-first, with a mobile app planned later.

## Features / ফিচার

- **বাংলা / English** — অ্যাপ **default English**-এ খুলবে; ছোট আইকন বাটনে ভাষা বদলান (animated), বদলানো পছন্দ সেভ থাকে
- **Day / Night mode** — অ্যাপ **default Light (Day) mode**-এ খুলবে; সূর্য/চাঁদ আইকন বাটন, animated transition, বদলানো পছন্দ সেভ থাকে
- **Font** — পুরো অ্যাপে standard সুন্দর font: বাংলা **Hind Siliguri**, English **Inter** (Google Fonts, অফলাইনে system font fallback)
- **দুই ধাপের স্টক (Two-step stock)**
  1. **মডেল প্যানেল:** আগে মডেল/ভেরিয়েন্ট এন্ট্রি — যেমন `iPhone 16 Pro Max · 256GB · USA` আর অন্য স্টোরেজ/ভেরিয়েন্ট আলাদা এন্ট্রি
  2. **স্টকে তোলা:** মডেলের ঘরটা প্রথমে **খালি (placeholder)** থাকে — নাম লিখে সার্চ করে বা arrow চাপ দিয়ে পুরো list থেকে মডেল সিলেক্ট করতে হয় (মডেল না বেছে সেভ হবে না; stock edit-এ আগের মডেল বসানো থাকে), তারপর সেভ করলেই স্টকে যোগ। **বাধ্যতামূলক (required): IMEI, supplier-এর নাম, buying price, আর payment মাধ্যম (cash নাকি কোন ব্যাংক)** — কোনোটা না দিলে validation message দেখিয়ে স্টক add আটকে দেবে। Supplier ঘরে **নাম বা মোবাইল নম্বর লিখে সার্চ** করা যাবে, পাশের **arrow (⌄) বাটনে** চাপ দিলে পুরো supplier list খুলবে; নতুন নাম লিখলেও চলবে (নতুন supplier যোগ হবে)। **Selling price সবসময় buying price-এর চেয়ে বেশি হতেই হবে** — কম বা সমান হলে stock add/edit আটকে যাবে। **Payment auto-calculate** হয় (sell-এর মতো): কেনা দাম ১০ টাকা হলে cash select করলেই amount-এ auto ১০ বসবে, overwrite করে ৫ লিখলে নিচে **লাল রঙে বাকি ৫** দেখাবে, নতুন payment row-তে bank select করলে **বাকি ৫ auto suggest** হবে, সেটা ৩ করলে পরের bank row-তে **বাকি ২** আসবে — নিজে calculate করতে হবে না (multi-IMEI-তে মোট = কেনা দাম × IMEI সংখ্যা)। কেনা দামের বেশি দেওয়া যাবে না। সব মিলিয়ে কম দিলে (যেমন ৮ টাকা দিয়ে ২ টাকা বাকি) save-এর সময় **জিজ্ঞেস করবে বাকিটা supplier-এর কাছে due থাকবে কিনা** — Yes দিলে due supplier-এর নামে record থাকবে (supplier report ও purchase report-এ paid/due আলাদা দেখা যাবে), cash/bank থেকে শুধু পরিশোধ করা টাকাটাই কাটবে; No দিলে payment ঠিক করতে ফিরে যাবে
- **ব্র্যান্ড, RAM, স্টোরেজ, কালার ও ভেরিয়েন্ট অপশন প্যানেল** — ব্র্যান্ড (`Apple, Samsung, Xiaomi…`), RAM (`4GB, 6GB, 8GB, 12GB, 16GB`), স্টোরেজ (`32GB, 64GB, 128GB…`), কালার ও ভেরিয়েন্ট (`USA, Global, China, India…`) একবার সেভ করে রাখুন, পরে প্রোডাক্ট এন্ট্রিতে ড্রপডাউন থেকে সিলেক্ট করুন; বারবার লিখতে হবে না
- **সব Dropdown-এ Search** — Brand, RAM, Storage, Color, Variant, Model, Bank, Expense Head, Payment মাধ্যমসহ **সব dropdown-এই** placeholder-এ লিখে search/filter করা যাবে; পুরো list খুলবে শুধু পাশের **arrow (⌄) বাটনে** click করলে। নতুন Brand/RAM/Storage/Color/Variant বা Expense Head লিখে সেভ করলে নতুন অপশন হিসেবে যোগ হয়ে যাবে। নতুন মডেল ফর্মের **Done বাটন premium purple**
- **Sold ও Re-buy** — মোবাইল sell হলে সেটা auto current stock থেকে সরে **Sell-এর Sales History**-তে (IMEI-সহ) দেখাবে। একই IMEI স্টকে duplicate কখনো হবে না, duplicate মডেলও warning দিয়ে আটকাবে। Sell হয়ে যাওয়া মোবাইল আবার কিনতে গেলে stock add-এর সময় **alert আসবে (কবে, কার কাছে sell হয়েছিল)** এবং **Re-buy tick** না দিলে stock add হবে না; tick দিলে Re-buy tag-সহ স্টকে উঠবে
- **পর পর মডেল এন্ট্রি** — নতুন মডেল সেভ করলে শুধু popup আসবে, ফর্ম data-সহ খোলা থাকবে; storage/RAM/color বদলে আবার সেভ করে ২–৩টা মডেল একসাথে বানানো যাবে (একই মডেল দুইবার সেভ হবে না), শেষ হলে **Done** চাপুন
- **Quick Access ও Global Search** — Home-এ **Quick Access**-এর প্রথমেই সার্চ: supplier, customer, stock, model, দাম, SKU সব সার্চ করা যায়; **IMEI-এর শেষ ৪/৫টা digit** লিখলেই সেই device-এর stock data (পুরো IMEI, কেনা/বিক্রির দাম, supplier, তারিখ) পাওয়া যাবে, tap করলে বিস্তারিত খুলবে। সার্চ বক্সের **ভিতরে ডান পাশে scan বাটন** আছে — চাপলেই ক্যামেরা খুলবে, IMEI scan করলেই ওই মোবাইলের stock বিস্তারিত সরাসরি খুলবে (মেমোর barcode scan করলে authentic মেমো খুলবে), তাই দ্রুত IMEI check করা যায়। স্টাফ মোডে সার্চে শুধু stock/model/IMEI/বিক্রির দাম দেখা যাবে
- **মডেল এডিট** — যোগ করা মোবাইল/মডেল পরে এডিট করা যাবে (আগের তথ্যসহ ফর্ম খুলবে)
- **IMEI + SKU ও Multi-IMEI স্টক** — স্টক এন্ট্রিতে IMEI ঘর আছে: ম্যানুয়ালি লিখুন অথবা পাশের **ক্যামেরা আইকনে** চাপ দিয়ে মোবাইলের বাক্সের **বারকোড স্ক্যান** করে IMEI নিন (ব্রাউজারের BarcodeDetector সাপোর্ট থাকলে; না থাকলে ম্যানুয়ালি লিখতে বলবে)। একই মডেলের একাধিক মোবাইল হলে IMEI লিখে/স্ক্যান করে **+ আইকনে** চাপ দিলে IMEI লিস্টে (chip আকারে, × দিয়ে বাদ দেওয়া যায়) যোগ হবে; ক্যামেরা দিয়ে স্ক্যান করলে **একটা IMEI স্ক্যান হলেই ক্যামেরা বন্ধ হয়ে যাবে**, যাতে কোন IMEI-টা স্ক্যান হলো chip আকারে দেখা যায় — পরের IMEI-র জন্য আবার ক্যামেরা খুলে স্ক্যান করুন (একইভাবে Sell-এও একটা স্ক্যান হলেই ক্যামেরা বন্ধ হয়ে ওই unit select হবে)। প্রতিটি IMEI যোগ হলে **vibration** হবে, আর সব scanner-এই (stock-in, Sell IMEI, edit-stock, memo barcode verify, Quick Access) ক্যামেরা **~2× zoom** করা থাকে (ক্যামেরা support করলে hardware zoom, না হলে digital zoom; high-resolution stream) আর scan area হলো মাঝখানে একটা **চওড়া চিকন (thin) strip** — ছোট বারকোডও strip-এর ভিতরে সোজা করে ধরলেই সহজে স্ক্যান হবে, স্ক্যান শুধু ওই **strip-এর ভিতরের** বারকোডেই হবে (বাইরের extra বারকোড স্ক্যান হবে না)। **Autofocus** নিজে নিজে sharp রাখবে; live scan-এ কষ্ট হলে scanner-এর **Stock camera** বাটনে চাপ দিলে ফোনের **নিজের camera app** খুলবে (capture photo) — ছবি তুললেই app ছবি থেকে barcode পড়ে নেবে (native detector + built-in Code 128/Code 39/EAN decoder, centre crop/rotation/contrast variant সহ), তাই printed memo-র barcode-ও stock camera-র sharp autofocus দিয়ে scan করা যাবে; ছবি থেকে পড়া না গেলে কাছে থেকে সোজা করে আবার ছবি তুলতে বলবে, manual entry-ও থাকবে। Stock camera সব scan জায়গাতেই আছে (stock-in, Sell IMEI, edit-stock, Check authenticity, Search sale, Quick Access), আর live scanner browser-এ support না করলেও Stock camera দিয়ে scan হবে; ঝাপসা লাগলে বারকোডের উপর **tap করলেই focus** নেবে (autofocus না থাকা ফোনে ফোনটা একটু পিছনে সরিয়ে ধরতে বলবে)। সেভ করলে সব IMEI একসাথে আলাদা আলাদা স্টক item হিসেবে যোগ হবে — কেনা দাম প্রতি পিস, মোট খরচ = কেনা দাম × IMEI সংখ্যা, payment মোট অনুযায়ী auto-calculate/suggest হবে, কম দিলে supplier due রাখা যাবে (save-এ জিজ্ঞেস করবে)। একই IMEI দুইবার বা স্টকে থাকা IMEI আবার যোগ করা যাবে না — duplicate IMEI পেলে screen-এ **"Duplicate IMEI / IMEI already exists" popup** আসবে (IMEI নম্বরসহ), OK না চাপলে যাবে না; scan-এর সময় duplicate হলে ক্যামেরা বন্ধ হয়ে popup আসবে, OK চেপে আবার ক্যামেরা খুলে পরেরটা scan করা যাবে। SKU কোড, কেনা দাম ও বিক্রির দামও স্টক এন্ট্রিতে থাকে, IMEI/SKU স্টক লিস্টে দেখা যায়
- **ক্যাশ ও ব্যাংক** — ক্যাশের পরিমাণ ম্যানুয়ালি সেট করুন; ব্যাংকের নাম আগে যোগ করে পরে ড্রপডাউন থেকে ব্যাংক সিলেক্ট করে ব্যালেন্স বসান
- **সাপ্লায়ার** — সাপ্লায়ার যোগ করলে তিনি শুধু সাপ্লায়ার হিসেবেই যোগ হবেন; কেনার সময় সার্চ করে সিলেক্ট করুন। সাপ্লায়ার রিপোর্টে তারিখসহ কোন মোবাইল, কত টাকায়, আর টাকা কীভাবে দেওয়া হয়েছে (ক্যাশ/ব্যাংক/বাকি) — পুরো হিসাব দেখা যাবে
- **কাস্টমার ও মেমো** — বিক্রির সময় প্রথমে **কোন IMEI-র মোবাইলটা sell হচ্ছে** তা IMEI সার্চ (শেষ ৪/৫ digit দিয়েও) বা **ক্যামেরা স্ক্যান** করে select করতে হয় — ঠিক ওই unit-টাই stock থেকে sell হয়, মেমো/Sales History-তে IMEI থাকে, মডেল আগে select করলে IMEI list শুধু ওই মডেলেরই আসে। কাস্টমারের **মোবাইল নম্বর লিখলেই search suggestion** আসে; পুরনো customer মিললে **নাম ও ঠিকানা auto-fill** হয়, না মিললে নাম/ঠিকানা লিখে sell দিলে **নতুন customer auto যোগ** হয়ে যায়। কাস্টমারের full report-এ কেনাকাটা, payment breakdown ও **মোট বাকি (due)** দেখা যায়
- **Multi-mobile Sale (একসাথে অনেক মোবাইল)** — Sell form-এ IMEI **search/scan করে একটা একটা মোবাইল list-এ যোগ** করা যাবে (× দিয়ে বাদও দেওয়া যাবে, প্রতিটার দাম বদলানো যাবে) — **১০টা মোবাইলও একসাথে এক sale/এক মেমোতে** sell হবে। মোট দাম = সব মোবাইলের দামের যোগফল, payment auto-calculate ও due জিজ্ঞাসা ওই মোটের উপরেই হবে। সব unit stock থেকে সরে যাবে, প্রতি IMEI-র sold history থাকবে, customer report-এ প্রতিটা মোবাইলের line (মডেল/IMEI/দাম) দেখা যাবে। একটা মোবাইল sell আগের মতোই সহজ। Sell screen-এ **New Sell form-টা dropdown (accordion) style**-এ থাকে — সাধারণত **hide/collapsed** (শুধু header), দরকার হলে header-এ tap করলেই form নিচে নেমে আসবে, আবার tap করলে hide হবে; Check authenticity ও Search sale row দুইটা সবসময় উপরে দেখা যাবে। Form hide/show করলে যোগ করা মোবাইল, customer ও payment-এর লেখা **হারাবে না**; sale complete হলে dropdown আবার নিজে hide হয়ে যাবে, মেমো খুলবে। IMEI scan (live camera বা Stock camera photo) করলেই dropdown নিজে খুলে যাবে আর যোগ হওয়া মোবাইলের row (মডেল + IMEI + বিক্রির দাম) highlight হয়ে screen-এ দেখা যাবে, মোট দাম ও payment auto-calculate আপডেট হবে; একই মোবাইল আবার scan করলে duplicate popup আসবে, stock-এ না থাকা IMEI scan করলে "stock-এ নেই" message দেখাবে (ভুল করে added দেখাবে না)। Mobiles to sell row-তে মডেল + IMEI phone width-এ wrap হয়ে পরিষ্কার দেখা যাবে, দামের ঘর ও × বাটন row-এর ভিতরেই থাকবে (clip/overflow হবে না)
- **বিক্রিতে Multi-payment ও Due** — sell-এর টাকা **একাধিকভাবে** নেওয়া যায় (cash + একাধিক ব্যাংক): প্রথমে cash select থাকলে amount-এ **auto পুরো দাম** বসে (যেমন ১০ টাকা), manual-এ ৫ করলে নিচে **লাল রঙে বাকি ৫** দেখায়, আরেকটা payment row যোগ করলে ব্যাংকের ঘরে **calculate করে বাকি ৫ auto suggest** হয়ে বসে — এভাবে চলতে থাকে। দামের বেশি দিলে আটকাবে। সব মিলিয়ে টাকা কম থাকলে sell-এর সময় **জিজ্ঞেস করবে "বাকি টাকা কি due থাকবে?"** — Yes দিলে due amount customer-এর নামে থেকে যাবে (মেমো, customer report, Home-এ মোট বাকি), cash/bank-এ শুধু পাওয়া টাকাটাই যোগ হবে; No দিলে payment ঠিক করতে ফিরে যাবে। আয় (income) হিসেবে শুধু পাওয়া টাকাই গণনা হয়, due আলাদা থাকে
- **A4 Sale Memo (Customer ⅔ + Shop ⅓)** — sell হলেই **A4 size-এর সুন্দর মেমো** তৈরি হয়: পেজের উপরের **৩ ভাগের ২ ভাগ Customer section** (logo, মেমো নং, তারিখ/সময়, কাস্টমারের নাম/মোবাইল/ঠিকানা, মডেলের full details, IMEI, দাম, payment breakdown, পাওয়া টাকা, লাল রঙে **Due**, মোট, স্বাক্ষর), মাঝখানে dashed **কাটার লাইন**, নিচের **১ ভাগ Shop section** (সেখানেও A-to-Z সব details গুছিয়ে)। Font size: details **10pt**, heading **11–12pt**, দোকানের নাম **14pt**। দুই section-এর background-এই হালকা **MasterKhata logo/name watermark** (diagonal, print-এও subtle দেখা যাবে, লেখা/barcode পড়তে সমস্যা হবে না)। স্বাক্ষর (কাস্টমার + দোকানের মালিক) শুধু Customer section-এ, Shop section-এ নয়। **Print বাটনে** A4 portrait-এ শুধু মেমোটাই print হবে; Sales History থেকেও মেমো আবার খুলে print করা যাবে। Compact spacing-এ পুরো মেমো (thank-you, signature, Shop section-এর payment/total/due সহ) এক A4 পেজেই fit হয়, কিছু clip হয় না — **১০টা মোবাইলের multi-mobile sale** হলেও customer section-এ compact product row (মডেল/IMEI/দাম) আর shop section-এ compact item line দিয়ে সব fit হয়। প্রতিটা মেমোতে একটা **Unique ID** (যেমন `MK-0001-ABC123`) থাকে, Customer ও Shop দুই section-এই সেটার বড় **barcode** (Code 128, print-এ **64×9mm**, quiet zone সহ) ছাপা হয় ID লেখাসহ — Quick Access-এ ID/memo নং লিখে search করলে বা barcode **scan** করলেই আসল মেমোটা খুলবে (authentic যাচাই)। Sell section-এর উপরে **Check authenticity** এক লাইনের compact row আছে (ছোট label + Unique ID input, input-এর ভিতরে ডান পাশে scan icon + ছোট ✓ বাটন) — scan বা Unique ID লিখে যাচাই করলে আসল মেমো **AUTHENTIC** badge-সহ খুলবে, record-এ না থাকলে লাল **FAKE** popup আসবে
- **Search Sale** — Check authenticity row-এর ঠিক নিচে এক লাইনের **Search sale** row: IMEI **scan** করে বা লিখে (শেষ digit দিয়েও), মেমো নং, অথবা customer-এর নাম/মোবাইল দিয়ে পুরনো sale খোঁজা যাবে — ১০০০টা sale থাকলেও খুঁজতে কষ্ট হবে না। নিচে result list-এ তারিখ, customer, মডেল, IMEI, মোট টাকা ও due দেখাবে, কয়টা sale পাওয়া গেল তাও দেখাবে (সর্বোচ্চ প্রথম ৫০টা); result-এ tap করলেই মেমো খুলবে। Scan করে একটাই sale মিললে মেমো সরাসরি খুলে যাবে। স্টাফ মোডে customer-এর তথ্য/মেমো details দেখা যাবে না। Quick Access search/scan বা stock list থেকে stock-এ tap করলে **Stock details** গুছানো card আকারে খুলবে (মডেল, IMEI, SKU, qty, কেনা/বিক্রির দাম, supplier, তারিখ, payment — লম্বা লেখা wrap হয়ে phone width-এই fit হবে, ভাঙবে না), সেখান থেকে সরাসরি **Sell / Edit / Delete** করা যাবে (staff মোডে কেনা দাম/supplier/Edit/Delete দেখা যাবে না)
- **People-এ পাওনা / দেনা টাকা** — People section-এ প্রতিটা **customer**-এর row-তে due থাকলে **পাওনা টাকা** (customer-এর কাছে পাবেন) amount chip আকারে দেখাবে, প্রতিটা **supplier**-এর row-তে due থাকলে **দেনা টাকা** (supplier-কে দিতে হবে) দেখাবে; উপরে section অনুযায়ী **মোট পাওনা টাকা / মোট দেনা টাকা** card থাকবে (Everyone tab-এ দুটোই পাশাপাশি)। Amount-এ **click/tap করলেই report আকারে** খুলবে — কার কাছে কত টাকা পাবেন/কাকে কত দিতে হবে, মোট amount বড় করে, নিচে প্রতিটা due entry-র list (মেমো নং/তারিখ, মডেল/IMEI, মোট, পাওয়া/পরিশোধ করা টাকা, due); entry-তে tap করলে মেমো (পাওনা) বা supplier report (দেনা) খুলবে। একজন মানুষ customer + supplier দুটোই হলে পাওনা আর দেনা **আলাদা আলাদা** দেখাবে, net করা হবে না। স্টাফ মোডে due amount দেখা যাবে না
- **কাস্টমার/সাপ্লায়ার এডিট** — buyer ও supplier দুজনেরই **Edit** অপশন আছে; নাম, মোবাইল নম্বর বা ঠিকানা ভুল হলে/update করতে হলে আগের তথ্যসহ ফর্মে এডিট করা যাবে (supplier-only এডিট করলেও supplier-ই থাকবেন)
- **কাস্টমার + সাপ্লায়ার (dual role)** — কাস্টমার যোগ করার ফর্মেই **"Also a supplier"** বাটন/টগল আছে; পরেও লিস্ট থেকে টগল দিয়ে কাস্টমারকে সাপ্লায়ার বানানো যাবে (পুরনো মোবাইল কিনে নেওয়ার জন্য)
- **Hold-to-delete ও রিসাইকেল বিন** — Delete বাটন সাধারণ tap-এ মুছবে না; **২ সেকেন্ড চেপে ধরে রাখলে** (progress animation সহ) মুছবে। মোছা জিনিস **রিসাইকেল বিনে** যাবে — সেখান থেকে ফিরিয়ে আনা (restore) বা চিরতরে মোছা যাবে; **২ দিন** বিনে পড়ে থাকলে নিজে থেকেই চিরতরে মুছে যাবে
- **এক্সপেন্স** — খরচের খাত নিজে লিখে সেভ করুন (যেমন `Shop Rent`), পরে ড্রপডাউন থেকে সিলেক্ট করে পরিমাণ ও ক্যাশ/ব্যাংক সোর্স দিন। **ক্যাশের খরচ শুধু ক্যাশ থেকেই minus হবে, ব্যাংকের খরচ শুধু ওই ব্যাংক থেকেই minus হবে** — overall/মোট amount থেকে আলাদা করে minus হবে না; মোট ব্যালেন্স সবসময় ক্যাশ + সব ব্যাংকের ব্যালেন্সের যোগফল
- **স্টাফ/ওয়ার্কার** — স্টাফ আইডি + PIN; স্টাফ মোডে শুধু বিক্রি আর স্টকে অ্যাড করা যাবে, ক্যাশ-ব্যাংক-খরচ-রিপোর্ট দেখা যাবে না। স্টাফ add/edit ফর্মে **ছবি upload-এর জায়গা** আছে (ঐচ্ছিক, preview + remove সহ; ছবি auto resize/compress হয়ে save হয়), স্টাফ list-এ ছবির avatar দেখাবে (ছবি না থাকলে নামের initials)। **Main Admin (Owner) user-এর ছবি লাগবে না** — admin row-তে photo field নেই
- **একাধিক দোকান / White-label (Multi-shop)** — software-টা একাধিক দোকানে দেওয়ার জন্য বানানো, প্রতিটা দোকানের **আলাদা hosting** হবে। **আরও → দোকানের সেটিংস** (শুধু owner) থেকে প্রতিটা দোকান নিজের **দোকানের নাম, logo (upload, auto compress), মোবাইল নম্বর ও ঠিকানা** বসাতে পারবে। App-এর **উপরে mainly দোকানের logo + নাম** থাকবে, cash memo (Customer ⅔ + Shop ⅓ দুই section-এই) ও Daily/Monthly report-এর header-এও **দোকানের নাম/logo বড় করে, মোবাইল/ঠিকানা** থাকবে; নিচে ছোট করে **Powered by MasterKhata • Design & Developed by Dhara Dev** থাকবে (memo-র দুই section-এর header-এর নিচে ও একদম নিচে, app footer/About/login-এও)। Watermark MasterKhata-রই থাকবে। দোকানের নাম/logo না বসালে default MasterKhata নাম/logo দেখাবে। দোকানের সেটিংস ও ছবি Neon cloud database-এই save হয়, তাই অন্য device-এও একই দেখাবে; স্টাফ দোকানের সেটিংস বদলাতে পারবে না
- **ড্যাশবোর্ড ও রিপোর্ট** — মোট ব্যালেন্স, ক্যাশ, ব্যাংক, স্টকের মূল্য, কম-স্টক সতর্কতা, সাম্প্রতিক কার্যক্রম। Home-এ Cash/Bank কার্ডের পাশেই **Due কার্ড** থাকে — **মোট due (customer + supplier) বড় সংখ্যায়**, নিচে ছোট করে customer due ও supplier due আলাদা; কার্ডে tap করলেই due-এর বিস্তারিত list খুলবে (কোন customer/supplier-এর কাছে কত due, tap করে মেমো/report)। স্টাফ মোডে balance/due কিছুই দেখা যাবে না। রিপোর্টের **Income / Expense / Purchase / Estimated Profit কার্ডে click করলেই বিস্তারিত report** খুলবে — কোন খাতে/কোন উৎস থেকে কত টাকা এসেছে বা গেছে (প্রোডাক্ট, কাস্টমার/সাপ্লায়ার, খাত ও cash/ব্যাংক অনুযায়ী breakdown)
- **Daily ও Monthly A4 Report** — Report section-এ **Daily Report** (তারিখ বাছুন, default আজ) আর **Monthly Report** (মাস বাছুন, default চলতি মাস) আছে; দুটোই **A4 পেজে list আকারে** দেখাবে (সাদা paper, ~10pt, হালকা watermark, logo/header সহ) আর **Print (A4)** করা যাবে — লম্বা list পরের পেজে গেলেও table header repeat হবে। Daily-তে summary (মোট বিক্রি, পাওয়া টাকা/income, customer due, মোট কেনাকাটা, supplier-কে পরিশোধ, supplier due, খরচ, আনুমানিক লাভ) সহ **বিক্রির list** (মেমো নং, customer, মডেল/IMEI, মোট, পাওয়া, due), **কেনাকাটার list** (supplier, মডেল/IMEI, মোট, পরিশোধ, due), **খরচের list** (খাত, মাধ্যম, পরিমাণ) আর **Cash/Bank টাকা চলাচল** (ঢুকেছে/বেরিয়েছে/net); কোনো section খালি থাকলে "কোনো তথ্য নেই" দেখাবে। Monthly-তে মাসের summary সহ **দিন অনুযায়ী list** (তারিখ, বিক্রি, পাওয়া টাকা, কেনাকাটা, খরচ, লাভ) ও মোটের row, বেশি বিক্রি হওয়া মডেল / বেশি কেনা supplier / বেশি কেনা customer, আর Cash/Bank চলাচল। হিসাব আগের নিয়মেই: income মানে পাওয়া টাকা, due আলাদা, খরচ নিজের cash/bank source থেকেই। স্টাফ মোডে report দেখা যাবে না
- **স্টক Edit/Delete ও Deleted Stock archive** — বর্তমান স্টকের প্রতিটি item-এ **Edit** (পরিমাণ, দাম, IMEI, SKU, supplier ঠিক করা) ও **Delete** আছে। স্টক মুছতে **কারণের note বাধ্যতামূলক** এবং ২ সেকেন্ড hold করতে হয়; মোছা স্টক স্টক সেকশনের আলাদা **Deleted Stock** মেনুতে **মাস-wise archive/report** আকারে note-সহ থেকে যায়
- **মোবাইল-ফার্স্ট UI** — উপরের মেনু বার (আরও/স্টক/মানুষ) **হাত দিয়ে slide/swipe** করা যায়, প্রতিটি মেনুর লেখায় আলাদা রঙ; নিচে ট্যাব বার, বড় টাচ বাটন, নিচ থেকে ওঠা বটম-শিট ফর্ম, প্রতিটি আইকনে click animation
- **Cloud database (Neon)** — Vercel-এ host করলে ডেটা **Neon Postgres**-এ সেভ হয় (`/api/state` দিয়ে), তাই যেকোনো device/browser থেকে খুললেই একই ডেটা পাওয়া যাবে; header-এ ছোট sync status দেখাবে (**Cloud-এ save হয়েছে** / শুধু এই device-এ)। প্রথমবার cloud খালি থাকলে এই device-এর পুরনো localStorage ডেটা নিজে থেকে cloud-এ উঠে যাবে। Local file/GitHub Pages/offline-এ আগের মতোই **localStorage**-এ চলবে (fallback)। অ্যাপ খালি অবস্থায় শুরু হয় (কোনো ভুয়া ডেটা নেই)

## How to run / কীভাবে চালাবেন

No build step, no dependencies — plain HTML/CSS/JS.

সবচেয়ে সহজ: `index.html` ফাইলটি ব্রাউজারে খুলুন।

অথবা লোকাল সার্ভার দিয়ে:

```bash
# Python
python3 -m http.server 8000

# অথবা Node
npx serve .
```

তারপর ব্রাউজারে `http://localhost:8000` খুলুন। মোবাইলে দেখতে একই Wi-Fi থেকে কম্পিউটারের IP দিয়ে খুলুন, অথবা ব্রাউজারের device toolbar ব্যবহার করুন। (Local-এ cloud sync হবে না, localStorage-এই চলবে।)

### Vercel + Neon cloud database / ক্লাউড ডেটাবেস সেটআপ

1. Repo-টা Vercel-এ import/deploy করুন।
2. Vercel project → **Storage / Marketplace** → **Neon** → **Free** plan → database তৈরি করে project-এর সাথে **Connect** করুন (Production + Preview)। Vercel নিজেই `DATABASE_URL` environment variable বসিয়ে দেবে — কোনো password copy করতে হবে না, code-এও কোনো credential নেই।
3. আবার deploy করুন (push করলেই auto deploy)। App খুললে header-এ **Cloud-এ save হয়েছে** দেখাবে; কিছু যোগ করে refresh দিলে বা অন্য browser/device-এ খুললেও ডেটা থাকবে।
4. Table (`masterkhata_state`) প্রথম ব্যবহারেই নিজে তৈরি হয়ে যায়।

> 🔐 **নিরাপত্তা নোট:** এখন `/api/state` site-এর URL জানা যে কেউ খুলতে পারবে। চাইলে Vercel-এ `MASTERKHATA_API_KEY` নামে একটা environment variable বসান (নিজের পছন্দের গোপন key) — তাহলে app প্রথমবার key চাইবে, একবার দিলেই ওই device-এ সেভ থাকবে। আসল owner login/PIN সার্ভার-সাইডে করা পরের ধাপ।
>
> Security note: by default anyone with the site URL can read/write `/api/state`. Set a `MASTERKHATA_API_KEY` env var in Vercel to lock it; the app asks for the key once per device.

## Project structure / প্রজেক্ট কাঠামো

```
MasterKhata/
├── index.html        # App shell (PWA meta: standalone, theme-color, safe-area)
├── manifest.webmanifest # PWA manifest — installable, pure-app feel (icon embedded)
├── css/
│   └── styles.css    # Mobile-first styles, Day/Night themes, animations
├── js/
│   └── app.js        # All app logic: i18n, state + cloud sync, views, forms
├── api/
│   ├── state.js      # Vercel serverless route (Neon via DATABASE_URL)
│   └── _stateCore.js # Handler logic (validation, optional API key)
├── package.json      # @neondatabase/serverless dependency (Vercel installs it)
├── README.md
└── .gitignore
```

## Roadmap / পরবর্তী পরিকল্পনা

- [x] PWA shell — manifest + standalone display, Muse app-এর premium design-এর সাথে exact visual parity (Day/Night tokens, bottom nav pill, hero gradient)
- [ ] মোবাইল অ্যাপ (React Native / Flutter / APK wrap) — একই ডিজাইন ও ফ্লো
- [x] ব্যাকএন্ড + ডেটাবেস (Vercel serverless API + Neon Postgres, localStorage fallback)
- [ ] মালিক/স্টাফের আসল লগইন ও সার্ভার-সাইড পারমিশন
- [x] স্টক এন্ট্রিতে IMEI (ম্যানুয়াল + ক্যামেরা বারকোড স্ক্যান) ও SKU
- [x] RAM master option (Brand/Storage-এর মতো save-once dropdown)
- [x] Multi-IMEI stock-in (+ icon, একটা করে scan — scan হলেই camera বন্ধ, আবার খুলে পরেরটা, একসাথে multiple stock add, total cost অনুযায়ী payment)
- [x] Stock camera app দিয়ে photo scan (সব scan জায়গায়, printed memo barcode-ও), বড় printed barcode (64×9mm), scan-এ vibration + ~2× zoom (hardware/digital) + চিকন thin-strip scan window (শুধু strip-এর ভিতরের barcode, ছোট barcode-ও সহজে scan), supplier নাম/মোবাইল দিয়ে searchable dropdown (arrow-তে পুরো list)
- [x] স্টক add-এ IMEI/supplier/buying price/payment মাধ্যম required validation, supplier dropdown
- [x] Report কার্ডে click করে খাত/উৎস অনুযায়ী বিস্তারিত breakdown
- [x] স্টক Edit/Delete (কারণের note বাধ্যতামূলক) ও মাস-wise Deleted Stock archive
- [x] IMEI-ভিত্তিক প্রতি-পিস ট্র্যাকিং (বিক্রির সময় IMEI সার্চ/স্ক্যান ধরে exact unit sell)
- [x] বিক্রিতে multi-payment (cash/bank auto-suggest remaining) ও due হিসাব
- [x] স্টক কেনায় payment auto-calculate (remaining auto-suggest) ও supplier due, selling price > buying price validation, scanner autofocus fix (separate zoom/focus constraints, tap-to-focus mapping, fast multi-scale decode)
- [x] A4 মেমো print (Customer ⅔ + Shop ⅓, কাটার লাইনসহ)
- [ ] মেমো শেয়ার (PDF, WhatsApp), বাকি টাকা পরে আদায়ের এন্ট্রি
- [x] Daily ও Monthly A4 report (তারিখ/মাস বেছে list আকারে, print সহ), Home-এ Due কার্ড (মোট due বড়, customer/supplier breakdown ছোট, tap-এ বিস্তারিত)
- [x] People-এ পাওনা টাকা (customer due) / দেনা টাকা (supplier due) — row-তে amount chip, section total, amount tap-এ report list
- [ ] ডেটা ব্যাকআপ/এক্সপোর্ট
- [x] একাধিক দোকানের white-label (দোকানের নাম/logo/মোবাইল/ঠিকানা সেটিংস, memo/report/header-এ দোকানের identity, Powered by MasterKhata • Design & Developed by Dhara Dev) ও স্টাফের ছবি (admin-এর ছবি লাগবে না)

> ⚠️ Vercel + Neon-এ ডেটা cloud database-এ থাকে, কিন্তু স্টাফ PIN যাচাই এখনো ক্লায়েন্ট-সাইডে হয় এবং API default-এ খোলা থাকে (উপরে `MASTERKHATA_API_KEY` নোট দেখুন)। আসল ব্যবহারের আগে owner login ও সার্ভার-সাইড নিরাপত্তা যোগ করা উচিত।
>
> On Vercel + Neon, data lives in the cloud database, but staff PIN checks are still client-side and the API is open by default (see the `MASTERKHATA_API_KEY` note above). Add owner login and server-side security before real use.

---

**Powered by MasterKhata** • **Design & Developed by Dhara Dev**
