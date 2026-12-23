import Cabin from "@/app/_components/Cabin";
import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import { getCabinImage } from "@/app/_lib/cabin-images";
import NotFound from "./not-found";

import Link from "next/link";
import { Suspense } from "react";

export async function generateMetadata({ params }) {
  const cabin = await getCabin(params.cabinId);

  if (!cabin) return { title: "Cabin not found" };

  const { name, description } = cabin;
  const image = getCabinImage(cabin);
  return {
    title: `Cabin ${name}`,
    description: description
      ? description.slice(0, 160)
      : `Reserve cabin ${name} at The Wild Oasis in the Italian Dolomites.`,
    openGraph: { images: [{ url: image.src, alt: image.alt }] },
  };
}

export async function generateStaticParams() {
  const cabins = await getCabins();

  const ids = cabins.map((cabin) => ({ cabinId: String(cabin.id) }));

  return ids;
}

export default async function Page({ params }) {
  const cabin = await getCabin(params.cabinId);

  if (!cabin) return <NotFound />;

  return (
    <div className="max-w-6xl mx-auto mt-4 sm:mt-8">
      <Link
        href="/cabins"
        className="mb-6 inline-block text-primary-200 transition-colors hover:text-accent-400"
      >
        &larr; Back to all cabins
      </Link>

      <Cabin cabin={cabin} />

      <div>
        <h2 className="mb-4 text-center text-3xl font-semibold text-accent-400 sm:text-5xl">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>
        <ol className="mx-auto mb-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-primary-200">
          <li>
            <span className="font-semibold text-accent-400">1.</span> Pick
            your dates
          </li>
          <li>
            <span className="font-semibold text-accent-400">2.</span> Add
            guests &amp; notes
          </li>
          <li>
            <span className="font-semibold text-accent-400">3.</span> Reserve
            — no payment now
          </li>
        </ol>

        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}
