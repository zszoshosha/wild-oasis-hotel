import Link from "next/link";
import Image from "next/image";
import hero from "@/public/images/hero.webp";
import experienceMeadow from "@/public/images/experience-meadow.webp";
import experienceInterior from "@/public/images/experience-interior.webp";
import experienceTerrace from "@/public/images/experience-terrace.webp";

const EXPERIENCES = [
  {
    image: experienceMeadow,
    alt: "Wooden cabins on a green alpine meadow beneath jagged peaks",
    title: "Wake up in the meadows",
    text: "Cabins scattered across high alpine pastures, with trails starting right outside your door.",
  },
  {
    image: experienceInterior,
    alt: "Warm wooden cabin living room with a stone fireplace",
    title: "Slow evenings by the fire",
    text: "Timber walls, a stone fireplace and room to do absolutely nothing after a day outside.",
  },
  {
    image: experienceTerrace,
    alt: "Mountain terrace with wooden benches looking over a green valley",
    title: "Coffee above the valley",
    text: "Take breakfast on the terrace and watch the mist lift off the forests below.",
  },
];

export default function Page() {
  return (
    <div>
      <section className="relative -mx-4 -mt-8 flex min-h-[78vh] items-center justify-center overflow-hidden px-4 py-24 sm:-mx-8 sm:-mt-12">
        <Image
          src={hero}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          placeholder="blur"
          quality={80}
          alt="Wooden cabin on a green meadow beneath the Dolomites"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-primary-950/50 via-primary-950/20 to-primary-950/80"
        />

        <div className="relative z-10 text-center">
          <h1 className="mb-6 text-5xl font-normal tracking-tight text-primary-50 drop-shadow-md sm:text-7xl lg:text-8xl">
            Welcome to paradise.
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg text-primary-100 sm:text-xl">
            Luxury cabins in the heart of the Italian Dolomites — pick your
            dates, reserve online, and pay on arrival.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/cabins"
              className="bg-accent-500 px-8 py-4 text-lg font-semibold text-primary-800 transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 sm:py-5"
            >
              Explore luxury cabins
            </Link>
            <Link
              href="/about"
              className="border border-primary-100/70 px-8 py-4 text-lg font-semibold text-primary-50 backdrop-blur-sm transition-colors hover:bg-primary-50/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 sm:py-5"
            >
              About the retreat
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-heading" className="py-16 sm:py-20">
        <h2
          id="experience-heading"
          className="mb-4 text-center text-3xl font-medium text-accent-400 sm:text-4xl"
        >
          The Wild Oasis experience
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-primary-200">
          Eight cabins, one mountain valley, and days that move at the pace of
          the weather.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {EXPERIENCES.map((item) => (
            <article
              key={item.title}
              className="border border-primary-800 bg-primary-950"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  placeholder="blur"
                  quality={80}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  alt={item.alt}
                />
              </div>
              <div className="px-6 py-6">
                <h3 className="mb-2 text-xl font-semibold text-accent-500">
                  {item.title}
                </h3>
                <p className="text-primary-200">{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/cabins"
            className="inline-block bg-accent-500 px-8 py-4 text-lg font-semibold text-primary-800 transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300"
          >
            See all cabins &amp; availability
          </Link>
        </div>
      </section>
    </div>
  );
}
