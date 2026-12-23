import Image from "next/image";
import TextExpander from "@/app/_components/TextExpander";
import { EyeSlashIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";

function Cabin({ cabin }) {
  const { name, maxCapacity, image, description } = cabin;

  return (
    <div className="mb-16 grid gap-8 border border-primary-800 px-5 py-5 sm:px-10 md:mb-24 md:grid-cols-[3fr_4fr] md:gap-20 md:py-3">
      <div className="relative aspect-[4/3] md:aspect-auto md:scale-[1.15] md:-translate-x-3">
        <Image
          src={image}
          fill
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover"
          alt={`Cabin ${name}`}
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
  );
}

export default Cabin;
