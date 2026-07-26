# 🏔️ The Wild Oasis - Luxury Cabin Booking System

A full-stack guest-facing luxury cabin reservation and hotel management application built with **Next.js (App Router)**, **TypeScript**, **Supabase**, and **NextAuth.js**. Designed for high-performance guest interactions, server-driven state management, and real-time reservation updates.

---

## 🌟 Key Features

- **🌲 Interactive Cabin Catalog:** Browse luxury cabins with real-time availability filters, dynamic pricing, and detailed capacity info.
- **📅 Real-time Booking Engine:** Dynamic booking flows with instantaneous date validation and conflict checking.
- **🔐 Guest Portal & Authentication:** NextAuth-powered login allowing guests to manage bookings, update profile details, and track reservation history.
- **⚡ Server Actions & Cache Revalidation:** Fast form submissions and dynamic data revalidation (`revalidatePath`) without client-side state bloat.
- **☁️ Cloud Backend & Row Level Security:** Built on **Supabase** (PostgreSQL) with strict RLS policies to safeguard guest data.
- **🎨 Modern UI/UX:** Fully responsive, mobile-first design built with **Tailwind CSS**.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router & Server Actions)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Backend & Database:** [Supabase](https://supabase.com/) (PostgreSQL & Storage)
- **Authentication:** [NextAuth.js](https://next-auth.js.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have Node.js (v18+) and npm, yarn, or pnpm installed, along with an active Supabase project.

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/zszoshosha/wild-oasis-hotel.git](https://github.com/zszoshosha/wild-oasis-hotel.git)
   cd wild-oasis-hotel
1- Install dependencies:
--Bash---
npm install

2- Set up Environment Variables:
Create a .env.local file in the root directory and configure your keys:

SUPABASE_URL="your-supabase-url"
SUPABASE_KEY="your-supabase-anon-key"
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"

3-Start the Development Server:
---Bash-----
npm run dev

4- View the Application:
Open http://localhost:3000 with your browser to explore the platform locally.
