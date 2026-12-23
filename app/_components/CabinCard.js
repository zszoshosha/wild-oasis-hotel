import Image from "next/image";
import Link from "next/link";
import { UsersIcon } from "@heroicons/react/24/solid";
import { getCabinImage } from "@/app/_lib/cabin-images";

function CabinCard({ cabin }) {
  const { id, name, maxCapacity, regularPrice, discount } = cabin;
  const image = getCabinImage(cabin);

  return (
    <article className="flex flex-col border border-primary-800 transition-colors hover:border-primary-700 sm:flex-row">
      <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-56 sm:flex-1">
        <Image
          src={image.src}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          alt={image.alt}
          className="object-cover sm:border-r sm:border-primary-800"
        />
        {discount > 0 && (
          <span className="absolute left-3 top-3 bg-accent-500 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-primary-900">
            Save ${discount}/night
          </span>
        )}
      </div>

      <div className="flex flex-grow flex-col">
        <div className="flex-grow bg-primary-950 px-6 pb-4 pt-5 sm:px-7">
          <h3 className="mb-3 text-2xl font-semibold text-accent-500">
            Cabin {name}
          </h3>

          <div className="mb-2 flex items-center gap-3">
            <UsersIcon className="h-5 w-5 text-primary-600" aria-hidden="true" />
            <p className="text-lg text-primary-200">
              For up to <span className="font-bold">{maxCapacity}</span>{" "}
              {maxCapacity === 1 ? "guest" : "guests"}
            </p>
          </div>

          <p className="flex items-baseline justify-end gap-3">
            {discount > 0 ? (
              <>
                <span className="text-3xl font-[350]">
                  ${regularPrice - discount}
                </span>
                <span className="font-semibold text-primary-600 line-through">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-3xl font-[350]">${regularPrice}</span>
            )}
            <span className="text-primary-200">/ night</span>
          </p>
        </div>

        <div className="border-t border-t-primary-800 bg-primary-950 text-right">
          <Link
            href={`/cabins/${id}`}
            className="inline-block border-l border-primary-800 px-6 py-4 transition-colors hover:bg-accent-600 hover:text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-500"
            aria-label={`Details and reservation for cabin ${name}`}
          >
            Details &amp; reservation &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CabinCard;
