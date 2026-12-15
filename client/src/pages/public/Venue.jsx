import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import VenueRow, { allVenues } from "../../components/VenueRow";

const cities = [
  "All",
  "Kathmandu",
  "Lalitpur",
  "Pokhara",
  "Bhaktapur",
  "Chitwan",
  "Butwal",
];

const Venue = () => {
  const [params] = useSearchParams();
  const startCity = cities.includes(params.get("city"))
    ? params.get("city")
    : "All";
  const [city, setCity] = useState(startCity);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const list = allVenues.filter((venue) => {
    const matchCity = city === "All" || venue.city === city;
    const matchSearch = (venue.name + " " + venue.area)
      .toLowerCase()
      .includes(search.toLowerCase());
    const price = Number(venue.price.replaceAll(",", ""));
    const matchPrice = maxPrice === "" || price <= Number(maxPrice);
    return matchCity && matchSearch && matchPrice;
  });

    return (
    <section className="py-16">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="mb-6">
          <div className="mb-2 text-base font-semibold text-green">
            Approved venues only
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-none text-white md:text-6xl">
            Venues<span className="text-green">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[#C9C4B8]">
            Approved venues across Nepal, from Kathmandu to Pokhara and beyond.
            Prices per hour.
          </p>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCity(c)}
              className={
                c === city
                  ? "rounded-full bg-green px-4 py-2 text-sm font-semibold text-dark"
                  : "rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-green hover:text-green"
              }
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-bold">
              Search name or area
            </label>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g. Lakeside, Balaju, rooftop"
              className="w-full rounded-xl border border-white/30 bg-dark px-4 py-3 text-white outline-none focus:border-green"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-bold">
              Max price / hour
            </label>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full rounded-xl border border-white/30 bg-dark px-4 py-3 text-white outline-none focus:border-green"
            >
              <option value="">Any price</option>
              <option value="800">Up to रू 800</option>
              <option value="1000">Up to रू 1,000</option>
              <option value="1200">Up to रू 1,200</option>
              <option value="1500">Up to रू 1,500</option>
            </select>
          </div>
        </div>

        <p className="mb-3 text-sm text-[#A1A1A6]">
          {list.length} of {allVenues.length} venues
        </p>

        {list.length > 0 ? (
          <div className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] px-6">
            {list.map((venue, index) => (
              <VenueRow key={venue.id} venue={venue} index={index} />
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] px-6 py-10 text-center text-[#C9C4B8]">
            No venue matches that combination. Try a higher max price or another
            city.
          </p>
        )}
      </div>
    </section>
  );
};

export default Venue;