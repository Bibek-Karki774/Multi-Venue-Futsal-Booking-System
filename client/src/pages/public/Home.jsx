import heroImg from "../../assets/hero_section_image.webp";
import { Link } from "react-router-dom";
import MatchCard, { openMatches } from "../../components/MatchCard";





const Home = () => {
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

        <h1 className="mt-[22px] max-w-[10ch] font-display text-[clamp(54px,10.5vw,124px)] font-extrabold leading-[0.98] text-white">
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
        <h2 className="font-display text-[clamp(38px,5.8vw,56px)] font-extrabold leading-[1.02] text-white">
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


        </>




  );
};

export default Home;
