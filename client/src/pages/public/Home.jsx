import heroImg from "../../assets/hero_section_image.webp";
import quote_section_image from "../../assets/quote_section_image.webp";
import { Link } from "react-router-dom";
import MatchCard, { openMatches } from "../../components/MatchCard";
import VenueRow from "../../components/VenueRow";
import { featuredVenues } from "../../components/VenueRow";
import PitchLine from "../../components/PitchLine";
import { useState } from "react";

const faqs = [
  {
    q: "Can I browse venues without an account?",
    a: "Yes. Visitors can browse approved venues, view venue information, check the displayed slot schedule and explore open matches. You need an account to make a booking or join a match.",
  },
  {
    q: "Can I book a slot from this demo?",
    a: "Not yet. This is a visitor preview. Booking opens once you create an account and the venue is live.",
  },
  {
    q: "How will payments work in the finished project?",
    a: "You pay a small advance online through eSewa or Khalti, and the balance in cash at the venue.",
  },
  {
    q: "Can I check slot availability before registering?",
    a: "Yes. The slot page shows free hours for the next 7 days, no account needed.",
  },
  {
    q: "How can a venue appear on the platform?",
    a: "Venue owners register, upload their venue documents for verification, and once approved their venue appears on the platform.",
  },
];

const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[600px] overflow-hidden bg-dark text-[#F2F4EC]">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Hero Image"
            className="h-full w-full object-cover object-[center_62%]"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-container px-5 py-[60px] md:px-8 lg:py-[92px]">
          <span className="inline-flex items-center gap-[9px] rounded-full border border-green/50 bg-dark/70 px-[15px] py-2 text-[13px] font-bold text-light">
            <span className="h-2 w-2 flex-none rounded-full bg-green" />
            Futsal across Nepal, no more phone-around
          </span>

          <h1 className="mt-[22px] max-w-[10ch] font-display text-[54px] md:text-[80px] lg:text-[124px] font-extrabold leading-[0.98] text-white">
            Find a turf.
            <br />
            Fill the team.
            <br />
            <span className="text-green">Just play.</span>
          </h1>

          <p className="mb-[26px] mt-5 max-w-[48ch] text-[18px] leading-[1.6] text-[#D9DCD0] lg:text-[20px]">
            Real free hours, real prices, and games that need players. Across
            Nepal.
          </p>

          <div className="flex flex-wrap gap-[10px]">
            <Link
              to="/slots"
              className="rounded-3xl bg-green px-[26px] py-[14px] text-base font-semibold text-dark transition-colors hover:bg-[#CDFFAD]"
            >
              Check tonight's slots
            </Link>
            <Link
              to="/matches"
              className="rounded-3xl border border-white/45 px-[26px] py-[14px] text-base font-semibold text-[#F2F4EC] transition-colors hover:border-green hover:text-green"
            >
              Open Matches
            </Link>
          </div>
        </div>
      </section>

      {/*Open Match Section*/}
      <section className="py-16">
        <div className="mx-auto max-w-container px-5 md:px-8">
          <div className="mb-6 flex flex-wrap items-end gap-4">
            <div>
              <div className="mb-[10px] text-[17px] font-semibold text-green">
                Games that need players
              </div>
              <h2 className="font-display text-[38px] md:text-[46px] lg:text-[56px] font-extrabold leading-[1.02] text-white">
                Open matches
              </h2>
              <p className="mt-[10px] max-w-[52ch] text-[16.5px] text-[#C9C4B8]">
                Booked games, short on players. Split the cost and play.
              </p>
            </div>
            <Link
              to="/matches"
              className="ml-auto border-b-[3px] border-green py-1.5 font-extrabold text-[#EFE9DE]"
            >
              All open matches
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {openMatches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      </section>
      <PitchLine />

      {/*Venue Section*/}
      <section className="py-16">
        <div className="mx-auto max-w-container px-5 md:px-8">
          <div className="mb-6 flex flex-wrap items-end gap-4">
            <div>
              <div className="mb-[10px] text-[17px] font-semibold text-green">
                Approved venues
              </div>
              <h2 className="font-display text-[38px] md:text-[46px] lg:text-[56px] font-extrabold leading-[1.02] text-white">
                Venues people rate
              </h2>
            </div>
            <Link
              to="/venues"
              className="ml-auto border-b-[3px] border-green py-1.5 font-extrabold text-[#EFE9DE]"
            >
              Browse all 9 venues
            </Link>
          </div>
          <div className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] px-6">
            {featuredVenues.map((venue, index) => (
              <VenueRow key={venue.id} venue={venue} index={index} />
            ))}
          </div>
        </div>
      </section>
      <PitchLine />

      {/* How It Works Section */}
      <section className="py-16">
        <div className="mx-auto max-w-container px-5 md:px-8">
          <div className="mb-6">
            <div className="mb-2 text-lg font-semibold text-green">
              How it works
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-tight text-white md:text-5xl">
              Three steps, no phone tag
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] p-6">
              <div className="font-display text-4xl font-extrabold text-green">
                01
              </div>
              <h3 className="mb-1 mt-3 text-lg font-extrabold text-[#EFE9DE]">
                Check the hour
              </h3>
              <p className="text-[#C9C4B8]">
                Live slot boards by venue and date. Free or booked, no guessing.
              </p>
            </div>
            <div className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] p-6">
              <div className="font-display text-4xl font-extrabold text-green">
                02
              </div>
              <h3 className="mb-1 mt-3 text-lg font-extrabold text-[#EFE9DE]">
                Book with 30% advance
              </h3>
              <p className="text-[#C9C4B8]">
                Pay 30% by eSewa or Khalti. Balance is cash at the venue.
              </p>
            </div>
            <div className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] p-6">
              <div className="font-display text-4xl font-extrabold text-green">
                03
              </div>
              <h3 className="mb-1 mt-3 text-lg font-extrabold text-[#EFE9DE]">
                Short on players? Open it
              </h3>
              <p className="text-[#C9C4B8]">
                List the game as an Open Match. Joiners pay their share.
              </p>
            </div>
          </div>
        </div>
      </section>
      <PitchLine />

      {/* Quote Section */}
      <section className="py-16">
        <div className="mx-auto grid max-w-container grid-cols-1 gap-6 px-5 md:px-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="mb-3 text-lg font-semibold text-green">
              From the venues
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-[#EFE9DE] md:text-5xl">
              "Friday 7 PM at Pulchowk used to take nine phone calls. Now it
              takes{" "}
              <span className="rounded-md bg-green px-2 text-dark">
                one screen
              </span>
              ."
            </h2>
            <p className="mt-3 text-[#C9C4B8]">
              Regular at Pulchowk Sports House, Lalitpur
            </p>
            <Link
              to="/gallery"
              className="mt-4 inline-flex rounded-3xl bg-green px-6 py-3 text-base font-semibold text-dark transition-colors hover:bg-[#CDFFAD]"
            >
              See the gallery
            </Link>
          </div>
          <div className="h-64 overflow-hidden rounded-3xl lg:col-span-2 lg:h-auto">
            <img
              src={quote_section_image}
              alt="Close-up futsal action, ball at a player's feet"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
      <PitchLine />

      {/* FAQ Section */}
      <section className="py-16">
        <div className="mx-auto max-w-container px-5 md:px-8">
          <div className="mb-6">
            <div className="mb-2 text-lg font-semibold text-green">
              Good to know
            </div>
            <h2 className="font-display text-4xl font-extrabold leading-tight text-white md:text-5xl">
              Question & Answers
            </h2>
          </div>
          <div>
            {faqs.map((faq, index) => (
              <div
                key={faq.q}
                className="border-b border-white/[0.08] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left text-base font-bold text-[#EFE9DE]"
                >
                  <span>{faq.q}</span>
                  <span
                    className={`flex-none text-2xl font-bold text-green transition-transform ${
                      openFaq === index ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openFaq === index ? "max-h-48" : "max-h-0"
                  }`}
                >
                  <p className="max-w-2xl pb-5 pr-10 text-[#C9C4B8]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
