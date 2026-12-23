# 🏔️ The Wild Oasis — Luxury Cabin Booking

A guest-facing luxury cabin reservation web app: browse cabins, check
availability on a calendar, reserve your dates, and manage bookings from a
personal guest area. Payment is on arrival — there is no online checkout.

**🔗 Live demo:** https://wild-oasis-hotel.vercel.app/

> **About this project:** an independent portfolio project by Abd Elaziz
> Magdy, built and iterated on since 2024 to practise production-style
> Next.js patterns (App Router, Server Components, Server Actions) with a
> real database and authentication. It is not a client or company product,
> and the hotel itself is fictional. There is no demo account — signing in
> uses your own Google account via NextAuth. The interface is currently
> English-only (no i18n/RTL system yet); this README is bilingual.

## ✨ Features

- **Cabin catalog** — capacity filter (2–3 / 4–7 / 8–12 guests), nightly
  pricing with discounts, and a detail page per cabin
- **Booking flow** — range date-picker that blocks past and already-booked
  dates, min/max stay rules from settings, live nights/total summary before
  confirming, then a thank-you page
- **Guest area** — Google sign-in (NextAuth/Auth.js), view upcoming and past
  reservations, edit or delete a booking, update profile details
- **Server-first data layer** — React Server Components + Server Actions with
  `revalidatePath`; Supabase (PostgreSQL + Storage) behind Row Level Security
- **Responsive, SEO-ready UI** — mobile-first Tailwind layout, per-page
  metadata, Open Graph/Twitter cards, optimized `next/image` sizes

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| Framework | Next.js 14 (App Router, Server Actions), React 18 |
| Language | JavaScript (not TypeScript) |
| Styling | Tailwind CSS |
| Backend & Database | Supabase (PostgreSQL, Storage, RLS) |
| Authentication | NextAuth.js (Auth.js v5), Google provider |
| Dates | date-fns, react-day-picker |
| Validation | Zod |
| Deployment | Vercel |

## 🚀 Getting Started

```bash
git clone https://github.com/zszoshosha/wild-oasis-hotel.git
cd wild-oasis-hotel
npm install
cp .env.example .env.local   # then fill in your own values
npm run dev
```

You will need your own Supabase project (with `cabins`, `guests`,
`bookings`, and `settings` tables plus a public `cabin-images` storage
bucket) and a Google OAuth client for sign-in. Variable names are listed in
[`.env.example`](.env.example); no real values are committed to this repo.

```bash
npm run lint    # ESLint (next/core-web-vitals)
npm run build   # production build — needs the env vars above, as cabin
                # pages are statically generated from Supabase data
```

## 📷 Photography

All site photography is licensed stock from [Pexels](https://www.pexels.com)
(Pexels License), downloaded into `public/images/`, resized and converted to
WebP. The hotel is fictional, so these are representative alpine cabin and
landscape photos, not pictures of a real property or real guests. Cabin
photos are mapped to cabins in the UI (`app/_lib/cabin-images.js`) by cabin
name, with an id-based fallback — the Supabase database is not modified for
imagery.

| Used for | Pexels photo |
|---|---|
| Homepage hero | [38168267](https://www.pexels.com/photo/38168267/) |
| Cabins 001–008 | [18805713](https://www.pexels.com/photo/18805713/), [358532](https://www.pexels.com/photo/358532/), [29358220](https://www.pexels.com/photo/29358220/), [3225527](https://www.pexels.com/photo/3225527/), [5708951](https://www.pexels.com/photo/5708951/), [29277637](https://www.pexels.com/photo/29277637/), [16698322](https://www.pexels.com/photo/16698322/), [29338236](https://www.pexels.com/photo/29338236/) |
| Experience / about / interiors | [7185634](https://www.pexels.com/photo/7185634/), [18545165](https://www.pexels.com/photo/18545165/), [138904](https://www.pexels.com/photo/138904/), [5865768](https://www.pexels.com/photo/5865768/), [35184325](https://www.pexels.com/photo/35184325/), [7746106](https://www.pexels.com/photo/7746106/), [12513476](https://www.pexels.com/photo/12513476/) |

## 👤 Author

**Abd Elaziz Magdy** — Frontend Developer (React & Next.js), Jeddah, Saudi Arabia
GitHub: [@zszoshosha](https://github.com/zszoshosha)

---

<div dir="rtl" lang="ar">

# 🏔️ ذا وايلد أواسيس — حجز أكواخ فاخرة

تطبيق ويب لحجز أكواخ فاخرة من جهة الضيف: تصفّح الأكواخ، تحقق من التوفر على
التقويم، احجز تواريخك، وأدر حجوزاتك من منطقة ضيف شخصية. الدفع عند الوصول —
لا يوجد دفع إلكتروني داخل الموقع.

**🔗 النسخة الحية:** https://wild-oasis-hotel.vercel.app/

> **عن المشروع:** مشروع مستقل ضمن أعمالي (بورتفوليو) من تطوير عبد العزيز
> مجدي، بدأته وطوّرته منذ 2024 للتدرب على أنماط Next.js بأسلوب الإنتاج
> (App Router وServer Components وServer Actions) مع قاعدة بيانات وتسجيل
> دخول حقيقيين. ليس منتجًا لعميل أو شركة، والفندق نفسه خيالي. لا يوجد حساب
> تجريبي — تسجيل الدخول يتم بحساب Google الخاص بك عبر NextAuth. واجهة
> الموقع حاليًا بالإنجليزية فقط (لا يوجد نظام تعدد لغات/RTL بعد)، وهذا
> الملف ثنائي اللغة.

## ✨ المميزات

- **كتالوج أكواخ** — فلترة حسب عدد الضيوف (2–3 / 4–7 / 8–12)، أسعار ليلية
  مع خصومات، وصفحة تفاصيل لكل كوخ
- **مسار حجز واضح** — اختيار نطاق تواريخ يمنع التواريخ الماضية والمحجوزة،
  قواعد حد أدنى/أقصى للإقامة، وملخص مباشر لعدد الليالي والإجمالي قبل
  التأكيد، ثم صفحة شكر
- **منطقة الضيف** — تسجيل دخول Google عبر NextAuth/Auth.js، عرض الحجوزات
  القادمة والسابقة، تعديل أو حذف حجز، وتحديث بيانات الملف الشخصي
- **طبقة بيانات تعتمد على السيرفر** — React Server Components وServer
  Actions مع `revalidatePath`، وقاعدة Supabase (PostgreSQL + Storage) محمية
  بـ Row Level Security
- **واجهة متجاوبة وجاهزة لمحركات البحث** — تصميم Tailwind يبدأ من الجوال،
  بيانات وصفية لكل صفحة، بطاقات Open Graph/Twitter، وأحجام صور محسّنة عبر
  `next/image`

## 🛠️ التقنيات المستخدمة

| المجال | الأدوات |
|---|---|
| الإطار | Next.js 14 (App Router وServer Actions) وReact 18 |
| اللغة | JavaScript (ليست TypeScript) |
| التنسيق | Tailwind CSS |
| الخلفية وقاعدة البيانات | Supabase (PostgreSQL وStorage وRLS) |
| تسجيل الدخول | NextAuth.js (Auth.js v5) عبر Google |
| التواريخ | date-fns وreact-day-picker |
| التحقق | Zod |
| النشر | Vercel |

## 🚀 التشغيل محليًا

```bash
git clone https://github.com/zszoshosha/wild-oasis-hotel.git
cd wild-oasis-hotel
npm install
cp .env.example .env.local   # ثم املأ القيم الخاصة بك
npm run dev
```

ستحتاج مشروع Supabase خاصًا بك (جداول `cabins` و`guests` و`bookings`
و`settings` وحاوية تخزين عامة `cabin-images`) وعميل Google OAuth لتسجيل
الدخول. أسماء المتغيرات موجودة في [`.env.example`](.env.example)، ولا توجد
أي قيم حقيقية مرفوعة في هذا المستودع.

## 📷 الصور

كل صور الموقع صور مرخّصة من [Pexels](https://www.pexels.com) (رخصة Pexels)،
محمّلة داخل `public/images/` ومصغّرة ومحوّلة إلى WebP. الفندق خيالي، فالصور
تمثيلية لأكواخ ومناظر ألبية وليست لعقار حقيقي أو ضيوف حقيقيين. صور الأكواخ
مرتبطة بكل كوخ من واجهة المستخدم (`app/_lib/cabin-images.js`) بالاسم مع بديل
حسب الرقم — دون أي تعديل على قاعدة بيانات Supabase. روابط الصور الأصلية في
قسم Photography أعلاه.

## 👤 المؤلف

**عبد العزيز مجدي** — مطور واجهات أمامية (React وNext.js)، جدة، السعودية
GitHub: [@zszoshosha](https://github.com/zszoshosha)

</div>
