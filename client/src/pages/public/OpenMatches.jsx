import { useState } from "react";
import { Link } from "react-router-dom";
import MatchCard, { allMatches } from "../../components/MatchCard";

const filters = [
  { key: "all", label: "All matches" },
  { key: "tonight", label: "Tonight" },
  { key: "tomorrow", label: "Tomorrow" },
  { key: "weekend", label: "This weekend" },
];

const OpenMatches = () => {
  const [filter, setFilter] = useState("all");
  const list =
    filter === "all"
      ? allMatches
      : allMatches.filter((match) => match.dayKey === filter);

        return (
    <section className="py-16">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="mb-6">
          <div className="mb-2 text-base font-semibold text-green">
            Games short on players
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-none text-white md:text-6xl">
            Open Matches<span className="text-green">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[#C9C4B8]">
            Booked games, short on players. Pay only your share.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={
                f.key === filter
                  ? "rounded-full bg-green px-4 py-2 text-sm font-semibold text-dark hover:cursor-pointer"
                  : "rounded-full border border-white/20 px-4 py-2 hover:cursor-pointer text-sm font-semibold text-white transition-colors hover:border-green hover:text-green"
              }
            >
              {f.label}
            </button>
          ))}
        </div>

        {list.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        ) : (
          <p className="text-[#C9C4B8]">
            No matches here right now. Try another filter.
          </p>
        )}

        <p className="mt-8 text-sm text-[#A1A1A6]">
          Hosting instead? Book a venue and mark the game open. Joiners pay
          their share.{" "}
          <Link
            to="/register"
            className="font-extrabold text-white underline decoration-green underline-offset-4"
          >
            Create an account to host
          </Link>
          .
        </p>
      </div>
    </section>
  );
};

export default OpenMatches;