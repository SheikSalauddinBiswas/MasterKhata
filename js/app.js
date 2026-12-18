/* ============================================================
   MasterKhata — mobile/gadget shop inventory & accounts (demo)
   Plain JS, no build step. Data persists in localStorage.
   ============================================================ */
"use strict";

/* ---------------- Icons (inline SVG, stroke style) ---------------- */
const ICONS = {
  home:'<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
  cart:'<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h7.9a1.5 1.5 0 0 0 1.5-1.2L20.5 7H6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 5.9M17.8 15.3c2 .7 3.3 2.3 3.7 4.7"/>',
  grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2"/><path d="M3 7v11a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2Z"/><circle cx="16.5" cy="15" r="1.3"/>',
  bank:'<path d="m3 9 9-6 9 6"/><path d="M4 9v10M9.3 9v10M14.7 9v10M20 9v10"/><path d="M2.5 19.5h19M2.5 22h19" transform="translate(0,-2.5)"/>',
  cash:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5h.01M18 14.5h.01"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.8h2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19"/>',
  moon:'<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9Z"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
  receipt:'<path d="M6 2.5h12V21l-2-1.6L14 21l-2-1.6L10 21l-2-1.6L6 21V2.5Z"/><path d="M9 7.5h6M9 11.5h6"/>',
  alert:'<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4.5M12 17.4h.01"/>',
  check:'<path d="m4.5 12.5 5 5 10-11"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  trash:'<path d="M4 7h16M9.5 7V4h5v3M6.5 7l1 13.5h9l1-13.5M10 11v6M14 11v6"/>',
  edit:'<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4L16.5 4.5Z"/>',
  truck:'<path d="M2.5 6h12v11h-12zM14.5 10h4l3 3.5V17h-7"/><circle cx="6.5" cy="17.8" r="1.9"/><circle cx="17.5" cy="17.8" r="1.9"/>',
  tag:'<path d="M3.5 3.5H12l8.5 8.5-8.5 8.5L3.5 12V3.5Z"/><circle cx="8" cy="8" r="1.6"/>',
  layers:'<path d="m12 3 9.5 5L12 13 2.5 8 12 3Z"/><path d="m2.5 13 9.5 5 9.5-5"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.2 1-1.8 2.2-1.8H18a3.5 3.5 0 0 0 3.5-3.5C21.5 7.6 17.2 3 12 3Z"/><circle cx="7.5" cy="10.5" r="1.1"/><circle cx="12" cy="7.5" r="1.1"/><circle cx="16.5" cy="10.5" r="1.1"/>',
  id:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.5 16.8c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M15 9.5h4M15 13h4"/>',
  lock:'<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/><circle cx="12" cy="15.8" r="1.3"/>',
  logout:'<path d="M14 4h5.5v16H14"/><path d="m10 8-4 4 4 4M6 12h11"/>',
  history:'<path d="M3.5 12a8.5 8.5 0 1 1 2.5 6"/><path d="M3.5 12H7M3.5 12l2-3.2M12 8v4.5l3 2"/>',
  swap:'<path d="M7 4 3.5 7.5 7 11M3.5 7.5H20M17 13l3.5 3.5L17 20M20.5 16.5H4"/>',
  eye:'<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  camera:'<path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5V19a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 19V9.5A1.5 1.5 0 0 1 4 8Z"/><circle cx="12" cy="13.5" r="3.6"/>',
  barcode:'<path d="M4 5v14M7.5 5v14M10.5 5v9M13.5 5v14M16.5 5v9M20 5v14"/>'
};
function icon(name, cls){
  return '<svg class="ic '+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||ICONS.box)+'</svg>';
}

/* ---------------- i18n ---------------- */
const T = {
  bn:{
    sub:'মোবাইল/গ্যাজেট দোকানের হিসাব', home:'হোম', stock:'স্টক', sell:'বিক্রি', people:'মানুষ', more:'আরও',
    totalBalance:'মোট ব্যালেন্স (ক্যাশ + ব্যাংক)', cash:'ক্যাশ', bank:'ব্যাংক', stockValue:'স্টকের মূল্য', stockCount:'স্টকে আছে',
    pcs:'টি', lowStock:'কম স্টক', recent:'সাম্প্রতিক কার্যক্রম', quick:'দ্রুত এন্ট্রি',
    stockIn:'স্টকে তুলুন', newModel:'মডেল এন্ট্রি', expense:'খরচ', sale:'বিক্রি করুন',
    guide:'শুরু করার গাইড',
    g1t:'১. মডেল/ভেরিয়েন্ট এন্ট্রি দিন', g1s:'স্টক ট্যাবে মডেল প্যানেলে iPhone 16 Pro Max-এর মতো মডেল, স্টোরেজ, কালার ও variant (USA/Global) ড্রপডাউন থেকে সিলেক্ট করে আলাদা আলাদা এন্ট্রি করুন।',
    g2t:'২. ক্যাশ ও ব্যাংক সেট করুন', g2s:'আরও → টাকা-পয়সা থেকে ক্যাশের পরিমাণ লিখুন, ব্যাংকের নাম যোগ করে ব্যালেন্স বসান।',
    g3t:'৩. স্টকে তুলুন ও বিক্রি করুন', g3s:'সাপ্লায়ার সিলেক্ট করে স্টকে তুলুন; বিক্রির সময় মেমো তৈরি হবে আর কাস্টমার সেভ হয়ে যাবে।',
    models:'মডেল প্যানেল', inStock:'বর্তমান স্টক', options:'ব্র্যান্ড, স্টোরেজ, কালার ও ভেরিয়েন্ট',
    addModel:'নতুন মডেল/ভেরিয়েন্ট', editModel:'মডেল এডিট করুন', brand:'ব্র্যান্ড', modelName:'মডেলের নাম', storage:'স্টোরেজ', color:'কালার', region:'ভেরিয়েন্ট',
    regionPh:'যেমন: USA, Global, Official', save:'সেভ করুন', cancel:'বাতিল', edit:'এডিট',
    brandOpts:'ব্র্যান্ড অপশন', storageOpts:'স্টোরেজ অপশন', colorOpts:'কালার অপশন', variantOpts:'ভেরিয়েন্ট অপশন', addOpt:'যোগ করুন', optPh:'নতুন অপশন লিখুন',
    optHint:'একবার সেভ করলে পরে প্রোডাক্ট এন্ট্রিতে ড্রপডাউন থেকে সিলেক্ট করা যাবে—বারবার লিখতে হবে না।',
    noModels:'এখনো কোনো মডেল এন্ট্রি নেই। প্রথমে মডেল/ভেরিয়েন্ট এন্ট্রি দিন।',
    noStock:'স্টকে এখনো কিছু নেই। মডেল সিলেক্ট করে স্টকে তুলুন।',
    selectModel:'মডেল/ভেরিয়েন্ট সিলেক্ট করুন', qty:'পরিমাণ', buyPrice:'কেনা দাম (প্রতি পিস)', sellPrice:'বিক্রির দাম (প্রতি পিস)',
    supplier:'সাপ্লায়ার', searchSupplier:'সাপ্লায়ার সার্চ করুন…', payFrom:'টাকা দেওয়া হলো', notPaid:'বাকি (পরে দেব)',
    stockInDone:'স্টকে যোগ হয়েছে', modelSaved:'মডেল সেভ হয়েছে', imei:'IMEI নম্বর', sku:'SKU কোড', scanImei:'ক্যামেরা দিয়ে IMEI বারকোড স্ক্যান করুন', imeiPh:'IMEI লিখুন বা স্ক্যান করুন', skuPh:'SKU কোড (ঐচ্ছিক)', scanTitle:'IMEI বারকোড স্ক্যান', scanAim:'মোবাইলের বাক্স/স্টিকারের বারকোডটা ক্যামেরার সামনে ধরুন', scanUnsupported:'এই ব্রাউজারে বারকোড স্ক্যান সাপোর্ট করে না—IMEI ম্যানুয়ালি লিখুন।', scanDenied:'ক্যামেরা খোলা যায়নি (permission/HTTPS দরকার)—IMEI ম্যানুয়ালি লিখুন।', imeiScanned:'IMEI স্ক্যান হয়েছে',
    customers:'কাস্টমার', suppliers:'সাপ্লায়ার', all:'সবাই', addPerson:'মানুষ যোগ করুন',
    addCustomer:'কাস্টমার যোগ করুন', addSupplier:'সাপ্লায়ার যোগ করুন', editCustomer:'কাস্টমার এডিট করুন', editSupplier:'সাপ্লায়ার এডিট করুন',
    supplierOnlyHint:'তিনি শুধু সাপ্লায়ার হিসেবেই যোগ হবেন।',
    name:'নাম', phone:'মোবাইল নম্বর', address:'ঠিকানা', asSupplier:'Also a supplier — সাপ্লায়ারও',
    asSupplierHint:'পুরনো মোবাইল কিনে নিলে অন করুন—তিনি কাস্টমার + সাপ্লায়ার দুটোই থাকবেন।',
    noPeople:'এখনো কেউ নেই।', supplierReport:'সাপ্লায়ার রিপোর্ট', customerReport:'কাস্টমার রিপোর্ট',
    boughtFrom:'তার থেকে কেনা', boughtByCustomer:'আমার থেকে কিনেছেন',
    noPurchases:'তার থেকে এখনো কিছু কেনা হয়নি।', totalBought:'মোট কেনা',
    noSalesTo:'তিনি এখনো কিছু কেনেননি।', totalSoldTo:'মোট বিক্রি',
    paidVia:'টাকা দিয়েছেন', paymentMethod:'পেমেন্টের মাধ্যম', due:'বাকি',
    newSale:'নতুন বিক্রি / মেমো', selectStock:'স্টক থেকে প্রোডাক্ট সিলেক্ট করুন',
    customerPhone:'কাস্টমারের মোবাইল নম্বর', customerName:'কাস্টমারের নাম', customerAddr:'কাস্টমারের ঠিকানা',
    autofill:'আগের কাস্টমার পাওয়া গেছে—তথ্য অটো-ফিল হয়েছে', payTo:'টাকা জমা হলো',
    createMemo:'মেমো তৈরি করুন', memo:'বিক্রির মেমো', date:'তারিখ', total:'মোট', close:'বন্ধ করুন',
    saleDone:'বিক্রি সম্পন্ন হয়েছে', notEnough:'স্টকে এতগুলো নেই!',
    money:'টাকা-পয়সা', setCash:'ক্যাশের পরিমাণ সেট করুন', amount:'পরিমাণ (৳)',
    banks:'ব্যাংক অ্যাকাউন্ট', addBank:'ব্যাংক যোগ করুন', bankName:'ব্যাংকের নাম', balance:'ব্যালেন্স',
    setBalance:'ব্যালেন্স বসান', noBanks:'এখনো কোনো ব্যাংক যোগ করা হয়নি। আগে ব্যাংকের নাম যোগ করুন।',
    expenses:'খরচ (এক্সপেন্স)', expenseHeads:'খরচের খাত', addHead:'খাত যোগ করুন', headName:'খাতের নাম (যেমন: Shop Rent)',
    newExpense:'নতুন খরচ', selectHead:'খাত সিলেক্ট করুন', source:'কোথা থেকে দেওয়া হলো', note:'নোট (ঐচ্ছিক)',
    noExpenses:'এখনো কোনো খরচের এন্ট্রি নেই।', expenseDone:'খরচ সেভ হয়েছে',
    staff:'স্টাফ/ওয়ার্কার', addStaff:'স্টাফ যোগ করুন', staffId:'স্টাফ আইডি', pin:'PIN',
    staffHint:'স্টাফ শুধু বিক্রি আর স্টকে অ্যাড করতে পারবে—ক্যাশ, ব্যাংক, খরচ ও রিপোর্ট দেখতে পারবে না।',
    staffMode:'স্টাফ মোডে ঢুকুন', exitStaff:'স্টাফ মোড থেকে বের হোন', wrongPin:'আইডি বা PIN ভুল!',
    welcomeStaff:'স্বাগতম', noStaff:'এখনো কোনো স্টাফ নেই।',
    report:'রিপোর্ট', income:'আয় (বিক্রি)', spent:'খরচ', purchases:'কেনাকাটা', estProfit:'আনুমানিক লাভ',
    expenseByHead:'খাত অনুযায়ী খরচ', topSelling:'বেশি বিক্রি হওয়া প্রোডাক্ট', sold:'বিক্রি হয়েছে',
    saved:'সেভ হয়েছে', deleted:'মুছে ফেলা হয়েছে', required:'সব দরকারি ঘর পূরণ করুন',
    search:'সার্চ করুন…', available:'আছে', each:'প্রতি পিস', delete:'মুছুন',
    dualRole:'কাস্টমার + সাপ্লায়ার', customerOnly:'কাস্টমার', supplierOnly:'সাপ্লায়ার',
    settings:'সেটিংস', language:'ভাষা', theme:'Day/Night মোড',
    holdDelete:'মুছতে ২ সেকেন্ড চেপে ধরে রাখুন', movedToBin:'রিসাইকেল বিনে পাঠানো হয়েছে',
    recycleBin:'রিসাইকেল বিন', restore:'ফিরিয়ে আনুন', deleteForever:'চিরতরে মুছুন',
    binEmpty:'রিসাইকেল বিন খালি।',
    binHint:'মুছে ফেলা জিনিস এখানে থাকে। ফিরিয়ে আনতে পারেন, অথবা ২ দিন পর নিজে থেকেই চিরতরে মুছে যাবে।',
    deletedOn:'মুছেছেন', autoDeleteIn:'নিজে থেকে মুছে যাবে', restored:'ফিরিয়ে আনা হয়েছে',
    day:'দিন', hour:'ঘণ্টা', minute:'মিনিট', soon:'শীঘ্রই',
    headAdded:'খাত যোগ হয়েছে', headExists:'এই খাত আগেই আছে',
    tapForReport:'বিস্তারিত report দেখতে কার্ডে click করুন',
    incomeReport:'আয়ের বিস্তারিত report', expenseReport:'খরচের বিস্তারিত report',
    purchaseReport:'কেনাকাটার বিস্তারিত report', profitReport:'লাভের বিস্তারিত report',
    byProduct:'প্রোডাক্ট অনুযায়ী', bySource:'টাকার উৎস/মাধ্যম অনুযায়ী', bySupplier:'সাপ্লায়ার অনুযায়ী',
    byCustomer:'কাস্টমার অনুযায়ী', noData:'এখনো কোনো তথ্য নেই।',
    salesIncome:'বিক্রি থেকে আয়', productCost:'বিক্রি হওয়া প্রোডাক্টের কেনা খরচ', grossProfit:'মোট লাভ (আয় − কেনা খরচ)',
    netProfit:'আনুমানিক লাভ (মোট লাভ − খরচ)', profitByProduct:'প্রোডাক্ট অনুযায়ী লাভ',
    editStock:'স্টক এডিট করুন', deleteStock:'স্টক মুছুন', stockUpdated:'স্টক update হয়েছে',
    stockDeleted:'স্টক মুছে Deleted Stock archive-এ রাখা হয়েছে',
    deleteReason:'কেন মুছছেন? কারণের note (বাধ্যতামূলক)',
    deleteReasonPh:'যেমন: ভুল এন্ট্রি / মোবাইল নষ্ট / হারিয়ে গেছে',
    deleteReasonRequired:'স্টক মুছতে কারণের note দিতেই হবে',
    deletedStock:'Deleted Stock', noDeletedStock:'এখনো কোনো স্টক মোছা হয়নি।',
    deletedStockHint:'মোছা স্টক মাস-wise archive আকারে এখানে থেকে যায়, কারণের note-সহ।',
    reason:'কারণ', stockDate:'স্টকে তোলা', monthTotal:'এই মাসে মোছা',
    selectPayment:'Payment মাধ্যম সিলেক্ট করুন (cash / ব্যাংক)',
    imeiRequired:'IMEI দিতেই হবে—ম্যানুয়ালি লিখুন বা ক্যামেরা দিয়ে স্ক্যান করুন',
    supplierRequired:'Supplier-এর নাম দিতেই হবে',
    buyPriceRequired:'Buying price দিতেই হবে',
    paymentRequired:'Payment মাধ্যম সিলেক্ট করুন—cash নাকি কোন ব্যাংক থেকে টাকা দিচ্ছেন',
    splitPayment:'ভাগে ভাগে payment (split payment)', addPaymentRow:'আরেকটা payment যোগ করুন',
    payAmount:'পরিমাণ', payTotal:'Payment মোট', mustEqual:'কেনা দামের সমান হতে হবে',
    splitMismatch:'Payment-এর যোগফল কেনা দামের সমান হতে হবে', split:'ভাগে ভাগে (split)'
  },
  en:{
    sub:'Mobile/gadget shop accounts', home:'Home', stock:'Stock', sell:'Sell', people:'People', more:'More',
    totalBalance:'Total balance (cash + bank)', cash:'Cash', bank:'Bank', stockValue:'Stock value', stockCount:'In stock',
    pcs:'pcs', lowStock:'Low stock', recent:'Recent activity', quick:'Quick entry',
    stockIn:'Stock in', newModel:'Add model', expense:'Expense', sale:'New sale',
    guide:'Getting started',
    g1t:'1. Enter models/variants', g1s:'In the Stock tab model panel, enter models like iPhone 16 Pro Max with storage, color and variant (USA/Global) picked from dropdowns, as separate entries.',
    g2t:'2. Set cash & banks', g2s:'From More → Money, type your cash amount, add bank names and set their balances.',
    g3t:'3. Stock in & sell', g3s:'Select a supplier to stock in; selling creates a memo and saves the customer.',
    models:'Model panel', inStock:'Current stock', options:'Brand, storage, color & variant',
    addModel:'New model/variant', editModel:'Edit model', brand:'Brand', modelName:'Model name', storage:'Storage', color:'Color', region:'Variant',
    regionPh:'e.g. USA, Global, Official', save:'Save', cancel:'Cancel', edit:'Edit',
    brandOpts:'Brand options', storageOpts:'Storage options', colorOpts:'Color options', variantOpts:'Variant options', addOpt:'Add', optPh:'Type a new option',
    optHint:'Save once, then pick from the dropdown during product entry — no retyping.',
    noModels:'No models yet. Enter your first model/variant.',
    noStock:'Nothing in stock yet. Select a model and stock it in.',
    selectModel:'Select model/variant', qty:'Quantity', buyPrice:'Buy price (each)', sellPrice:'Sell price (each)',
    supplier:'Supplier', searchSupplier:'Search supplier…', payFrom:'Paid from', notPaid:'Due (pay later)',
    stockInDone:'Added to stock', modelSaved:'Model saved', imei:'IMEI number', sku:'SKU code', scanImei:'Scan IMEI barcode with camera', imeiPh:'Type IMEI or scan it', skuPh:'SKU code (optional)', scanTitle:'Scan IMEI barcode', scanAim:'Hold the barcode on the phone box/sticker in front of the camera', scanUnsupported:'Barcode scanning is not supported in this browser — please type the IMEI manually.', scanDenied:'Could not open the camera (permission/HTTPS needed) — please type the IMEI manually.', imeiScanned:'IMEI scanned',
    customers:'Customers', suppliers:'Suppliers', all:'Everyone', addPerson:'Add person',
    addCustomer:'Add customer', addSupplier:'Add supplier', editCustomer:'Edit customer', editSupplier:'Edit supplier',
    supplierOnlyHint:'They will be added as a supplier only.',
    name:'Name', phone:'Mobile number', address:'Address', asSupplier:'Also a supplier',
    asSupplierHint:'Turn this on when buying back an old phone — they stay both customer + supplier.',
    noPeople:'Nobody here yet.', supplierReport:'Supplier report', customerReport:'Customer report',
    boughtFrom:'Bought from them', boughtByCustomer:'Bought from us',
    noPurchases:'Nothing bought from them yet.', totalBought:'Total bought',
    noSalesTo:'They have not bought anything yet.', totalSoldTo:'Total sold',
    paidVia:'Paid via', paymentMethod:'Payment method', due:'Due',
    newSale:'New sale / memo', selectStock:'Select product from stock',
    customerPhone:'Customer mobile number', customerName:'Customer name', customerAddr:'Customer address',
    autofill:'Existing customer found — details auto-filled', payTo:'Money received in',
    createMemo:'Create memo', memo:'Sales memo', date:'Date', total:'Total', close:'Close',
    saleDone:'Sale completed', notEnough:'Not enough in stock!',
    money:'Money', setCash:'Set cash amount', amount:'Amount (৳)',
    banks:'Bank accounts', addBank:'Add bank', bankName:'Bank name', balance:'Balance',
    setBalance:'Set balance', noBanks:'No banks added yet. Add a bank name first.',
    expenses:'Expenses', expenseHeads:'Expense heads', addHead:'Add head', headName:'Head name (e.g. Shop Rent)',
    newExpense:'New expense', selectHead:'Select head', source:'Paid from', note:'Note (optional)',
    noExpenses:'No expense entries yet.', expenseDone:'Expense saved',
    staff:'Staff/Worker', addStaff:'Add staff', staffId:'Staff ID', pin:'PIN',
    staffHint:'Staff can only sell and add inventory — no cash, bank, expense or report access.',
    staffMode:'Enter staff mode', exitStaff:'Exit staff mode', wrongPin:'Wrong ID or PIN!',
    welcomeStaff:'Welcome', noStaff:'No staff yet.',
    report:'Report', income:'Income (sales)', spent:'Expenses', purchases:'Purchases', estProfit:'Estimated profit',
    expenseByHead:'Expenses by head', topSelling:'Top selling products', sold:'sold',
    saved:'Saved', deleted:'Deleted', required:'Please fill the required fields',
    search:'Search…', available:'available', each:'each', delete:'Delete',
    dualRole:'Customer + Supplier', customerOnly:'Customer', supplierOnly:'Supplier',
    settings:'Settings', language:'Language', theme:'Day/Night mode',
    holdDelete:'Hold for 2 seconds to delete', movedToBin:'Moved to recycle bin',
    recycleBin:'Recycle bin', restore:'Restore', deleteForever:'Delete forever',
    binEmpty:'Recycle bin is empty.',
    binHint:'Deleted items stay here. Restore them, or they are permanently deleted automatically after 2 days.',
    deletedOn:'Deleted', autoDeleteIn:'Auto-deletes in', restored:'Restored',
    day:'day', hour:'hour', minute:'minute', soon:'soon',
    headAdded:'Expense head added', headExists:'This head already exists',
    tapForReport:'Tap a card to see the detailed report',
    incomeReport:'Income — detailed report', expenseReport:'Expenses — detailed report',
    purchaseReport:'Purchases — detailed report', profitReport:'Profit — detailed report',
    byProduct:'By product', bySource:'By money source / method', bySupplier:'By supplier',
    byCustomer:'By customer', noData:'No data yet.',
    salesIncome:'Income from sales', productCost:'Cost of products sold', grossProfit:'Gross profit (income − product cost)',
    netProfit:'Estimated profit (gross profit − expenses)', profitByProduct:'Profit by product',
    editStock:'Edit stock', deleteStock:'Delete stock', stockUpdated:'Stock updated',
    stockDeleted:'Stock deleted and kept in the Deleted Stock archive',
    deleteReason:'Why are you deleting? Reason note (required)',
    deleteReasonPh:'e.g. wrong entry / phone damaged / lost',
    deleteReasonRequired:'A reason note is required to delete stock',
    deletedStock:'Deleted Stock', noDeletedStock:'No stock has been deleted yet.',
    deletedStockHint:'Deleted stock stays here as a month-wise archive, with the reason note.',
    reason:'Reason', stockDate:'Stocked on', monthTotal:'Deleted this month',
    selectPayment:'Select payment method (cash / bank)',
    imeiRequired:'IMEI is required — type it or scan with the camera',
    supplierRequired:'Supplier name is required',
    buyPriceRequired:'Buying price is required',
    paymentRequired:'Select the payment method — cash or which bank you are paying from',
    splitPayment:'Split payment', addPaymentRow:'Add another payment',
    payAmount:'Amount', payTotal:'Payment total', mustEqual:'must equal the buying price',
    splitMismatch:'Payment parts must add up to the buying price', split:'Split payment'
  }
};

/* ---------------- State ---------------- */
const LS_KEY = "masterkhata_v1";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const today = () => new Date().toISOString().slice(0, 10);

function defaultState(){
  return {
    lang:"bn",
    theme:(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light",
    role:"owner", currentStaff:null,
    cash:0,
    banks:[],                       // {id,name,balance}
    brandOptions:["Apple","Samsung","Xiaomi","Vivo","Oppo","Realme","OnePlus","Google","Honor","Infinix"],
    storageOptions:["32GB","64GB","128GB","256GB","512GB","1TB"],
    colorOptions:["Black","White","Blue","Silver","Gold"],
    variantOptions:["USA","Global","China","India","Official"],
    models:[],                      // {id,brand,name,storage,color,region}
    stock:[],                       // batches {id,modelId,qty,buyPrice,sellPrice,imei,sku,supplierId,date}
    people:[],                      // {id,name,phone,address,isCustomer,isSupplier}
    expenseHeads:[],                // {id,name}
    expenses:[],                    // {id,headId,amount,source,date,note} source: "cash" | bankId
    transactions:[],                // {id,type,amount,date,label,personId,modelId,qty,source}
    memos:[],                       // {id,date,customerId,label,qty,price,total,source}
    staff:[],                       // {id,name,staffId,pin}
    recycleBin:[],                  // {id,kind,label,deletedAt,data} soft-deleted, auto-purged after 2 days
    deletedStock:[]                 // month-wise archive {id,label,qty,buyPrice,sellPrice,imei,sku,supplierName,stockDate,deletedAt,note}
  };
}
let S;
try{ S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(LS_KEY) || "{}")); }
catch(e){ S = defaultState(); }
function save(){ localStorage.setItem(LS_KEY, JSON.stringify(S)); }
const t = k => (T[S.lang] && T[S.lang][k]) || T.en[k] || k;
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => "৳" + Number(n || 0).toLocaleString("en-IN");
const num = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };

/* UI-only state */
let view = "home";            // home | stock | sell | people | more
let stockTab = "stock";       // stock | models | options
let peopleTab = "customers";  // customers | suppliers | all
let moreTab = "money";        // money | expenses | report | staff
let searchQ = "";

/* ---------------- Derived helpers ---------------- */
const modelById = id => S.models.find(m => m.id === id);
const personById = id => S.people.find(p => p.id === id);
const bankById = id => S.banks.find(b => b.id === id);
function modelLabel(m){
  if(!m) return "—";
  return [m.brand, m.name, m.storage, m.color, m.region].filter(Boolean).join(" · ");
}
function stockAgg(){
  const map = {};
  S.stock.forEach(b => {
    if(b.qty <= 0) return;
    if(!map[b.modelId]) map[b.modelId] = { modelId:b.modelId, qty:0, value:0, sellPrice:b.sellPrice || 0, imeis:[], skus:[] };
    if(b.imei) map[b.modelId].imeis.push(b.imei);
    if(b.sku) map[b.modelId].skus.push(b.sku);
    map[b.modelId].qty += b.qty;
    map[b.modelId].value += b.qty * (b.buyPrice || 0);
    if(b.sellPrice) map[b.modelId].sellPrice = b.sellPrice;
  });
  return Object.values(map);
}
const bankTotal = () => S.banks.reduce((a,b) => a + (b.balance || 0), 0);
/* Overall/total is always derived (cash + all bank balances) — it is never
   stored or deducted separately, so an expense can never double-deduct. */
const totalBalance = () => S.cash + bankTotal();
const stockQtyTotal = () => stockAgg().reduce((a,x) => a + x.qty, 0);
const stockValueTotal = () => stockAgg().reduce((a,x) => a + x.value, 0);
const isStaff = () => S.role === "staff";
function sourceLabel(source){
  if(!source) return "—";
  if(source === "cash") return t("cash");
  if(source === "due") return t("due");
  if(source === "split") return t("split");
  const b = bankById(source);
  return b ? b.name : t("bank");
}

/* ---------------- Recycle bin (soft delete, 2-day auto purge) ---------------- */
const BIN_TTL_MS = 2 * 24 * 60 * 60 * 1000;
function purgeRecycleBin(){
  const cutoff = Date.now() - BIN_TTL_MS;
  const before = (S.recycleBin || []).length;
  S.recycleBin = (S.recycleBin || []).filter(x => (x.deletedAt || 0) > cutoff);
  if(S.recycleBin.length !== before) save();
}
function optionListName(kind){
  return kind === "brand" ? "brandOptions"
    : kind === "storage" ? "storageOptions"
    : kind === "color" ? "colorOptions" : "variantOptions";
}
function softDelete(kind, label, data){
  if(!Array.isArray(S.recycleBin)) S.recycleBin = [];
  S.recycleBin.unshift({ id:uid(), kind, label, deletedAt:Date.now(), data });
}
function restoreBinItem(binId){
  const idx = (S.recycleBin || []).findIndex(x => x.id === binId);
  if(idx < 0) return;
  const item = S.recycleBin[idx], d = item.data || {};
  if(item.kind === "model"){
    if(d.model && !modelById(d.model.id)) S.models.unshift(d.model);
    (d.batches || []).forEach(b => { if(!S.stock.some(x => x.id === b.id)) S.stock.unshift(b); });
  }
  else if(item.kind === "person"){
    if(d.person && !personById(d.person.id)) S.people.unshift(d.person);
  }
  else if(item.kind === "staff"){
    if(d.staff && !S.staff.some(x => x.id === d.staff.id)) S.staff.unshift(d.staff);
  }
  else if(item.kind === "head"){
    if(d.head && !S.expenseHeads.some(x => x.id === d.head.id)) S.expenseHeads.unshift(d.head);
  }
  else if(item.kind === "option"){
    const listName = optionListName(d.optKind);
    if(d.value && !S[listName].includes(d.value)) S[listName].push(d.value);
  }
  S.recycleBin.splice(idx, 1);
  save(); render(); toast(t("restored"));
}
function binTimeLeft(deletedAt){
  const ms = (deletedAt || 0) + BIN_TTL_MS - Date.now();
  if(ms <= 0) return t("soon");
  const mins = Math.round(ms / 60000);
  if(mins >= 1440) return Math.floor(mins / 1440) + " " + t("day") + " " + Math.floor((mins % 1440) / 60) + " " + t("hour");
  if(mins >= 60) return Math.floor(mins / 60) + " " + t("hour") + " " + (mins % 60) + " " + t("minute");
  return mins + " " + t("minute");
}

function addTxn(type, amount, label, extra){
  const txn = Object.assign({ id:uid(), type, amount, date:today(), label }, extra || {});
  S.transactions.unshift(txn);
  return txn;
}
function applyMoney(source, delta){           // source: "cash" | bankId | "due"
  /* Only the chosen source moves: cash expense → cash only, bank expense →
     that bank only. The overall total is derived, never touched here. */
  if(source === "cash") S.cash += delta;
  else if(source && source !== "due"){ const b = bankById(source); if(b) b.balance += delta; }
}
function sourceOptions(includeDue, opts){
  opts = opts || {};
  let h = opts.placeholder ? '<option value="">'+esc(opts.placeholder)+"</option>" : "";
  const bal = amt => opts.hideBalances ? "" : " — "+money(amt);
  h += '<option value="cash"'+(opts.selected === "cash" ? " selected" : "")+">"+esc(t("cash"))+bal(S.cash)+"</option>";
  S.banks.forEach(b => { h += '<option value="'+b.id+'"'+(opts.selected === b.id ? " selected" : "")+">"+esc(b.name)+bal(b.balance)+"</option>"; });
  if(includeDue) h += '<option value="due"'+(opts.selected === "due" ? " selected" : "")+">"+esc(t("notPaid"))+"</option>";
  return h;
}
function toast(msg){
  const host = document.getElementById("toast-host");
  host.innerHTML = '<div class="toast">'+icon("check")+"<span>"+esc(msg)+"</span></div>";
  setTimeout(() => { host.innerHTML = ""; }, 2600);
}

/* Delete = press & hold 2 seconds (a normal tap never deletes).
   Markup: <button class="hold-delete" data-hold="del-model" data-id="…"> */
const HOLD_MS = 2000;
function holdBtn(action, id, opts){
  opts = opts || {};
  const label = opts.label || t("delete");
  return '<button type="button" class="hold-delete '+(opts.cls || "")+'" data-hold="'+action+
    '" data-id="'+esc(id)+'"'+(opts.kind ? ' data-kind="'+esc(opts.kind)+'"' : "")+
    ' aria-label="'+esc(label)+" — "+esc(t("holdDelete"))+'" title="'+esc(t("holdDelete"))+'">'+
    '<span class="hold-fill"></span>'+icon(opts.icon || "trash")+
    (opts.text ? "<span>"+esc(opts.text)+"</span>" : "")+"</button>";
}
function performHoldDelete(el){
  const a = el.dataset.hold, id = el.dataset.id;
  if(a === "del-model"){
    const m = modelById(id); if(!m) return;
    const batches = S.stock.filter(b => b.modelId === id);
    S.stock = S.stock.filter(b => b.modelId !== id);
    S.models = S.models.filter(x => x.id !== id);
    softDelete("model", modelLabel(m), { model:m, batches });
  }
  else if(a === "del-person"){
    const p = personById(id); if(!p) return;
    S.people = S.people.filter(x => x.id !== id);
    softDelete("person", p.name, { person:p });
  }
  else if(a === "del-staff"){
    const x = S.staff.find(y => y.id === id); if(!x) return;
    S.staff = S.staff.filter(y => y.id !== id);
    softDelete("staff", x.name + " (" + x.staffId + ")", { staff:x });
  }
  else if(a === "del-head"){
    const x = S.expenseHeads.find(y => y.id === id); if(!x) return;
    S.expenseHeads = S.expenseHeads.filter(y => y.id !== id);
    softDelete("head", x.name, { head:x });
  }
  else if(a === "del-opt"){
    const kind = el.dataset.kind;
    const listName = optionListName(kind);
    if(!S[listName].includes(id)) return;
    S[listName] = S[listName].filter(o => o !== id);
    softDelete("option", id, { optKind:kind, value:id });
  }
  else if(a === "del-stock"){
    const b = S.stock.find(x => x.id === id); if(!b) return;
    const noteEl = document.getElementById("delete-stock-note");
    const note = noteEl ? noteEl.value.trim() : "";
    if(!note){ toast(t("deleteReasonRequired")); if(noteEl) noteEl.focus(); return; }
    const supplier = b.supplierId ? personById(b.supplierId) : null;
    if(!Array.isArray(S.deletedStock)) S.deletedStock = [];
    S.deletedStock.unshift({
      id:uid(), batchId:b.id, label:modelLabel(modelById(b.modelId)),
      qty:b.qty, buyPrice:b.buyPrice, sellPrice:b.sellPrice,
      imei:b.imei || "", sku:b.sku || "",
      supplierName:supplier ? supplier.name : "", source:b.source || "", payments:b.payments || [],
      stockDate:b.date || "", deletedAt:new Date().toISOString(), note
    });
    S.stock = S.stock.filter(x => x.id !== id);
    save(); closeSheet(); stockTab = "deleted"; view = "stock"; render(); toast(t("stockDeleted"));
    return;
  }
  else if(a === "del-bin"){
    S.recycleBin = (S.recycleBin || []).filter(x => x.id !== id);
    save(); render(); toast(t("deleted")); return;
  }
  else return;
  save(); render(); toast(t("movedToBin"));
}

/* ---------------- Bottom sheet ---------------- */
function openSheet(html){
  const host = document.getElementById("sheet-host");
  host.innerHTML = '<div class="sheet-backdrop" id="sheet-backdrop"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>'+html+"</div></div>";
  document.getElementById("sheet-backdrop").addEventListener("click", e => {
    if(e.target.id === "sheet-backdrop") closeSheet();
  });
}
function closeSheet(){ stopScanner(); document.getElementById("sheet-host").innerHTML = ""; }
function sheetHead(ic, title, sub){
  return "<h2>"+icon(ic)+esc(title)+"</h2>"+(sub ? '<p class="sub">'+esc(sub)+"</p>" : "");
}
function formActions(submitLabel){
  return '<div class="sheet-actions"><button type="button" class="btn secondary" data-action="close-sheet">'+esc(t("cancel"))+
    '</button><button type="submit" class="btn">'+icon("check")+esc(submitLabel || t("save"))+"</button></div>";
}
const field = (label, inner) => '<div class="field"><label>'+esc(label)+"</label>"+inner+"</div>";
const textIn = (name, ph, val, type) =>
  '<input name="'+name+'" type="'+(type || "text")+'" placeholder="'+esc(ph || "")+'" value="'+esc(val || "")+'" autocomplete="off">';
const numIn = (name, ph, val) =>
  '<input name="'+name+'" type="number" inputmode="decimal" min="0" step="any" placeholder="'+esc(ph || "0")+'" value="'+esc(val == null ? "" : val)+'">';

/* ---------------- Render: shell ---------------- */
function render(){
  document.documentElement.lang = S.lang;
  document.documentElement.dataset.theme = S.theme;
  const tabs = isStaff()
    ? [["home","home"],["stock","box"],["sell","cart"]]
    : [["home","home"],["stock","box"],["sell","cart"],["people","users"],["more","grid"]];
  if(isStaff() && !["home","stock","sell"].includes(view)) view = "home";

  document.getElementById("app").innerHTML =
    '<header class="header">' +
      '<div class="logo">M</div>' +
      '<div class="titles"><div class="app-name">MasterKhata</div><div class="app-sub">'+esc(t("sub"))+"</div></div>" +
      (isStaff() ? '<span class="staff-chip">'+esc(t("staff"))+"</span>" : "") +
      '<button class="icon-btn" id="lang-btn" aria-label="'+esc(t("language"))+'">'+icon("globe")+
        '<span class="badge">'+(S.lang === "bn" ? "অ" : "A")+"</span></button>" +
      '<button class="icon-btn" id="theme-btn" aria-label="'+esc(t("theme"))+'">'+
        icon(S.theme === "dark" ? "sun" : "moon")+"</button>" +
    "</header>" +
    '<main class="main"><div class="view" id="view">'+renderView()+"</div></main>" +
    '<nav class="tabbar">' + tabs.map(([v,ic]) =>
      '<button data-action="tab" data-view="'+v+'" class="'+(view === v ? "active" : "")+'">'+icon(ic)+"<span>"+esc(t(v))+"</span></button>"
    ).join("") + "</nav>";

  scrollActiveSeg();
  document.getElementById("lang-btn").addEventListener("click", e => {
    e.currentTarget.classList.add("spinning");
    setTimeout(() => { S.lang = S.lang === "bn" ? "en" : "bn"; save(); render(); }, 180);
  });
  document.getElementById("theme-btn").addEventListener("click", e => {
    e.currentTarget.classList.add("spinning");
    setTimeout(() => { S.theme = S.theme === "dark" ? "light" : "dark"; save(); render(); }, 180);
  });
}
function renderView(){
  if(view === "stock") return viewStock();
  if(view === "sell") return viewSell();
  if(view === "people") return viewPeople();
  if(view === "more") return viewMore();
  return viewHome();
}

/* ---------------- Home ---------------- */
function viewHome(){
  const agg = stockAgg();
  const low = agg.filter(x => x.qty <= 2);
  const recent = S.transactions.slice(0, 6);
  const isEmpty = !S.models.length && !S.transactions.length && !S.banks.length && !S.cash;

  let h = "";
  if(isStaff()){
    const me = S.staff.find(x => x.id === S.currentStaff);
    h += '<div class="hero"><div class="label">'+icon("id")+esc(t("welcomeStaff"))+", "+esc(me ? me.name : "")+
      '</div><div class="amount" style="font-size:26px">'+stockQtyTotal()+" "+esc(t("pcs"))+" "+esc(t("stockCount"))+"</div>"+
      '<div class="row"><div class="mini"><div class="k">'+icon("box")+esc(t("stock"))+'</div><div class="v">'+agg.length+"</div></div>"+
      '<div class="mini"><div class="k">'+icon("alert")+esc(t("lowStock"))+'</div><div class="v">'+low.length+"</div></div></div></div>";
  } else {
    h += '<div class="hero"><div class="label">'+icon("wallet")+esc(t("totalBalance"))+
      '</div><div class="amount">'+money(totalBalance())+"</div>"+
      '<div class="row"><div class="mini"><div class="k">'+icon("cash")+esc(t("cash"))+'</div><div class="v">'+money(S.cash)+"</div></div>"+
      '<div class="mini"><div class="k">'+icon("bank")+esc(t("bank"))+'</div><div class="v">'+money(bankTotal())+"</div></div></div></div>"+
      '<div class="grid2">'+
        '<div class="stat"><div class="k">'+icon("box")+esc(t("stockValue"))+'</div><div class="v">'+money(stockValueTotal())+"</div></div>"+
        '<div class="stat'+(low.length ? " warn" : "")+'"><div class="k">'+icon("alert")+esc(t("lowStock"))+'</div><div class="v">'+low.length+" / "+stockQtyTotal()+" "+esc(t("pcs"))+"</div></div>"+
      "</div>";
  }

  h += '<h3 class="section-title">'+icon("plus")+esc(t("quick"))+"</h3><div class=\"quick\">"+
    '<button data-action="open-stockin"><span class="qic q-teal">'+icon("box")+"</span>"+esc(t("stockIn"))+"</button>"+
    '<button data-action="tab" data-view="sell"><span class="qic q-indigo">'+icon("cart")+"</span>"+esc(t("sale"))+"</button>"+
    '<button data-action="open-model"><span class="qic q-blue">'+icon("phone")+"</span>"+esc(t("newModel"))+"</button>"+
    (isStaff()
      ? '<button data-action="exit-staff"><span class="qic q-amber">'+icon("logout")+"</span>"+esc(t("exitStaff"))+"</button>"
      : '<button data-action="open-expense"><span class="qic q-rose">'+icon("receipt")+"</span>"+esc(t("expense"))+"</button>")+
    "</div>";

  if(isEmpty && !isStaff()){
    h += '<h3 class="section-title">'+icon("layers")+esc(t("guide"))+'</h3><div class="card">'+
      [["1",t("g1t"),t("g1s")],["2",t("g2t"),t("g2s")],["3",t("g3t"),t("g3s")]]
        .map(g => '<div class="guide-step"><div class="num">'+g[0]+'</div><div><div class="t">'+esc(g[1])+'</div><div class="s">'+esc(g[2])+"</div></div></div>").join("")+
      "</div>";
  }

  if(low.length){
    h += '<h3 class="section-title">'+icon("alert")+esc(t("lowStock"))+'</h3><div class="card">'+
      low.map(x => '<div class="row-item"><div class="avatar">'+icon("phone")+'</div><div class="grow"><div class="t">'+
        esc(modelLabel(modelById(x.modelId)))+'</div><div class="s">'+esc(t("available"))+": "+x.qty+" "+esc(t("pcs"))+
        '</div></div><span class="pill rose">'+x.qty+" "+esc(t("pcs"))+"</span></div>").join("")+"</div>";
  }

  if(recent.length && !isStaff()){
    const ic = { sale:"cart", purchase:"truck", expense:"receipt", income:"cash", adjust:"swap" };
    h += '<h3 class="section-title">'+icon("history")+esc(t("recent"))+'</h3><div class="card">'+
      recent.map(x => '<div class="row-item"><div class="avatar">'+icon(ic[x.type] || "history")+
        '</div><div class="grow"><div class="t">'+esc(x.label)+'</div><div class="s">'+esc(x.date)+
        '</div></div><div class="end"><div class="amt '+(x.amount >= 0 ? "pos" : "neg")+'">'+
        (x.amount >= 0 ? "+" : "−")+money(Math.abs(x.amount))+"</div></div></div>").join("")+"</div>";
  }
  return h;
}

/* ---------------- Stock: models / current stock / options ---------------- */
function segBtns(current, items, action){
  return '<div class="seg seg-scroll" role="tablist">'+items.map(([v,ic,label], i) =>
    '<button data-action="'+action+'" data-v="'+v+'" data-seg="'+i+'" class="seg-item'+(current === v ? " active" : "")+'">'+icon(ic)+"<span>"+esc(label)+"</span></button>"
  ).join("")+"</div>";
}
function scrollActiveSeg(){
  document.querySelectorAll(".seg-scroll").forEach(seg => {
    const act = seg.querySelector(".seg-item.active");
    if(act && seg.scrollWidth > seg.clientWidth)
      seg.scrollTo({ left: Math.max(0, act.offsetLeft - (seg.clientWidth - act.offsetWidth) / 2), behavior:"smooth" });
  });
}
function monthLabel(ym){
  const [y,m] = ym.split("-").map(Number);
  const names = S.lang === "bn"
    ? ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"]
    : ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return (names[m-1] || ym) + " " + y;
}
function viewStock(){
  const delCount = (S.deletedStock || []).length;
  const tabs = [["stock","box",t("inStock")], ["models","phone",t("models")], ["options","palette",t("options")]];
  if(!isStaff()) tabs.push(["deleted","trash",t("deletedStock") + (delCount ? " ("+delCount+")" : "")]);
  if(isStaff() && stockTab === "deleted") stockTab = "stock";
  let h = segBtns(stockTab, tabs, "stock-tab");

  if(stockTab === "models"){
    h += S.models.length
      ? '<div class="card">'+S.models.map(m => {
          const q = stockAgg().find(x => x.modelId === m.id);
          return '<div class="row-item"><div class="avatar">'+icon("phone")+'</div><div class="grow"><div class="t">'+
            esc([m.brand,m.name].filter(Boolean).join(" "))+'</div><div class="s">'+
            [m.storage,m.color,m.region].filter(Boolean).map(x => '<span class="pill teal">'+esc(x)+"</span>").join("")+
            '</div></div><div class="end"><div class="amt">'+(q ? q.qty : 0)+" "+esc(t("pcs"))+'</div>'+
            '<div class="row-actions"><button class="icon-act" data-action="edit-model" data-id="'+m.id+'" aria-label="'+esc(t("edit"))+'" title="'+esc(t("edit"))+'">'+icon("edit")+"</button>"+
            holdBtn("del-model", m.id)+"</div></div></div>";
        }).join("")+"</div>"
      : '<div class="empty">'+icon("phone")+"<br>"+esc(t("noModels"))+"</div>";
    h += '<button class="fab" data-action="open-model" aria-label="'+esc(t("addModel"))+'">'+icon("plus")+"</button>";
  }
  else if(stockTab === "options"){
    const block = (title, list, kind, ic) =>
      '<h3 class="section-title">'+icon(ic)+esc(title)+'</h3><div class="card" style="padding:16px">'+
      '<div class="chips">'+list.map(o =>
        '<span class="chip">'+esc(o)+holdBtn("del-opt", o, { kind, icon:"x", cls:"chip-x" })+"</span>"
      ).join("")+"</div>"+
      '<form data-form="add-opt" data-kind="'+kind+'" class="inline-form">'+
      '<input name="value" placeholder="'+esc(t("optPh"))+'" autocomplete="off" class="inline-input">'+
      '<button type="submit" class="btn small">'+icon("plus")+esc(t("addOpt"))+"</button></form></div>";
    h += '<p class="muted" style="margin-bottom:6px">'+esc(t("optHint"))+" "+esc(t("holdDelete"))+"</p>"+
         block(t("brandOpts"), S.brandOptions, "brand", "tag")+
         block(t("storageOpts"), S.storageOptions, "storage", "layers")+
         block(t("colorOpts"), S.colorOptions, "color", "palette")+
         block(t("variantOpts"), S.variantOptions, "variant", "globe");
  }
  else if(stockTab === "deleted"){
    h += '<p class="muted" style="margin-bottom:12px;line-height:1.6">'+esc(t("deletedStockHint"))+"</p>";
    const arch = (S.deletedStock || []).slice().sort((a,b) => String(b.deletedAt).localeCompare(String(a.deletedAt)));
    if(!arch.length){
      h += '<div class="empty">'+icon("trash")+"<br>"+esc(t("noDeletedStock"))+"</div>";
    } else {
      const months = {};
      arch.forEach(x => { const ym = String(x.deletedAt || "").slice(0,7); (months[ym] = months[ym] || []).push(x); });
      Object.keys(months).sort().reverse().forEach(ym => {
        const rows = months[ym];
        const mQty = rows.reduce((a,x) => a + (x.qty || 0), 0);
        const mVal = rows.reduce((a,x) => a + (x.qty || 0) * (x.buyPrice || 0), 0);
        h += '<h3 class="section-title">'+icon("history")+esc(monthLabel(ym))+
          ' <span class="pill rose">'+esc(t("monthTotal"))+": "+mQty+" "+esc(t("pcs"))+" · "+money(mVal)+"</span></h3>";
        h += '<div class="card">'+rows.map(x =>
          '<div class="row-item"><div class="avatar">'+icon("trash")+'</div><div class="grow"><div class="t">'+esc(x.label)+
          '</div><div class="s">'+x.qty+" "+esc(t("pcs"))+" · "+esc(t("buyPrice"))+": "+money(x.buyPrice)+
          " · "+esc(t("sellPrice"))+": "+money(x.sellPrice)+"</div>"+
          (x.imei ? '<div class="s">'+icon("barcode")+" IMEI: "+esc(x.imei)+"</div>" : "")+
          (x.sku ? '<div class="s">SKU: '+esc(x.sku)+"</div>" : "")+
          '<div class="s">'+(x.supplierName ? esc(t("supplier"))+": "+esc(x.supplierName)+" · " : "")+
          (x.stockDate ? esc(t("stockDate"))+": "+esc(x.stockDate)+" · " : "")+
          esc(t("deletedOn"))+": "+esc(String(x.deletedAt || "").slice(0,10))+"</div>"+
          '<div class="note-box">'+icon("receipt")+"<span><b>"+esc(t("reason"))+":</b> "+esc(x.note || "—")+"</span></div>"+
          '</div><span class="pill rose">'+x.qty+" "+esc(t("pcs"))+"</span></div>").join("")+"</div>";
      });
    }
  }
  else {
    const batches = S.stock.filter(b => b.qty > 0);
    h += batches.length
      ? '<div class="card">'+batches.map(b => {
          const m = modelById(b.modelId);
          const supplier = b.supplierId ? personById(b.supplierId) : null;
          return '<div class="row-item"><div class="avatar">'+icon("phone")+'</div><div class="grow"><div class="t">'+
            esc(modelLabel(m))+'</div><div class="s">'+
            (isStaff() ? "" : esc(t("buyPrice"))+": "+money(b.buyPrice)+" · ")+
            esc(t("sellPrice"))+": "+money(b.sellPrice)+"</div>"+
            (b.imei ? '<div class="s">'+icon("barcode")+" IMEI: "+esc(b.imei)+"</div>" : "")+
            (b.sku ? '<div class="s">SKU: '+esc(b.sku)+"</div>" : "")+
            (supplier || b.date ? '<div class="s">'+(supplier ? esc(t("supplier"))+": "+esc(supplier.name) : "")+
              (supplier && b.date ? " · " : "")+(b.date ? esc(b.date) : "")+"</div>" : "")+
            '</div><div class="end"><span class="pill '+(b.qty <= 2 ? "rose" : "teal")+'">'+
            b.qty+" "+esc(t("pcs"))+"</span>"+
            (isStaff() ? "" :
            '<div class="row-actions" style="justify-content:flex-end;margin-top:4px">'+
              '<button class="icon-act" data-action="edit-stock" data-id="'+b.id+'" aria-label="'+esc(t("editStock"))+'" title="'+esc(t("editStock"))+'">'+icon("edit")+"</button>"+
              '<button class="icon-act danger" data-action="delete-stock" data-id="'+b.id+'" aria-label="'+esc(t("deleteStock"))+'" title="'+esc(t("deleteStock"))+'">'+icon("trash")+"</button>"+
            "</div>")+
            "</div></div>";
        }).join("")+"</div>"
      : '<div class="empty">'+icon("box")+"<br>"+esc(t("noStock"))+"</div>";
    h += '<button class="fab" data-action="open-stockin" aria-label="'+esc(t("stockIn"))+'">'+icon("plus")+"</button>";
  }
  return h;
}

/* ---------------- Sell / memo ---------------- */
function viewSell(){
  const agg = stockAgg();
  if(!agg.length) return '<div class="empty">'+icon("cart")+"<br>"+esc(t("noStock"))+"</div>"+
    '<button class="btn" style="margin-top:16px" data-action="open-stockin">'+icon("box")+esc(t("stockIn"))+"</button>";
  return '<h3 class="section-title" style="margin-top:2px">'+icon("receipt")+esc(t("newSale"))+"</h3>"+
  '<form data-form="sale" class="card" style="padding:18px">'+
    field(t("selectStock"), '<select name="modelId" id="sale-model" required>'+
      agg.map(x => '<option value="'+x.modelId+'" data-price="'+(x.sellPrice || 0)+'" data-qty="'+x.qty+'">'+
        esc(modelLabel(modelById(x.modelId)))+" — "+x.qty+" "+esc(t("pcs"))+"</option>").join("")+"</select>")+
    '<div class="field-row">'+
      field(t("qty"), numIn("qty", "1", 1))+
      field(t("sellPrice"), numIn("price", "0", agg[0].sellPrice || ""))+
    "</div>"+
    field(t("customerPhone"), textIn("phone", "01XXXXXXXXX", "", "tel"))+
    '<p class="hint ok" id="autofill-hint" style="display:none;margin:-6px 0 12px">'+esc(t("autofill"))+"</p>"+
    field(t("customerName"), textIn("cname", t("name")))+
    field(t("customerAddr"), textIn("caddr", t("address")))+
    (isStaff() ? "" : field(t("payTo"), '<select name="source">'+sourceOptions(false)+"</select>"))+
    '<button type="submit" class="btn">'+icon("receipt")+esc(t("createMemo"))+"</button>"+
  "</form>";
}
function bindSellForm(){
  const sel = document.getElementById("sale-model");
  if(sel) sel.addEventListener("change", () => {
    const opt = sel.options[sel.selectedIndex];
    const price = document.querySelector('[name="price"]');
    if(price && opt) price.value = opt.dataset.price || "";
  });
  const phone = document.querySelector('[name="phone"]');
  if(phone) phone.addEventListener("input", () => {
    const p = S.people.find(x => x.phone && x.phone === phone.value.trim());
    const hint = document.getElementById("autofill-hint");
    if(p){
      document.querySelector('[name="cname"]').value = p.name || "";
      document.querySelector('[name="caddr"]').value = p.address || "";
      if(hint) hint.style.display = "block";
    } else if(hint) hint.style.display = "none";
  });
}
function showMemo(memo, customer){
  openSheet(sheetHead("receipt", t("memo"))+
    '<div class="memo"><div class="m-head"><div class="n">MasterKhata</div><div class="muted">'+esc(t("date"))+": "+esc(memo.date)+"</div></div>"+
    "<table>"+
      "<tr><td>"+esc(t("name"))+"</td><td>"+esc(customer.name || "—")+"</td></tr>"+
      "<tr><td>"+esc(t("phone"))+"</td><td>"+esc(customer.phone || "—")+"</td></tr>"+
      (customer.address ? "<tr><td>"+esc(t("address"))+"</td><td>"+esc(customer.address)+"</td></tr>" : "")+
      "<tr><td>"+esc(memo.label)+" × "+memo.qty+"</td><td>"+money(memo.price)+" / "+esc(t("pcs"))+"</td></tr>"+
    "</table>"+
    '<div class="total"><span>'+esc(t("total"))+"</span><span>"+money(memo.total)+"</span></div></div>"+
    '<div class="sheet-actions"><button class="btn" data-action="close-sheet">'+icon("check")+esc(t("close"))+"</button></div>");
}

/* ---------------- People: customers / suppliers ---------------- */
function rolePill(p){
  if(p.isCustomer && p.isSupplier) return '<span class="pill amber">'+esc(t("dualRole"))+"</span>";
  if(p.isSupplier) return '<span class="pill indigo">'+esc(t("supplierOnly"))+"</span>";
  return '<span class="pill teal">'+esc(t("customerOnly"))+"</span>";
}
function viewPeople(){
  let h = segBtns(peopleTab, [
    ["customers","users",t("customers")], ["suppliers","truck",t("suppliers")], ["all","grid",t("all")]
  ], "people-tab");
  h += '<div class="search-box">'+icon("search")+'<input id="people-search" placeholder="'+esc(t("search"))+'" value="'+esc(searchQ)+'"></div>';
  let list = S.people.filter(p =>
    peopleTab === "all" ? true : peopleTab === "customers" ? p.isCustomer : p.isSupplier);
  if(searchQ) list = list.filter(p =>
    (p.name + " " + (p.phone || "")).toLowerCase().includes(searchQ.toLowerCase()));
  h += list.length
    ? '<div class="card">'+list.map(p =>
        '<div class="row-item"><div class="avatar">'+esc((p.name || "?").trim().charAt(0).toUpperCase())+
        '</div><div class="grow"><div class="t">'+esc(p.name)+'</div><div class="s">'+esc(p.phone || "")+
        (p.address ? " · "+esc(p.address) : "")+'</div><div style="margin-top:5px">'+rolePill(p)+"</div></div>"+
        '<div class="end" style="display:flex;flex-direction:column;align-items:flex-end;gap:7px">'+
          (p.isCustomer
            ? '<label class="switch" title="'+esc(t("asSupplier"))+'"><input type="checkbox" data-action-change="toggle-supplier" data-id="'+p.id+'" '+(p.isSupplier ? "checked" : "")+'><span class="track"></span></label>'+
              '<span class="muted" style="font-size:11px">'+esc(t("asSupplier"))+"</span>"
            : "")+
          '<div class="row-actions"><button class="icon-act" data-action="edit-person" data-id="'+p.id+'" aria-label="'+esc(t("edit"))+'" title="'+esc(t("edit"))+'">'+icon("edit")+"</button>"+
          '<button class="btn small secondary" data-action="person-report" data-id="'+p.id+'">'+icon("chart")+esc(t("report"))+"</button>"+
          holdBtn("del-person", p.id)+"</div>"+
        "</div></div>").join("")+"</div>"
    : '<div class="empty">'+icon("users")+"<br>"+esc(t("noPeople"))+"</div>";
  h += '<button class="fab" data-action="open-person" aria-label="'+
    esc(peopleTab === "suppliers" ? t("addSupplier") : t("addCustomer"))+'">'+icon("plus")+"</button>";
  return h;
}
function personReportSheet(p){
  const sub = p.name + (p.phone ? " · " + p.phone : "") + (p.address ? " · " + p.address : "");
  const title = p.isCustomer && p.isSupplier ? t("report")
    : p.isSupplier ? t("supplierReport") : t("customerReport");
  let h = sheetHead(p.isSupplier && !p.isCustomer ? "truck" : "users", title, sub);

  if(p.isCustomer){
    const sales = S.memos.filter(m => m.customerId === p.id);
    const total = sales.reduce((a,m) => a + m.total, 0);
    h += '<h3 class="section-title" style="margin-top:4px">'+icon("cart")+esc(t("boughtByCustomer"))+"</h3>";
    h += sales.length
      ? '<div class="card">'+sales.map(m =>
          '<div class="row-item"><div class="avatar">'+icon("phone")+'</div><div class="grow"><div class="t">'+esc(m.label)+
          '</div><div class="s">'+esc(m.date)+" · × "+m.qty+" · "+money(m.price)+" / "+esc(t("pcs"))+
          '</div><div class="s">'+esc(t("paidVia"))+": "+esc(sourceLabel(m.source))+
          '</div></div><div class="amt pos">'+money(m.total)+"</div></div>").join("")+"</div>"+
        '<div class="stat" style="margin-top:12px"><div class="k">'+icon("wallet")+esc(t("totalSoldTo"))+
        " ("+sales.length+")"+'</div><div class="v">'+money(total)+"</div></div>"
      : '<div class="empty">'+icon("cart")+"<br>"+esc(t("noSalesTo"))+"</div>";
  }
  if(p.isSupplier){
    const buys = S.transactions.filter(x => x.type === "purchase" && x.personId === p.id);
    const total = buys.reduce((a,x) => a + Math.abs(x.amount), 0);
    h += '<h3 class="section-title">'+icon("truck")+esc(t("boughtFrom"))+"</h3>";
    h += buys.length
      ? '<div class="card">'+buys.map(x =>
          '<div class="row-item"><div class="avatar">'+icon("phone")+'</div><div class="grow"><div class="t">'+esc(x.label)+
          '</div><div class="s">'+esc(x.date)+(x.qty ? " · × "+x.qty : "")+
          (x.qty ? " · "+money(Math.abs(x.amount) / x.qty)+" / "+esc(t("pcs")) : "")+
          '</div><div class="s">'+esc(t("paymentMethod"))+": "+esc(paymentsLabel(x.payments, x.source))+
          '</div></div><div class="amt neg">'+money(Math.abs(x.amount))+"</div></div>").join("")+"</div>"+
        '<div class="stat" style="margin-top:12px"><div class="k">'+icon("wallet")+esc(t("totalBought"))+
        " ("+buys.length+")"+'</div><div class="v">'+money(total)+"</div></div>"
      : '<div class="empty">'+icon("truck")+"<br>"+esc(t("noPurchases"))+"</div>";
  }
  h += '<div class="sheet-actions"><button class="btn" data-action="close-sheet">'+icon("check")+esc(t("close"))+"</button></div>";
  openSheet(h);
}

/* ---------------- More: money / expenses / report / staff ---------------- */
function viewMore(){
  const binCount = (S.recycleBin || []).length;
  let h = segBtns(moreTab, [
    ["money","wallet",t("money")], ["expenses","receipt",t("expense")],
    ["report","chart",t("report")], ["staff","id",t("staff")],
    ["bin","trash",t("recycleBin") + (binCount ? " ("+binCount+")" : "")]
  ], "more-tab");

  if(moreTab === "money"){
    h += '<div class="hero"><div class="label">'+icon("wallet")+esc(t("totalBalance"))+
      '</div><div class="amount">'+money(totalBalance())+"</div>"+
      '<div class="row"><div class="mini"><div class="k">'+icon("cash")+esc(t("cash"))+'</div><div class="v">'+money(S.cash)+"</div></div>"+
      '<div class="mini"><div class="k">'+icon("bank")+esc(t("bank"))+'</div><div class="v">'+money(bankTotal())+"</div></div></div></div>";
    h += '<h3 class="section-title">'+icon("cash")+esc(t("setCash"))+'</h3><form data-form="set-cash" class="card inline-form" style="padding:16px">'+
      '<input name="amount" type="number" inputmode="decimal" min="0" step="any" value="'+S.cash+'" class="inline-input">'+
      '<button type="submit" class="btn small">'+icon("check")+esc(t("save"))+"</button></form>";
    h += '<h3 class="section-title">'+icon("bank")+esc(t("banks"))+"</h3>";
    h += S.banks.length
      ? '<div class="card">'+S.banks.map(b =>
          '<div class="row-item"><div class="avatar">'+icon("bank")+'</div><div class="grow"><div class="t">'+esc(b.name)+
          '</div><div class="s">'+esc(t("balance"))+'</div></div><div class="end"><div class="amt">'+money(b.balance)+"</div>"+
          '<button data-action="open-bank-balance" data-id="'+b.id+'" style="color:var(--teal);font-weight:700;font-size:12.5px;padding:5px">'+esc(t("setBalance"))+"</button></div></div>"
        ).join("")+"</div>"
      : '<div class="empty">'+icon("bank")+"<br>"+esc(t("noBanks"))+"</div>";
    h += '<button class="btn secondary" style="margin-top:14px" data-action="open-bank">'+icon("plus")+esc(t("addBank"))+"</button>";
  }

  else if(moreTab === "expenses"){
    h += '<h3 class="section-title" style="margin-top:2px">'+icon("tag")+esc(t("expenseHeads"))+'</h3><div class="card" style="padding:16px">'+
      (S.expenseHeads.length
        ? '<div class="chips">'+S.expenseHeads.map(x =>
            '<span class="chip">'+esc(x.name)+holdBtn("del-head", x.id, { icon:"x", cls:"chip-x" })+"</span>").join("")+"</div>"
        : '<p class="muted">'+esc(t("headName"))+"</p>")+
      '<form data-form="add-head" class="inline-form">'+
      '<input name="name" placeholder="'+esc(t("headName"))+'" autocomplete="off" class="inline-input">'+
      '<button type="submit" class="btn small">'+icon("plus")+esc(t("addHead"))+"</button></form></div>";
    h += '<button class="btn" style="margin-top:14px" data-action="open-expense">'+icon("receipt")+esc(t("newExpense"))+"</button>";
    h += '<h3 class="section-title">'+icon("history")+esc(t("expenses"))+"</h3>";
    h += S.expenses.length
      ? '<div class="card">'+S.expenses.slice(0, 30).map(x => {
          const head = S.expenseHeads.find(y => y.id === x.headId);
          const src = x.source === "cash" ? t("cash") : (bankById(x.source) || {}).name || t("bank");
          return '<div class="row-item"><div class="avatar">'+icon("receipt")+'</div><div class="grow"><div class="t">'+
            esc(head ? head.name : "—")+'</div><div class="s">'+esc(x.date)+" · "+esc(src)+(x.note ? " · "+esc(x.note) : "")+
            '</div></div><div class="amt neg">−'+money(x.amount)+"</div></div>";
        }).join("")+"</div>"
      : '<div class="empty">'+icon("receipt")+"<br>"+esc(t("noExpenses"))+"</div>";
  }

  else if(moreTab === "report"){
    const income = S.transactions.filter(x => x.type === "sale").reduce((a,x) => a + x.amount, 0);
    const spent = S.expenses.reduce((a,x) => a + x.amount, 0);
    const purchases = S.transactions.filter(x => x.type === "purchase").reduce((a,x) => a + Math.abs(x.amount), 0);
    const cogs = S.memos.reduce((a,m) => a + (m.cost || 0), 0);
    const card = (kind, ic, label, val, cls) =>
      '<button type="button" class="stat report-card" data-action="report-detail" data-kind="'+kind+'">'+
      '<span class="k">'+icon(ic)+esc(label)+'</span><span class="v '+(cls || "")+'">'+money(val)+"</span>"+
      '<span class="tap-hint">'+esc(t("report"))+" ›</span></button>";
    h += '<p class="muted" style="margin-bottom:10px">'+esc(t("tapForReport"))+"</p>"+
      '<div class="grid2" style="margin-top:0">'+
      card("income","cart",t("income"),income,"pos")+
      card("expense","receipt",t("spent"),spent,"neg")+
      card("purchase","truck",t("purchases"),purchases,"")+
      card("profit","chart",t("estProfit"),income - cogs - spent,"")+
      "</div>";

    const byHead = {};
    S.expenses.forEach(x => { byHead[x.headId] = (byHead[x.headId] || 0) + x.amount; });
    const headRows = Object.entries(byHead).sort((a,b) => b[1] - a[1]);
    if(headRows.length){
      const max = headRows[0][1] || 1;
      h += '<h3 class="section-title">'+icon("receipt")+esc(t("expenseByHead"))+'</h3><div class="card" style="padding:16px">'+
        headRows.map(([id,amt]) => {
          const head = S.expenseHeads.find(y => y.id === id);
          return '<div class="bar-row"><div class="bl"><span>'+esc(head ? head.name : "—")+"</span><span>"+money(amt)+
            '</span></div><div class="bar"><i class="rose" style="width:'+Math.round(amt / max * 100)+'%"></i></div></div>';
        }).join("")+"</div>";
    }
    const soldMap = {};
    S.memos.forEach(m => { soldMap[m.label] = (soldMap[m.label] || 0) + m.qty; });
    const soldRows = Object.entries(soldMap).sort((a,b) => b[1] - a[1]).slice(0, 5);
    if(soldRows.length){
      h += '<h3 class="section-title">'+icon("phone")+esc(t("topSelling"))+'</h3><div class="card">'+
        soldRows.map(([label,q]) => '<div class="row-item"><div class="avatar">'+icon("phone")+
          '</div><div class="grow"><div class="t">'+esc(label)+'</div></div><span class="pill teal">'+
          q+" "+esc(t("pcs"))+" "+esc(t("sold"))+"</span></div>").join("")+"</div>";
    }
    if(!S.transactions.length) h += '<div class="empty" style="margin-top:14px">'+icon("chart")+"<br>"+esc(t("guide"))+"</div>";
  }

  else if(moreTab === "staff"){
    h += '<p class="muted" style="margin-bottom:12px;line-height:1.6">'+esc(t("staffHint"))+"</p>";
    h += S.staff.length
      ? '<div class="card">'+S.staff.map(x =>
          '<div class="row-item"><div class="avatar">'+icon("id")+'</div><div class="grow"><div class="t">'+esc(x.name)+
          '</div><div class="s">'+esc(t("staffId"))+": "+esc(x.staffId)+'</div></div>'+
          holdBtn("del-staff", x.id)+"</div>"
        ).join("")+"</div>"
      : '<div class="empty">'+icon("id")+"<br>"+esc(t("noStaff"))+"</div>";
    h += '<button class="btn secondary" style="margin-top:14px" data-action="open-staff">'+icon("plus")+esc(t("addStaff"))+"</button>";
    if(S.staff.length)
      h += '<button class="btn" style="margin-top:12px" data-action="open-staff-login">'+icon("lock")+esc(t("staffMode"))+"</button>";
  }

  else if(moreTab === "bin"){
    const kindIcon = { model:"phone", person:"users", staff:"id", head:"tag", option:"layers" };
    h += '<p class="muted" style="margin-bottom:12px;line-height:1.6">'+esc(t("binHint"))+" "+esc(t("holdDelete"))+"</p>";
    h += (S.recycleBin || []).length
      ? '<div class="card">'+S.recycleBin.map(x =>
          '<div class="row-item"><div class="avatar">'+icon(kindIcon[x.kind] || "trash")+
          '</div><div class="grow"><div class="t">'+esc(x.label)+'</div><div class="s">'+
          esc(t("deletedOn"))+": "+new Date(x.deletedAt).toISOString().slice(0, 10)+
          " · "+esc(t("autoDeleteIn"))+" "+esc(binTimeLeft(x.deletedAt))+"</div></div>"+
          '<div class="end" style="display:flex;flex-direction:column;align-items:flex-end;gap:7px">'+
            '<button class="btn small secondary" data-action="restore-bin" data-id="'+x.id+'">'+icon("history")+esc(t("restore"))+"</button>"+
            holdBtn("del-bin", x.id, { text:t("deleteForever"), cls:"wide" })+
          "</div></div>").join("")+"</div>"
      : '<div class="empty">'+icon("trash")+"<br>"+esc(t("binEmpty"))+"</div>";
  }
  return h;
}

/* ---------------- Report detail breakdowns ---------------- */
function groupSum(items, keyFn, amtFn){
  const map = {};
  items.forEach(x => { const k = keyFn(x) || "—"; map[k] = (map[k] || 0) + amtFn(x); });
  return Object.entries(map).sort((a,b) => Math.abs(b[1]) - Math.abs(a[1]));
}
function breakdownSection(title, ic, rows, barCls, valCls){
  let h = '<h3 class="section-title" style="margin-top:14px">'+icon(ic)+esc(title)+"</h3>";
  if(!rows.length) return h + '<div class="empty">'+esc(t("noData"))+"</div>";
  const max = Math.max.apply(null, rows.map(r => Math.abs(r[1])).concat([1]));
  return h + '<div class="card" style="padding:16px">'+rows.map(([label,amt]) =>
    '<div class="bar-row"><div class="bl"><span>'+esc(label)+'</span><span class="'+(valCls || "")+'">'+money(amt)+
    '</span></div><div class="bar"><i class="'+(barCls || "")+'" style="width:'+
    Math.max(2, Math.round(Math.abs(amt) / max * 100))+'%"></i></div></div>').join("")+"</div>";
}
function reportDetailSheet(kind){
  const income = S.transactions.filter(x => x.type === "sale").reduce((a,x) => a + x.amount, 0);
  const spent = S.expenses.reduce((a,x) => a + x.amount, 0);
  const purchases = S.transactions.filter(x => x.type === "purchase").reduce((a,x) => a + Math.abs(x.amount), 0);
  const cogs = S.memos.reduce((a,m) => a + (m.cost || 0), 0);
  const headName = id => { const hd = S.expenseHeads.find(y => y.id === id); return hd ? hd.name : "—"; };
  const personName = id => { const pp = personById(id); return pp ? pp.name : "—"; };
  let title, ic, total, body = "";

  if(kind === "income"){
    title = t("incomeReport"); ic = "cart"; total = income;
    body += breakdownSection(t("byProduct"), "phone",
      groupSum(S.memos, m => m.label, m => m.total), "", "pos");
    body += breakdownSection(t("byCustomer"), "users",
      groupSum(S.memos, m => personName(m.customerId), m => m.total), "", "pos");
    body += breakdownSection(t("bySource"), "wallet",
      groupSum(S.memos, m => sourceLabel(m.source), m => m.total), "", "pos");
  }
  else if(kind === "expense"){
    title = t("expenseReport"); ic = "receipt"; total = spent;
    body += breakdownSection(t("expenseByHead"), "tag",
      groupSum(S.expenses, x => headName(x.headId), x => x.amount), "rose", "neg");
    body += breakdownSection(t("bySource"), "wallet",
      groupSum(S.expenses, x => sourceLabel(x.source), x => x.amount), "rose", "neg");
  }
  else if(kind === "purchase"){
    title = t("purchaseReport"); ic = "truck"; total = purchases;
    const buys = S.transactions.filter(x => x.type === "purchase");
    body += breakdownSection(t("bySupplier"), "truck",
      groupSum(buys, x => personName(x.personId), x => Math.abs(x.amount)), "", "");
    body += breakdownSection(t("byProduct"), "phone",
      groupSum(buys, x => x.label, x => Math.abs(x.amount)), "", "");
    const payParts = [];
    buys.forEach(x => {
      if(x.payments && x.payments.length) x.payments.forEach(pp => payParts.push(pp));
      else payParts.push({ source:x.source, amount:Math.abs(x.amount) });
    });
    body += breakdownSection(t("bySource"), "wallet",
      groupSum(payParts, pp => sourceLabel(pp.source), pp => pp.amount), "", "");
  }
  else {
    title = t("profitReport"); ic = "chart"; total = income - cogs - spent;
    const line = (label, val, cls) =>
      '<div class="row-item"><div class="grow"><div class="t">'+esc(label)+
      '</div></div><div class="amt '+(cls || "")+'">'+money(val)+"</div></div>";
    body += '<div class="card" style="margin-top:6px">'+
      line(t("salesIncome"), income, "pos")+
      line(t("productCost"), -cogs, "neg")+
      line(t("grossProfit"), income - cogs, "")+
      line(t("spent"), -spent, "neg")+
      line(t("netProfit"), income - cogs - spent, (income - cogs - spent) >= 0 ? "pos" : "neg")+
      "</div>";
    body += breakdownSection(t("profitByProduct"), "phone",
      groupSum(S.memos, m => m.label, m => m.total - (m.cost || 0)), "", "");
    body += breakdownSection(t("expenseByHead"), "tag",
      groupSum(S.expenses, x => headName(x.headId), x => x.amount), "rose", "neg");
  }

  openSheet(sheetHead(ic, title)+
    '<div class="stat"><div class="k">'+icon(ic)+esc(t("total"))+'</div><div class="v">'+money(total)+"</div></div>"+
    body+
    '<div class="sheet-actions"><button class="btn" data-action="close-sheet">'+icon("check")+esc(t("close"))+"</button></div>");
}

/* Supplier picker: real <select> dropdown (datalist does not open as a
   dropdown on mobile) + a text box for a brand-new supplier name. */
function supplierPicker(selectedId){
  const suppliers = S.people.filter(p => p.isSupplier);
  return '<select name="supplierId">'+
      '<option value="">'+esc(t("searchSupplier"))+"</option>"+
      suppliers.map(p => '<option value="'+p.id+'"'+(p.id === selectedId ? " selected" : "")+">"+
        esc(p.name)+(p.phone ? " · "+esc(p.phone) : "")+"</option>").join("")+
    "</select>"+
    '<input name="supplierSearch" placeholder="'+esc(t("addSupplier"))+" — "+esc(t("name"))+
    '" autocomplete="off" style="margin-top:9px">';
}
function resolveSupplier(get){
  const typed = get("supplierSearch").split("·")[0].trim();
  if(typed){
    let supplier = S.people.find(p => p.isSupplier && p.name.toLowerCase() === typed.toLowerCase());
    if(!supplier){
      supplier = { id:uid(), name:typed, phone:"", address:"", isCustomer:false, isSupplier:true };
      S.people.unshift(supplier);
    }
    return supplier;
  }
  const id = get("supplierId");
  return id ? personById(id) : null;
}

/* Split payment: multiple rows, each cash or a named bank, parts must
   add up to the total buying price. */
function paymentRow(source, amount){
  return '<div class="pay-row">'+
    '<select class="pay-source">'+
      sourceOptions(false, { placeholder:t("selectPayment"), selected:source || "", hideBalances:isStaff() })+
    "</select>"+
    '<input class="pay-amount" type="number" inputmode="decimal" min="0" step="any" placeholder="'+
      esc(t("payAmount"))+'" value="'+esc(amount == null ? "" : amount)+'">'+
    '<button type="button" class="icon-act danger pay-remove" data-action="remove-payment-row" aria-label="×">'+icon("x")+"</button>"+
  "</div>";
}
function paymentSection(payments){
  const rows = (payments && payments.length) ? payments : [{ source:"", amount:"" }];
  return '<div class="field"><label>'+esc(t("payFrom"))+" * — "+esc(t("splitPayment"))+"</label>"+
    '<div id="pay-rows">'+rows.map(p => paymentRow(p.source, p.amount)).join("")+"</div>"+
    '<button type="button" class="btn small secondary" data-action="add-payment-row" style="margin-top:9px">'+
      icon("plus")+esc(t("addPaymentRow"))+"</button>"+
    '<p class="hint" id="pay-total"></p></div>';
}
function readPayments(form, get){
  const rows = form.querySelectorAll ? form.querySelectorAll(".pay-row") : [];
  if(rows && rows.length){
    return Array.from(rows).map(r => ({
      source:(r.querySelector(".pay-source") || {}).value || "",
      amount:num((r.querySelector(".pay-amount") || {}).value)
    }));
  }
  const source = get("source");
  return source ? [{ source, amount:0 }] : [];
}
function validatePayments(payments, totalCost){
  if(!payments.length || payments.some(p => !p.source || p.source === "due"))
    return t("paymentRequired");
  const sum = payments.reduce((a,p) => a + p.amount, 0);
  if(payments.some(p => !(p.amount > 0)) || Math.abs(sum - totalCost) > 0.01)
    return t("splitMismatch")+" — "+t("payTotal")+": "+money(sum)+" / "+money(totalCost);
  return "";
}
function paymentsLabel(payments, fallbackSource){
  if(payments && payments.length)
    return payments.map(p => sourceLabel(p.source)+" "+money(p.amount)).join(" + ");
  return sourceLabel(fallbackSource);
}
function updatePayTotal(){
  const host = document.getElementById("pay-total");
  if(!host) return;
  const qtyEl = document.querySelector('[name="qty"]');
  const buyEl = document.querySelector('[name="buyPrice"]');
  const need = Math.max(1, Math.round(num(qtyEl && qtyEl.value))) * num(buyEl && buyEl.value);
  let sum = 0;
  document.querySelectorAll(".pay-amount").forEach(el => { sum += num(el.value); });
  host.textContent = t("payTotal")+": "+money(sum)+" / "+money(need)+" ("+t("mustEqual")+")";
  host.className = "hint" + (need > 0 && Math.abs(sum - need) <= 0.01 ? " ok" : "");
}

/* ---------------- Sheets (entry forms) ---------------- */
function optionSelect(name, options, current, allowEmpty){
  const list = options.slice();
  if(current && !list.includes(current)) list.unshift(current);   // keep legacy values selectable
  return '<select name="'+name+'">'+(allowEmpty ? '<option value="">—</option>' : "")+
    list.map(o => '<option'+(o === current ? " selected" : "")+">"+esc(o)+"</option>").join("")+"</select>";
}
function openModelSheet(model){
  const m = model || {};
  openSheet(sheetHead("phone", model ? t("editModel") : t("addModel"), t("optHint"))+
  '<form data-form="model"'+(model ? ' data-id="'+model.id+'"' : "")+">"+
    '<div class="field-row">'+field(t("brand"), optionSelect("brand", S.brandOptions, m.brand, true))+
      field(t("modelName"), textIn("name", "iPhone 16 Pro Max", m.name))+"</div>"+
    '<div class="field-row">'+
      field(t("storage"), optionSelect("storage", S.storageOptions, m.storage))+
      field(t("color"), optionSelect("color", S.colorOptions, m.color))+
    "</div>"+
    field(t("region"), optionSelect("region", S.variantOptions, m.region, true))+
    formActions()+
  "</form>");
}
function imeiField(value){
  return '<div class="field"><label>'+esc(t("imei"))+' *</label><div class="imei-row">'+
    '<input name="imei" id="imei-input" inputmode="numeric" placeholder="'+esc(t("imeiPh"))+
    '" value="'+esc(value || "")+'" autocomplete="off">'+
    '<button type="button" class="scan-btn" data-action="scan-imei" aria-label="'+esc(t("scanImei"))+'" title="'+esc(t("scanImei"))+'">'+icon("camera")+"</button></div>"+
    '<p class="hint">'+esc(t("scanImei"))+"</p></div>";
}
function openStockInSheet(){
  if(!S.models.length){ toast(t("noModels")); stockTab = "models"; view = "stock"; render(); return; }
  openSheet(sheetHead("box", t("stockIn"))+
  '<form data-form="stockin" novalidate>'+
    field(t("selectModel"), '<select name="modelId" required>'+
      S.models.map(m => '<option value="'+m.id+'">'+esc(modelLabel(m))+"</option>").join("")+"</select>")+
    '<div class="field-row">'+field(t("qty"), numIn("qty", "1", 1))+
      field(t("buyPrice")+" *", numIn("buyPrice", "100000"))+"</div>"+
    imeiField("")+
    '<div class="field-row">'+field(t("sku"), textIn("sku", t("skuPh")))+
      field(t("sellPrice"), numIn("sellPrice", "0"))+"</div>"+
    field(t("supplier")+" *", supplierPicker(null))+
    paymentSection(null)+
    formActions(t("stockIn"))+
  "</form>");
}
function openEditStockSheet(b){
  openSheet(sheetHead("edit", t("editStock"), modelLabel(modelById(b.modelId)))+
  '<form data-form="edit-stock" data-id="'+b.id+'" novalidate>'+
    field(t("selectModel"), '<select name="modelId" required>'+
      S.models.map(m => '<option value="'+m.id+'"'+(m.id === b.modelId ? " selected" : "")+">"+
        esc(modelLabel(m))+"</option>").join("")+"</select>")+
    '<div class="field-row">'+field(t("qty"), numIn("qty", "1", b.qty))+
      field(t("buyPrice")+" *", numIn("buyPrice", "100000", b.buyPrice))+"</div>"+
    imeiField(b.imei)+
    '<div class="field-row">'+field(t("sku"), textIn("sku", t("skuPh"), b.sku))+
      field(t("sellPrice"), numIn("sellPrice", "0", b.sellPrice))+"</div>"+
    field(t("supplier")+" *", supplierPicker(b.supplierId))+
    paymentSection(b.payments && b.payments.length ? b.payments
      : (b.source && b.source !== "due" ? [{ source:b.source, amount:(b.originalQty || b.qty) * (b.buyPrice || 0) }] : null))+
    formActions()+
  "</form>");
}
function openDeleteStockSheet(b){
  openSheet(sheetHead("trash", t("deleteStock"), modelLabel(modelById(b.modelId))+
      " · "+b.qty+" "+t("pcs")+" · IMEI: "+(b.imei || "—"))+
    '<div class="field"><label>'+esc(t("deleteReason"))+'</label>'+
    '<textarea name="note" id="delete-stock-note" rows="3" placeholder="'+esc(t("deleteReasonPh"))+'"></textarea>'+
    '<p class="hint">'+esc(t("deletedStockHint"))+" "+esc(t("holdDelete"))+"</p></div>"+
    '<div class="sheet-actions"><button type="button" class="btn secondary" data-action="close-sheet">'+
      esc(t("cancel"))+"</button>"+
      holdBtn("del-stock", b.id, { text:t("deleteStock"), cls:"wide btn-danger-hold" })+
    "</div>");
}
/* IMEI barcode scanner: native BarcodeDetector + camera, manual entry fallback. */
let scanStream = null, scanTimer = null;
function stopScanner(){
  if(scanTimer){ clearInterval(scanTimer); scanTimer = null; }
  if(scanStream){ scanStream.getTracks().forEach(tr => tr.stop()); scanStream = null; }
  const ov = document.getElementById("scanner-overlay");
  if(ov) ov.remove();
}
async function openImeiScanner(){
  const input = document.getElementById("imei-input");
  if(!("BarcodeDetector" in window) || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)){
    toast(t("scanUnsupported")); if(input) input.focus(); return;
  }
  stopScanner();
  const ov = document.createElement("div");
  ov.id = "scanner-overlay"; ov.className = "scanner-overlay";
  ov.innerHTML = '<div class="scanner-box"><h2>'+icon("barcode")+esc(t("scanTitle"))+"</h2>"+
    '<p class="sub">'+esc(t("scanAim"))+'</p><div class="scanner-frame"><video id="scanner-video" playsinline muted></video><div class="scan-line"></div></div>'+
    '<p class="hint" id="scanner-status"></p>'+
    '<div class="sheet-actions"><button type="button" class="btn secondary" data-action="close-scanner">'+esc(t("cancel"))+"</button></div></div>";
  document.body.appendChild(ov);
  const status = document.getElementById("scanner-status");
  try{
    scanStream = await navigator.mediaDevices.getUserMedia({ video:{ facingMode:"environment" }, audio:false });
    const video = document.getElementById("scanner-video");
    if(!video){ stopScanner(); return; }
    video.srcObject = scanStream;
    await video.play();
    let formats = ["code_128","code_39","ean_13","ean_8","upc_a","upc_e","itf","qr_code"];
    try{
      const supported = await window.BarcodeDetector.getSupportedFormats();
      formats = formats.filter(f => supported.includes(f));
    }catch(e){}
    const detector = new window.BarcodeDetector(formats.length ? { formats } : undefined);
    scanTimer = setInterval(async () => {
      if(!document.getElementById("scanner-video")){ stopScanner(); return; }
      try{
        const codes = await detector.detect(video);
        if(codes && codes.length && codes[0].rawValue){
          const value = String(codes[0].rawValue).trim();
          stopScanner();
          const inp = document.getElementById("imei-input");
          if(inp){ inp.value = value; inp.dispatchEvent(new Event("input", { bubbles:true })); }
          toast(t("imeiScanned") + ": " + value);
        }
      }catch(e){ /* keep scanning */ }
    }, 250);
  }catch(e){
    if(status) status.textContent = t("scanDenied");
    toast(t("scanDenied"));
  }
}
function openPersonSheet(person){
  const p = person || {};
  const supplierOnly = person ? (person.isSupplier && !person.isCustomer) : peopleTab === "suppliers";
  openSheet(sheetHead(supplierOnly ? "truck" : "users",
      person ? (supplierOnly ? t("editSupplier") : t("editCustomer"))
             : (supplierOnly ? t("addSupplier") : t("addCustomer")),
      supplierOnly ? t("supplierOnlyHint") : "")+
  '<form data-form="person" data-role="'+(supplierOnly ? "supplier" : "customer")+'"'+(person ? ' data-id="'+person.id+'"' : "")+">"+
    field(t("name"), textIn("name", t("name"), p.name))+
    field(t("phone"), textIn("phone", "01XXXXXXXXX", p.phone, "tel"))+
    field(t("address"), textIn("address", t("address"), p.address))+
    (supplierOnly ? "" :
    '<div class="row-item" style="border:1px solid var(--border);border-radius:14px;margin-bottom:6px">'+
      '<div class="grow"><div class="t">'+esc(t("asSupplier"))+'</div><div class="s">'+esc(t("asSupplierHint"))+"</div></div>"+
      '<label class="switch"><input type="checkbox" name="asSupplier"'+(p.isSupplier ? " checked" : "")+'><span class="track"></span></label></div>')+
    formActions()+
  "</form>");
}
function openBankSheet(){
  openSheet(sheetHead("bank", t("addBank"))+
  '<form data-form="bank">'+
    field(t("bankName"), textIn("name", "BRAC Bank / Dutch-Bangla…"))+
    field(t("balance"), numIn("balance", "0", 0))+
    formActions()+
  "</form>");
}
function openBankBalanceSheet(b){
  openSheet(sheetHead("bank", t("setBalance"), b.name)+
  '<form data-form="bank-balance" data-id="'+b.id+'">'+
    field(t("balance"), numIn("balance", "0", b.balance))+
    formActions()+
  "</form>");
}
function openExpenseSheet(){
  if(!S.expenseHeads.length){ toast(t("headName")); moreTab = "expenses"; view = "more"; render(); return; }
  openSheet(sheetHead("receipt", t("newExpense"))+
  '<form data-form="expense">'+
    field(t("selectHead"), '<select name="headId" required>'+
      S.expenseHeads.map(x => '<option value="'+x.id+'">'+esc(x.name)+"</option>").join("")+"</select>")+
    field(t("amount"), numIn("amount", "0"))+
    field(t("source"), '<select name="source">'+sourceOptions(false)+"</select>")+
    field(t("note"), textIn("note", t("note")))+
    formActions()+
  "</form>");
}
function openStaffSheet(){
  openSheet(sheetHead("id", t("addStaff"), t("staffHint"))+
  '<form data-form="staff">'+
    field(t("name"), textIn("name", t("name")))+
    '<div class="field-row">'+field(t("staffId"), textIn("staffId", "STF-01"))+
      field(t("pin"), textIn("pin", "1234", "", "password"))+"</div>"+
    formActions()+
  "</form>");
}
function openStaffLoginSheet(){
  openSheet(sheetHead("lock", t("staffMode"), t("staffHint"))+
  '<form data-form="staff-login">'+
    field(t("staffId"), textIn("staffId", "STF-01"))+
    field(t("pin"), textIn("pin", "••••", "", "password"))+
    formActions(t("staffMode"))+
  "</form>");
}

/* ---------------- Form handlers ---------------- */
function handleForm(form){
  const fd = new FormData(form);
  const get = k => (fd.get(k) || "").toString().trim();
  const kind = form.dataset.form;

  if(kind === "model"){
    if(!get("name")) return toast(t("required"));
    const existing = form.dataset.id ? modelById(form.dataset.id) : null;
    if(existing){
      existing.brand = get("brand"); existing.name = get("name");
      existing.storage = get("storage"); existing.color = get("color");
      existing.region = get("region");
    } else {
      S.models.unshift({ id:uid(), brand:get("brand"), name:get("name"),
        storage:get("storage"), color:get("color"), region:get("region") });
    }
    save(); closeSheet(); stockTab = "models"; view = "stock"; render(); toast(t("modelSaved"));
  }
  else if(kind === "add-opt"){
    const v = get("value"); if(!v) return;
    const list = S[optionListName(form.dataset.kind)];
    if(!list.includes(v)) list.push(v);
    save(); render(); toast(t("saved"));
  }
  else if(kind === "stockin"){
    const model = modelById(get("modelId"));
    const qty = Math.max(1, Math.round(num(get("qty"))));
    const buyPrice = num(get("buyPrice")), sellPrice = num(get("sellPrice"));
    // Required: IMEI, supplier name, buying price, payment method (cash / which bank).
    if(!model) return toast(t("required"));
    if(!get("imei")){ toast(t("imeiRequired")); const el = document.getElementById("imei-input"); if(el) el.focus(); return; }
    if(buyPrice <= 0) return toast(t("buyPriceRequired"));
    const supplier = resolveSupplier(get);
    if(!supplier) return toast(t("supplierRequired"));
    const totalCost = qty * buyPrice;
    const payments = readPayments(form, get);
    const payErr = validatePayments(payments, totalCost);
    if(payErr) return toast(payErr);
    payments.forEach(pp => applyMoney(pp.source, -pp.amount));
    const source = payments.length === 1 ? payments[0].source : "split";
    const txn = addTxn("purchase", -totalCost, modelLabel(model),
      { personId:supplier.id, modelId:model.id, qty, source, payments });
    S.stock.unshift({ id:uid(), modelId:model.id, qty, originalQty:qty, buyPrice, sellPrice,
      imei:get("imei"), sku:get("sku"),
      supplierId:supplier.id, source, payments, txnId:txn.id, date:today() });
    save(); closeSheet(); stockTab = "stock"; view = "stock"; render(); toast(t("stockInDone"));
  }
  else if(kind === "edit-stock"){
    const b = S.stock.find(x => x.id === form.dataset.id);
    const model = modelById(get("modelId"));
    if(!b || !model) return toast(t("required"));
    const qty = Math.max(1, Math.round(num(get("qty"))));
    const buyPrice = num(get("buyPrice"));
    if(!get("imei")){ toast(t("imeiRequired")); const el = document.getElementById("imei-input"); if(el) el.focus(); return; }
    if(buyPrice <= 0) return toast(t("buyPriceRequired"));
    const supplier = resolveSupplier(get);
    if(!supplier) return toast(t("supplierRequired"));
    // Split payment parts must add up to the (corrected) total buying price,
    // counting units already sold from this batch.
    const soldQty = Math.max(0, (b.originalQty || b.qty || 0) - (b.qty || 0));
    const newOriginalQty = soldQty + qty;
    const newCost = newOriginalQty * buyPrice;
    const payments = readPayments(form, get);
    const payErr = validatePayments(payments, newCost);
    if(payErr) return toast(payErr);
    // Refund the old payment parts, then deduct the new parts.
    const oldPayments = (b.payments && b.payments.length) ? b.payments
      : (b.source && b.source !== "due"
          ? [{ source:b.source, amount:(b.originalQty || b.qty || 0) * (b.buyPrice || 0) }] : []);
    oldPayments.forEach(pp => applyMoney(pp.source, pp.amount));
    payments.forEach(pp => applyMoney(pp.source, -pp.amount));
    const source = payments.length === 1 ? payments[0].source : "split";
    const txn = b.txnId ? S.transactions.find(x => x.id === b.txnId) : null;
    if(txn){ txn.amount = -newCost; txn.qty = newOriginalQty; txn.label = modelLabel(model);
      txn.modelId = model.id; txn.personId = supplier.id; txn.source = source; txn.payments = payments; }
    b.modelId = model.id; b.qty = qty; b.originalQty = newOriginalQty; b.buyPrice = buyPrice;
    b.sellPrice = num(get("sellPrice")); b.imei = get("imei"); b.sku = get("sku");
    b.supplierId = supplier.id; b.source = source; b.payments = payments;
    save(); closeSheet(); stockTab = "stock"; view = "stock"; render(); toast(t("stockUpdated"));
  }
  else if(kind === "sale"){
    const modelId = get("modelId");
    const qty = Math.max(1, Math.round(num(get("qty"))));
    const price = num(get("price"));
    const model = modelById(modelId);
    if(!model || price <= 0 || !get("phone")) return toast(t("required"));
    const available = stockAgg().find(x => x.modelId === modelId);
    if(!available || available.qty < qty) return toast(t("notEnough"));
    // Deduct FIFO from batches, tracking cost for profit report.
    let left = qty, cost = 0;
    const batches = S.stock.filter(b => b.modelId === modelId && b.qty > 0).reverse();
    for(const b of batches){
      if(left <= 0) break;
      const take = Math.min(b.qty, left);
      b.qty -= take; left -= take; cost += take * (b.buyPrice || 0);
    }
    // Customer: auto-save / auto-fill by mobile number.
    let customer = S.people.find(p => p.phone && p.phone === get("phone"));
    if(!customer){
      customer = { id:uid(), name:get("cname"), phone:get("phone"), address:get("caddr"),
        isCustomer:true, isSupplier:false };
      S.people.unshift(customer);
    } else {
      customer.isCustomer = true;
      if(get("cname")) customer.name = get("cname");
      if(get("caddr")) customer.address = get("caddr");
    }
    const total = qty * price;
    const source = get("source") || "cash";
    if(!isStaff()) applyMoney(source, total);
    const memo = { id:uid(), date:today(), customerId:customer.id,
      label:modelLabel(model), qty, price, total, cost, source };
    S.memos.unshift(memo);
    addTxn("sale", total, modelLabel(model), { personId:customer.id, modelId, qty, source });
    save(); render(); showMemo(memo, customer); toast(t("saleDone"));
  }
  else if(kind === "person"){
    if(!get("name")) return toast(t("required"));
    const existingPerson = form.dataset.id ? personById(form.dataset.id) : null;
    if(existingPerson){
      existingPerson.name = get("name");
      existingPerson.phone = get("phone");
      existingPerson.address = get("address");
      if(existingPerson.isSupplier && !existingPerson.isCustomer){
        existingPerson.isCustomer = false; existingPerson.isSupplier = true;   // supplier-only stays supplier-only
      } else {
        existingPerson.isCustomer = true;
        existingPerson.isSupplier = !!fd.get("asSupplier");
      }
    }
    else if(form.dataset.role === "supplier"){
      S.people.unshift({ id:uid(), name:get("name"), phone:get("phone"), address:get("address"),
        isCustomer:false, isSupplier:true });
    } else {
      S.people.unshift({ id:uid(), name:get("name"), phone:get("phone"), address:get("address"),
        isCustomer:true, isSupplier:!!fd.get("asSupplier") });
    }
    save(); closeSheet(); view = "people"; render(); bindPeopleSearch(); toast(t("saved"));
  }
  else if(kind === "bank"){
    if(!get("name")) return toast(t("required"));
    S.banks.unshift({ id:uid(), name:get("name"), balance:num(get("balance")) });
    save(); closeSheet(); render(); toast(t("saved"));
  }
  else if(kind === "bank-balance"){
    const b = bankById(form.dataset.id);
    if(b) b.balance = num(get("balance"));
    save(); closeSheet(); render(); toast(t("saved"));
  }
  else if(kind === "set-cash"){
    S.cash = num(get("amount"));
    save(); render(); toast(t("saved"));
  }
  else if(kind === "add-head"){
    const name = get("name");
    if(!name){ toast(t("required")); const el = form.querySelector('[name="name"]'); if(el) el.focus(); return; }
    if(S.expenseHeads.some(x => x.name.toLowerCase() === name.toLowerCase()))
      return toast(t("headExists"));
    S.expenseHeads.unshift({ id:uid(), name });
    save(); moreTab = "expenses"; view = "more"; render(); toast(t("headAdded"));
  }
  else if(kind === "expense"){
    const amount = num(get("amount"));
    if(amount <= 0) return toast(t("required"));
    const head = S.expenseHeads.find(x => x.id === get("headId"));
    const source = get("source") || "cash";
    if(source !== "cash" && !bankById(source)) return toast(t("required"));
    S.expenses.unshift({ id:uid(), headId:get("headId"), amount, source, date:today(), note:get("note") });
    applyMoney(source, -amount);
    addTxn("expense", -amount, head ? head.name : t("expense"), { source });
    save(); closeSheet(); render(); toast(t("expenseDone"));
  }
  else if(kind === "staff"){
    if(!get("name") || !get("staffId") || !get("pin")) return toast(t("required"));
    S.staff.unshift({ id:uid(), name:get("name"), staffId:get("staffId"), pin:get("pin") });
    save(); closeSheet(); render(); toast(t("saved"));
  }
  else if(kind === "staff-login"){
    const person = S.staff.find(x => x.staffId === get("staffId") && x.pin === get("pin"));
    if(!person) return toast(t("wrongPin"));
    S.role = "staff"; S.currentStaff = person.id;
    save(); closeSheet(); view = "home"; render(); toast(t("welcomeStaff") + ", " + person.name);
  }
}

/* ---------------- Global events ---------------- */
/* Hold-to-delete: press starts a 2s timer + progress fill; releasing early cancels. */
let holdTimer = null, holdEl = null, holdFired = false;
function cancelHold(){
  if(holdTimer) clearTimeout(holdTimer);
  holdTimer = null;
  if(holdEl) holdEl.classList.remove("holding");
  holdEl = null;
}
document.addEventListener("pointerdown", e => {
  const el = e.target.closest("[data-hold]");
  if(!el) return;
  cancelHold();
  holdEl = el; holdFired = false;
  el.classList.add("holding");
  holdTimer = setTimeout(() => {
    holdFired = true;
    const target = holdEl;
    cancelHold();
    if(target) performHoldDelete(target);
  }, HOLD_MS);
});
["pointerup","pointercancel","pointerleave"].forEach(ev =>
  document.addEventListener(ev, e => { if(holdEl && e.target.closest && e.target.closest("[data-hold]") === holdEl) cancelHold(); }));
document.addEventListener("contextmenu", e => {
  if(e.target.closest && e.target.closest("[data-hold]")) e.preventDefault();
});

document.addEventListener("click", e => {
  const hold = e.target.closest("[data-hold]");
  if(hold){
    if(!holdFired) toast(t("holdDelete"));
    holdFired = false;
    return;
  }
  const btn = e.target.closest("button");
  if(btn){ btn.classList.remove("clicked"); void btn.offsetWidth; btn.classList.add("clicked"); }
  const el = e.target.closest("[data-action]");
  if(!el) return;
  const a = el.dataset.action, id = el.dataset.id;
  if(a === "tab"){ view = el.dataset.view; searchQ = ""; render(); if(view === "sell") bindSellForm(); }
  else if(a === "stock-tab"){ stockTab = el.dataset.v; render(); }
  else if(a === "people-tab"){ peopleTab = el.dataset.v; render(); bindPeopleSearch(); }
  else if(a === "more-tab"){ moreTab = el.dataset.v; render(); }
  else if(a === "close-sheet") closeSheet();
  else if(a === "open-model") openModelSheet();
  else if(a === "edit-model"){ const m = modelById(id); if(m) openModelSheet(m); }
  else if(a === "open-stockin") openStockInSheet();
  else if(a === "edit-stock"){ const b = S.stock.find(x => x.id === id); if(b) openEditStockSheet(b); }
  else if(a === "delete-stock"){ const b = S.stock.find(x => x.id === id); if(b) openDeleteStockSheet(b); }
  else if(a === "report-detail") reportDetailSheet(el.dataset.kind);
  else if(a === "add-payment-row"){
    const host = document.getElementById("pay-rows");
    if(host){ host.insertAdjacentHTML("beforeend", paymentRow("", "")); updatePayTotal(); }
  }
  else if(a === "remove-payment-row"){
    const row = el.closest(".pay-row");
    const host = document.getElementById("pay-rows");
    if(row && host && host.querySelectorAll(".pay-row").length > 1) row.remove();
    updatePayTotal();
  }
  else if(a === "open-person") openPersonSheet();
  else if(a === "edit-person"){ const p = personById(id); if(p) openPersonSheet(p); }
  else if(a === "scan-imei") openImeiScanner();
  else if(a === "close-scanner") stopScanner();
  else if(a === "open-bank") openBankSheet();
  else if(a === "open-bank-balance"){ const b = bankById(id); if(b) openBankBalanceSheet(b); }
  else if(a === "open-expense") openExpenseSheet();
  else if(a === "open-staff") openStaffSheet();
  else if(a === "open-staff-login") openStaffLoginSheet();
  else if(a === "person-report"){ const p = personById(id); if(p) personReportSheet(p); }
  else if(a === "restore-bin") restoreBinItem(id);
  else if(a === "exit-staff"){ S.role = "owner"; S.currentStaff = null; save(); view = "home"; render(); }
});
document.addEventListener("input", e => {
  if(e.target.closest && (e.target.closest(".pay-row") ||
     e.target.name === "qty" || e.target.name === "buyPrice")) updatePayTotal();
});
document.addEventListener("change", e => {
  const el = e.target.closest('[data-action-change="toggle-supplier"]');
  if(!el) return;
  const p = personById(el.dataset.id);
  if(p){ p.isSupplier = el.checked; save(); render(); bindPeopleSearch(); toast(t("saved")); }
});
document.addEventListener("submit", e => {
  const form = e.target.closest("form[data-form]");
  if(!form) return;
  e.preventDefault();
  handleForm(form);
});
function bindPeopleSearch(){
  const input = document.getElementById("people-search");
  if(!input) return;
  input.addEventListener("input", () => {
    searchQ = input.value;
    const pos = input.selectionStart;
    render(); bindPeopleSearch();
    const again = document.getElementById("people-search");
    if(again){ again.focus(); again.setSelectionRange(pos, pos); }
  });
}

/* ---------------- Init ---------------- */
if(!Array.isArray(S.brandOptions)) S.brandOptions = defaultState().brandOptions;
if(!Array.isArray(S.deletedStock)) S.deletedStock = [];
S.models.forEach(m => { if(m.brand && !S.brandOptions.includes(m.brand)) S.brandOptions.push(m.brand); });
purgeRecycleBin();   // permanently drop bin items older than 2 days
render();
if(view === "sell") bindSellForm();
