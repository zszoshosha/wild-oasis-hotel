import Link from "next/link";

export const metadata = {
  title: "Reservation confirmed",
  robots: { index: false },
};

export default function Page() {
  return (
    <div className="mx-auto mt-4 max-w-xl space-y-6 text-center">
      <h1 className="text-3xl font-semibold">
        Thank you for your reservation!
      </h1>
      <p className="text-lg text-primary-200">
        Your cabin is reserved — nothing was charged. You can review, edit, or
        cancel your booking from your guest area before arrival, and payment
        is due when you check in.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/account/reservations"
          className="inline-block bg-accent-500 px-6 py-3 text-lg font-semibold text-primary-800 transition-colors hover:bg-accent-600"
        >
          Manage your reservations &rarr;
        </Link>
        <Link
          href="/cabins"
          className="inline-block border border-primary-700 px-6 py-3 text-lg transition-colors hover:border-accent-500 hover:text-accent-400"
        >
          Browse more cabins
        </Link>
      </div>
    </div>
  );
}
