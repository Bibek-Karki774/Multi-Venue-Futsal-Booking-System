import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const About = () => {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <h1 className="font-display text-5xl font-extrabold leading-none text-white md:text-6xl">
          Futsal runs on phone calls.
          <br />
          It shouldn't<span className="text-green">.</span>
        </h1>

        <div className="mt-11 grid grid-cols-2 gap-7 rounded-3xl border border-white/[0.08] bg-[#1B1A17] px-7 py-8 lg:grid-cols-4">
          <div>
            <div className="font-display text-4xl font-extrabold leading-none text-white md:text-5xl">
              9
            </div>
            <div className="mt-2 text-[13px] font-bold text-[#B9BBA9]">
              Venues live today
            </div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold leading-none text-white md:text-5xl">
              6
            </div>
            <div className="mt-2 text-[13px] font-bold text-[#B9BBA9]">
              Cities covered
            </div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold leading-none text-white md:text-5xl">
              30<span className="text-green">%</span>
            </div>
            <div className="mt-2 text-[13px] font-bold text-[#B9BBA9]">
              Advance to lock a slot
            </div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold leading-none text-white md:text-5xl">
              7
            </div>
            <div className="mt-2 text-[13px] font-bold text-[#B9BBA9]">
              Days ahead you can book
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-2 text-base font-semibold text-green">
            Booking, start to finish
          </div>
          <h2 className="font-display text-4xl font-extrabold leading-none text-white md:text-5xl">
            From board to kickoff
          </h2>
          <p className="mt-3 max-w-xl text-[#C9C4B8]">
            Three stops between an empty hour and the first whistle.
          </p>

          <div className="mt-7 border-t border-white/10">
            <div className="grid grid-cols-[44px_1fr] gap-4 border-b border-white/10 py-6">
              <div className="pt-1 font-semibold text-green">1</div>
              <div>
                <h3 className="font-display text-[21px] font-extrabold leading-tight text-white">
                  Check the hour
                </h3>
                <p className="mt-1.5 max-w-2xl leading-relaxed text-[#C9C4B8]">
                  Live slot boards by venue and date. Free or booked, no
                  guessing and no phone tag.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-[44px_1fr] gap-4 border-b border-white/10 py-6">
              <div className="pt-1 font-semibold text-green">2</div>
              <div>
                <h3 className="font-display text-[21px] font-extrabold leading-tight text-white">
                  Book it, or open it
                </h3>
                <p className="mt-1.5 max-w-2xl leading-relaxed text-[#C9C4B8]">
                  Pay 30% advance by eSewa or Khalti to lock the hour. Short on
                  players? Mark the game open and let joiners take the empty
                  spots.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-[44px_1fr] gap-4 border-b border-white/10 py-6">
              <div className="pt-1 font-semibold text-green">3</div>
              <div>
                <h3 className="font-display text-[21px] font-extrabold leading-tight text-white">
                  Play, settle in cash
                </h3>
                <p className="mt-1.5 max-w-2xl leading-relaxed text-[#C9C4B8]">
                  Show up and play. The balance is cash at the venue, the way
                  futsal already works.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-2 text-base font-semibold text-green">
              Before a venue goes live
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-none text-white md:text-5xl">
              Every venue is checked first
            </h2>
            <p className="mt-3 max-w-md text-[#C9C4B8]">
              Nothing appears on the board just because someone filled a form.
              Each venue passes the same checks before its first slot shows.
            </p>
          </div>

          <ul>
            <li className="flex gap-4 pb-4 pt-1">
              <Check size={20} className="mt-0.5 flex-none text-green" />
              <div>
                <div className="font-bold text-white">Documents verified</div>
                <div className="mt-0.5 text-sm leading-relaxed text-[#A1A1A6]">
                  The owner's venue registration is checked before listing.
                </div>
              </div>
            </li>
            <li className="flex gap-4 border-t border-white/10 py-4">
              <Check size={20} className="mt-0.5 flex-none text-green" />
              <div>
                <div className="font-bold text-white">Real photos only</div>
                <div className="mt-0.5 text-sm leading-relaxed text-[#A1A1A6]">
                  Turf, roof and lines as they actually are, no stock pictures.
                </div>
              </div>
            </li>
            <li className="flex gap-4 border-t border-white/10 py-4">
              <Check size={20} className="mt-0.5 flex-none text-green" />
              <div>
                <div className="font-bold text-white">Prices confirmed</div>
                <div className="mt-0.5 text-sm leading-relaxed text-[#A1A1A6]">
                  The rate on the board is the rate the venue charges.
                </div>
              </div>
            </li>
            <li className="flex gap-4 border-t border-white/10 py-4">
              <Check size={20} className="mt-0.5 flex-none text-green" />
              <div>
                <div className="font-bold text-white">Hours checked</div>
                <div className="mt-0.5 text-sm leading-relaxed text-[#A1A1A6]">
                  Opening hours confirmed, so the slot board matches the gate.
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div className="mt-14 rounded-3xl border border-white/[0.08] bg-[#1B1A17] px-7 py-10 lg:px-11 lg:py-12">
          <h2 className="max-w-xl font-display text-3xl font-extrabold leading-tight text-white md:text-5xl">
            Your next game is already on the board
          </h2>
          <p className="mb-6 mt-3.5 max-w-xl text-[#B9BBA9]">
            Tonight's free hours are up. Pick one, or join a match that needs
            you.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/slots"
              className="rounded-full bg-green px-6 py-3 font-semibold text-dark transition-colors hover:bg-[#CDFFAD]"
            >
              Check tonight's slots
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-green hover:text-green"
            >
              List your venue
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;