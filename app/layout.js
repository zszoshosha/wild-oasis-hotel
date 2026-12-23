import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import { ReservationProvider } from "@/app/_components/ReservationContext";

import { Josefin_Sans } from "next/font/google";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-josefin",
});

import "@/app/_styles/globals.css";

export const dynamic = "force-dynamic";

export const metadata = {
  metadataBase: new URL("https://wild-oasis-hotel.vercel.app"),
  title: {
    template: "%s / The Wild Oasis",
    default: "The Wild Oasis — Luxury Cabin Booking",
  },
  description:
    "Luxurious cabin hotel, located in the heart of the Italian Dolomites, surrounded by beautiful mountains and dark forests. Browse cabins, check availability, and reserve online — pay on arrival.",
  applicationName: "The Wild Oasis",
  authors: [{ name: "Abd Elaziz Magdy", url: "https://github.com/zszoshosha" }],
  keywords: ["luxury cabins", "Dolomites", "cabin booking", "The Wild Oasis"],
  openGraph: {
    type: "website",
    siteName: "The Wild Oasis",
    title: "The Wild Oasis — Luxury Cabin Booking",
    description:
      "Luxury cabins in the heart of the Italian Dolomites. Reserve online, pay on arrival.",
    url: "/",
    images: [{ url: "/images/hero.webp", width: 1920, height: 1280, alt: "Wooden cabin on a green meadow beneath the Dolomites" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wild Oasis — Luxury Cabin Booking",
    description:
      "Luxury cabins in the heart of the Italian Dolomites. Reserve online, pay on arrival.",
    images: ["/images/hero.webp"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin.variable} antialiased bg-primary-950 text-primary-100 min-h-screen flex flex-col relative font-sans`}
      >
        <Header />

        <div className="flex-1 px-4 py-8 grid sm:px-8 sm:py-12">
          <main className="max-w-7xl mx-auto w-full">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>

        <Footer />
      </body>
    </html>
  );
}
