"use client";

import { differenceInDays, format } from "date-fns";
import { useReservation } from "./ReservationContext";
import { createBooking } from "../_lib/actions";
import SubmitButton from "./SubmitButton";

function ReservationForm({ cabin, user }) {
  const { range, resetRange } = useReservation();
  const { maxCapacity, regularPrice, discount, id } = cabin;

  const startDate = range.from;
  const endDate = range.to;

  const numNights = differenceInDays(endDate, startDate);
  const cabinPrice = numNights * (regularPrice - discount);

  const bookingData = {
    startDate,
    endDate,
    numNights,
    cabinPrice,
    cabinId: id,
  };

  const createBookingWithData = createBooking.bind(null, bookingData);

  return (
    <div className="scale-[1.01]">
      <div className="bg-primary-800 text-primary-300 px-6 py-2 flex flex-wrap gap-2 justify-between items-center sm:px-16">
        <p>Logged in as</p>

        <div className="flex gap-4 items-center">
          {/* Google avatar URL: plain img avoids a remotePatterns entry for it */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            referrerPolicy="no-referrer"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full"
            src={user.image}
            alt={user.name}
          />
          <p>{user.name}</p>
        </div>
      </div>

      <form
        action={async (formData) => {
          await createBookingWithData(formData);
          resetRange();
        }}
        className="bg-primary-900 py-10 px-6 text-lg flex gap-5 flex-col sm:px-16"
      >
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your stay?
          </label>
          <textarea
            name="observations"
            id="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            placeholder="Any pets, allergies, special requirements, etc.?"
          />
        </div>

        {startDate && endDate ? (
          <div
            className="border border-primary-700 bg-primary-800/60 px-5 py-4 text-base"
            aria-live="polite"
          >
            <p className="text-primary-200">
              {format(startDate, "EEE, MMM dd yyyy")} &rarr;{" "}
              {format(endDate, "EEE, MMM dd yyyy")}
            </p>
            <p className="mt-1 text-primary-300">
              {numNights} {numNights === 1 ? "night" : "nights"} &middot;{" "}
              <span className="font-semibold text-accent-400">
                ${cabinPrice} total
              </span>{" "}
              &middot; pay on arrival, nothing charged now
            </p>
          </div>
        ) : (
          <p className="text-base text-primary-300">
            Start by selecting your check-in and check-out dates on the
            calendar — the total will appear here before you reserve.
          </p>
        )}

        <div className="flex justify-end items-center gap-6">
          {startDate && endDate ? (
            <SubmitButton pendingLabel="Reserving...">Reserve now</SubmitButton>
          ) : null}
        </div>
      </form>
    </div>
  );
}

export default ReservationForm;
