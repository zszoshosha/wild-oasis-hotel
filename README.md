# 🏔️ The Wild Oasis — Luxury Cabin Booking

A guest-facing luxury cabin reservation web app built with **Next.js 14 (App Router)**, **Supabase**, and **NextAuth.js** — browse cabins, check real-time availability, and manage bookings from a personal guest portal.

**🔗 Live demo:** https://wild-oasis-hotel.vercel.app/

## ✨ Key Features

- **Interactive cabin catalog** — browse cabins with capacity filters, pricing, and detailed pages
- **Booking engine** — date selection with availability and conflict checking before reserving
- **Guest portal** — NextAuth.js login to manage bookings, update profile details, and view reservation history
- **Server Actions & cache revalidation** — form submissions and data mutations with `revalidatePath`, no client-state bloat
- **Supabase backend** — PostgreSQL database and storage with Row Level Security protecting guest data
- **Responsive UI** — mobile-first design with Tailwind CSS

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| Framework | Next.js 14 (App Router, Server Actions), React 18 |
| Language | JavaScript |
| Styling | Tailwind CSS |
| Backend & Database | Supabase (PostgreSQL, Storage, RLS) |
| Authentication | NextAuth.js (Auth.js v5) |
| Dates | date-fns, react-day-picker |
| Validation | Zod |
| Deployment | Vercel |

## 🚀 Getting Started

```bash
git clone https://github.com/zszoshosha/wild-oasis-hotel.git
cd wild-oasis-hotel
npm install
```

Create a `.env.local` file with your own values:

```env
SUPABASE_URL=
SUPABASE_KEY=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
```

```bash
npm run dev
```

## 👤 Author

**Abd Elaziz Magdy** — Frontend Developer (React & Next.js), Jeddah, Saudi Arabia
GitHub: [@zszoshosha](https://github.com/zszoshosha)
