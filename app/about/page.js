import Image from "next/image";
import Link from "next/link";
import image1 from "@/public/images/about-meadow.webp";
import image2 from "@/public/images/about-village.webp";
import interiorChalet from "@/public/images/interior-chalet.webp";
import interiorBedroom from "@/public/images/interior-bedroom.webp";
import experienceTerrace from "@/public/images/experience-terrace.webp";
import { getCabins } from "../_lib/data-service";

export const revalidate = 86400;

export const metadata = {
  title: "About",
  description:
    "The Wild Oasis is a family-run luxury cabin retreat in the Italian Dolomites, managed by our family since 1962.",
};

export default async function Page() {
  const cabins = await getCabins();

  return (
    <>
    <div className="grid gap-x-12 gap-y-14 text-lg items-center md:grid-cols-5 lg:gap-x-24 lg:gap-y-32">
      <div className="md:col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Welcome to The Wild Oasis
        </h1>

        <div className="space-y-8">
          <p>
            Where nature&apos;s beauty and comfortable living blend seamlessly.
            Hidden away in the heart of the Italian Dolomites, this is your
            paradise away from home. But it&apos;s not just about the luxury
            cabins. It&apos;s about the experience of reconnecting with nature
            and enjoying simple pleasures with family.
          </p>
          <p>
            Our {cabins.length} luxury cabins provide a cozy base, but the real
            freedom and peace you&apos;ll find in the surrounding mountains.
            Wander through lush forests, breathe in the fresh air, and watch the
            stars twinkle above from the warmth of a campfire or your hot tub.
          </p>
          <p>
            This is where memorable moments are made, surrounded by
            nature&apos;s splendor. It&apos;s a place to slow down, relax, and
            feel the joy of being together in a beautiful setting.
          </p>
        </div>
      </div>

      <div className="md:col-span-2">
        <Image
          src={image1}
          alt="Cabins on a misty alpine meadow at the edge of a pine forest"
          placeholder="blur"
          quality={80}
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>

      <div className="relative aspect-square md:col-span-2">
        <Image
          src={image2}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          placeholder="blur"
          quality={80}
          className="object-cover"
          alt="Wooden cabins on a green meadow beneath Dolomite peaks"
        />
      </div>

      <div className="md:col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Managed by our family since 1962
        </h1>

        <div className="space-y-8">
          <p>
            Since 1962, The Wild Oasis has been a cherished family-run retreat.
            Started by our grandparents, this haven has been nurtured with love
            and care, passing down through our family as a testament to our
            dedication to creating a warm, welcoming environment.
          </p>
          <p>
            Over the years, we&apos;ve maintained the essence of The Wild Oasis,
            blending the timeless beauty of the mountains with the personal
            touch only a family business can offer. Here, you&apos;re not just a
            guest; you&apos;re part of our extended family. So join us at The
            Wild Oasis soon, where tradition meets tranquility, and every visit
            is like coming home.
          </p>

          <div>
            <Link
              href="/cabins"
              className="inline-block mt-4 bg-accent-500 px-8 py-5 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all"
            >
              Explore our luxury cabins
            </Link>
          </div>
        </div>
      </div>
    </div>

    <section aria-label="Inside and around the cabins" className="mt-20">
      <h2 className="mb-8 text-3xl font-medium text-accent-400">
        Inside &amp; around the cabins
      </h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {[
          {
            image: interiorChalet,
            alt: "Wooden cabin interior with a fireplace and kitchen",
            caption: "Timber, stone and firelight",
          },
          {
            image: experienceTerrace,
            alt: "Mountain terrace with wooden benches looking over a green valley",
            caption: "Breakfast above the valley",
          },
          {
            image: interiorBedroom,
            alt: "Cozy wooden bedroom with a brick fireplace",
            caption: "Nights by the fireplace",
          },
        ].map((item) => (
          <figure key={item.caption} className="border border-primary-800">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={item.image}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                placeholder="blur"
                quality={80}
                className="object-cover transition-transform duration-500 hover:scale-105"
                alt={item.alt}
              />
            </div>
            <figcaption className="px-4 py-3 text-base text-primary-200">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 text-sm text-primary-400">
        The Wild Oasis is a fictional hotel built as a portfolio demo; the
        photography on this site is licensed stock (credits in the project
        README).
      </p>
    </section>
    </>
  );
}
