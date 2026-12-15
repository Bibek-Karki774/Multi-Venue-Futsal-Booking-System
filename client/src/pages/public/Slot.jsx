import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { DayPicker } from "@daypicker/react";
import { allVenues } from "../../components/VenueRow";


const hours = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

// It will change the formate of hour and also add AM/PM
const fmtHour = (hour) => {
  if (hour === 12) return "12:00 PM";
  if (hour < 12) return hour + ":00 AM";
  return hour - 12 + ":00 PM";
};



// Hardcoded booked hours
const bookedSlots = {
  dhuku: [7, 12, 18, 19],
  samakhusi: [8, 13, 17, 20],
  thamel: [9, 14, 18, 21],
  pulchowk: [6, 12, 17, 19],
  jhamsikhel: [8, 11, 16, 19],
  lakeside: [7, 13, 18],
  suryabinayak: [9, 15, 17],
  bharatpur: [10, 14, 19],
  butwal: [8, 12, 18, 20],
};

const Slot = () => {
  const [params] = useSearchParams();
  const startVenue = allVenues.some((v) => v.id === params.get("venue"))
    ? params.get("venue")
    : "dhuku";

    // Booking opens 1 week ahead only
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const lastDay = new Date(today);
  lastDay.setDate(lastDay.getDate() + 6);

 
  const [venueId, setVenueId] = useState(startVenue);
  const [selDate, setSelDate] = useState(today);
  const [selectedHour, setSelectedHour] = useState(null);

 
  const venue = allVenues.find((v) => v.id === venueId);
  const isBooked = (hour) => bookedSlots[venueId].includes(hour);

  const changeVenue = (id) => {
    setVenueId(id);
    setSelectedHour(null);
  };

  const changeDay = (d) => {
    if (d) {
      setSelDate(d);
      setSelectedHour(null);
    }
  };


    const tapSlot = (hour) => {
    setSelectedHour(selectedHour === hour ? null : hour);
  };


   return (
    <section className="py-16">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="mb-6">
          <div className="mb-2 text-base font-semibold text-green">
            View only for visitors
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-none text-white md:text-6xl">
            Pick a slot<span className="text-green">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[#C9C4B8]">
            Pick a day within the next week, then tap a free hour.
          </p>
        </div>

        <div className="mb-6 max-w-[560px]">
          <label className="mb-2 block text-sm font-extrabold text-white">
            Venue
          </label>
          <select
            value={venueId}
            onChange={(e) => changeVenue(e.target.value)}
            className="w-full rounded-xl border border-white/30 bg-[#1B1A17] px-4 py-3 text-white outline-none focus:border-green"
          >
            {allVenues.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}, {v.city}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[400px_1fr] lg:gap-8">
          <div className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] p-6">
            <DayPicker
              mode="single"
              selected={selDate}
              onSelect={changeDay}
              disabled={[{ before: today }, { after: lastDay }]}
              startMonth={today}
              endMonth={lastDay}
              showOutsideDays
            />
            <div className="mt-3.5 flex items-center gap-2 text-[12px] text-[#A1A1A6]">
              <span className="h-1.5 w-1.5 flex-none rounded-full bg-green" />
              Slots open up to 1 week ahead
            </div>
          </div>

          <div>
            <h3 className="font-display text-[27px] font-extrabold text-white">
              {selDate.toLocaleDateString("en-US", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </h3>

            <div className="mb-4 mt-2.5 flex flex-wrap gap-4 text-[13px] font-semibold text-[#C9C4B8]">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-green bg-[#1B1A17]" />
                Available
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-green" />
                Selected
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-[#26241F]" />
                Booked
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
              {hours.map((hour) => {
                if (isBooked(hour)) {
                  return (
                    <div
                      key={hour}
                      className="rounded-2xl border border-white/[0.08] bg-[#26241F] px-4 py-[15px] opacity-55"
                    >
                      <span className="block text-[15px] font-semibold text-white">
                        {fmtHour(hour)}
                      </span>
                      <div className="mt-[3px] text-[13px] text-[#A1A1A6]">
                        Rs. {venue.price}
                      </div>
                      <span className="mt-2.5 inline-block rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-extrabold text-[#FF8A8A]">
                        Booked
                      </span>
                    </div>
                  );
                }
                const isSel = selectedHour === hour;
                return (
                  <button
                    key={hour}
                    type="button"
                    onClick={() => tapSlot(hour)}
                    className={
                      isSel
                        ? "rounded-2xl border border-green bg-green px-4 py-[15px] text-left text-dark"
                        : "rounded-2xl border border-white/[0.08] bg-[#1B1A17] px-4 py-[15px] text-left text-white transition-colors hover:border-green"
                    }
                  >
                    <span className="block text-[15px] font-semibold">
                      {fmtHour(hour)}
                    </span>
                    <div
                      className={
                        "mt-[3px] text-[13px] " +
                        (isSel ? "text-[#2A3316]" : "text-[#A1A1A6]")
                      }
                    >
                      Rs. {venue.price}
                    </div>
                    <span
                      className={
                        isSel
                          ? "mt-2.5 inline-block rounded-full bg-dark px-2.5 py-1 text-[11px] font-extrabold text-green"
                          : "mt-2.5 inline-block rounded-full border border-white/20 px-2.5 py-1 text-[11px] font-extrabold text-green"
                      }
                    >
                      {isSel ? "Selected" : "Available"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="sticky bottom-3.5 mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-3xl border border-white/[0.08] bg-[#1B1A17] px-5 py-4">
              <div className="text-sm text-[#C9C4B8]">
                {selectedHour !== null ? (
                  <>
                    <span className="font-bold text-white">1 hour</span>,{" "}
                    {fmtHour(selectedHour)} to {fmtHour(selectedHour + 1)}
                    <br />
                    {venue.name}
                  </>
                ) : (
                  <>
                    No hour picked yet, tap an{" "}
                    <span className="font-bold text-white">Available</span>{" "}
                    slot.
                  </>
                )}
              </div>
              <div className="ml-auto text-right">
                <div className="text-[11px] font-bold text-[#A1A1A6]">Total</div>
                <div className="font-display text-[27px] font-extrabold leading-none text-white">
                  Rs. {selectedHour !== null ? venue.price : "0"}
                </div>
              </div>
              {selectedHour !== null ? (
                <Link
                  to="/login"
                  className="rounded-full bg-green px-6 py-3 font-semibold text-dark transition-colors hover:bg-[#CDFFAD]"
                >
                  Continue
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="cursor-not-allowed rounded-full bg-white/10 px-6 py-3 font-semibold text-[#A1A1A6]"
                >
                  Continue
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Slot;
