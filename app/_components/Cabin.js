import Image from "next/image";
import TextExpander from "@/app/_components/TextExpander";
import { EyeSlashIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";
import { getCabinImage } from "@/app/_lib/cabin-images";
import interiorBedroom from "@/public/images/interior-bedroom.webp";
import interiorChalet from "@/public/images/interior-chalet.webp";
import experienceMeadow from "@/public/images/experience-meadow.webp";

const GALLERY = [
  {
    image: interiorChalet,
    alt: "Wooden cabin interior with a fireplace and kitchen",
    caption: "Warm timber interiors",
  },
  {
    image: interiorBedroom,
    alt: "Cozy wooden bedroom with a brick fireplace",
    caption: "Sleep by the fireplace",
  },
  {
    image: experienceMeadow,
    alt: "Cabins on a green alpine meadow beneath jagged peaks",
    caption: "Meadows and trails outside",
  },
];

function Cabin({ cabin }) {
  const { name, maxCapacity, description } = cabin;
  const image = getCabinImage(cabin);

  return (
    <>
    <div className="mb-16 grid gap-8 border border-primary-800 px-5 py-5 sm:px-10 md:mb-24 md:grid-cols-[3fr_4fr] md:gap-20 md:py-3">
      <div className="relative aspect-[4/3] md:aspect-auto md:scale-[1.15] md:-translate-x-3">
        <Image
          src={image.src}
          fill
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover"
          alt={image.alt}
        />
      </div>

      <div>
        <h3 className="mb-5 bg-primary-950 p-2 pb-1 text-5xl font-black text-accent-100 sm:text-6xl md:w-[150%] md:translate-x-[-254px] md:p-6 md:text-7xl">
          Cabin {name}
        </h3>

        <div className="mb-10 text-lg text-primary-300">
          <TextExpander>{description}</TextExpander>
        </div>

        <ul className="mb-7 flex flex-col gap-4">
          <li className="flex items-center gap-3">
            <UsersIcon className="h-5 w-5 text-primary-600" aria-hidden="true" />
            <span className="text-lg">
              For up to <span className="font-bold">{maxCapacity}</span> guests
            </span>
          </li>
          <li className="flex items-center gap-3">
            <MapPinIcon className="h-5 w-5 text-primary-600" aria-hidden="true" />
            <span className="text-lg">
              Located in the heart of the{" "}
              <span className="font-bold">Dolomites</span> (Italy)
            </span>
          </li>
          <li className="flex items-center gap-3">
            <EyeSlashIcon className="h-5 w-5 text-primary-600" aria-hidden="true" />
            <span className="text-lg">
              Privacy <span className="font-bold">100%</span> guaranteed
            </span>
          </li>
        </ul>
      </div>
    </div>

    <section aria-label="Inside and around the cabins" className="mb-16 md:mb-24">
      <h3 className="mb-8 text-3xl font-semibold text-accent-400">
        Inside &amp; around
      </h3>
      <div className="grid gap-6 sm:grid-cols-3">
        {GALLERY.map((item) => (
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
            <figcaption className="px-4 py-3 text-primary-200">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
    </>
  );
}

export default Cabin;
