import Link from "next/link";
import Image from "next/image";
import bg from "@/public/bg.png";

export default function Page() {
  return (
    <main className="mt-10 sm:mt-16 lg:mt-24">
      <Image
        src={bg}
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
        placeholder="blur"
        quality={80}
        alt="Mountains and forests with two cabins"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-primary-950/40 via-transparent to-primary-950/70"
      />

      <div className="relative z-10 text-center px-2">
        <h1 className="text-5xl sm:text-7xl lg:text-8xl text-primary-50 mb-6 tracking-tight font-normal drop-shadow-md">
          Welcome to paradise.
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg text-primary-100 sm:text-xl">
          Luxury cabins in the heart of the Italian Dolomites — pick your
          dates, reserve online, and pay on arrival.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/cabins"
            className="bg-accent-500 px-8 py-4 sm:py-5 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300"
          >
            Explore luxury cabins
          </Link>
          <Link
            href="/about"
            className="border border-primary-100/70 px-8 py-4 sm:py-5 text-lg font-semibold text-primary-50 backdrop-blur-sm hover:bg-primary-50/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300"
          >
            About the retreat
          </Link>
        </div>
      </div>
    </main>
  );
}
