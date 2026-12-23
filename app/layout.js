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
  title: {
    template: "%s / The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },
  description:
    "Luxurious cabin hotel, located in the heart of the Italian Dolomites, surrounded by beautiful mountains and dark forests",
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
