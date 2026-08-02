import ReservationList from "@/app/_components/ReservationList";
import { auth } from "@/app/_lib/auth";
import { getBookings } from "@/app/_lib/data-service";

export const metadata = {
  title: "Your reservations",
};

export default async function Page() {
  await auth();
  const bookings = await getBookings();

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Your reservations
      </h2>

      <ReservationList bookings={bookings} />
    </div>
  );
}
