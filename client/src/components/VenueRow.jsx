import heroImg from "../assets/hero_section_image.webp";
import { Link } from "react-router-dom";
export const featuredVenues = [
  {
    id: "pulchowk",
    name: "Pulchowk Sports House",
    area: "Pulchowk, Lalitpur",
    hours: "5 AM to 10 PM",
    price: "1,100",
    desc: "Lalitpur's best kept venue. Clean lines and a handwritten league wall.",
    tags: ["Floodlights", "League wall", "Showers", "Cycle parking"],
  },
  {
    id: "dhuku",
    name: "Dhuku Futsal Hub",
    area: "Balaju, Kathmandu",
    hours: "6 AM to 10 PM",
    price: "1,200",
    desc: "FIFA size turf under a high steel roof. Floodlights and a cafe on site.",
    tags: ["Floodlights", "Changing rooms", "Cafe", "Parking for 20 bikes"],
  },
  {
    id: "lakeside",
    name: "Lakeside Futsal Pokhara",
    area: "Lakeside, Pokhara",
    hours: "6 AM to 10 PM",
    price: "800",
    desc: "Play with Machhapuchhre behind the goal, two minutes from the lake.",
    tags: ["Floodlights", "Lake view", "Spectator bank", "Drinks & snacks"],
  },
];


export const allVenues = [
  {
    id: "dhuku",
    name: "Dhuku Futsal Hub",
    area: "Balaju, Kathmandu",
    city: "Kathmandu",
    hours: "6 AM to 10 PM",
    price: "1,200",
    desc: "FIFA size turf under a high steel roof. Floodlights and a cafe on site.",
    tags: ["Floodlights", "Changing rooms", "Cafe", "Parking for 20 bikes"],
  },
  {
    id: "samakhusi",
    name: "GoalStar Arena",
    area: "Samakhusi, Kathmandu",
    city: "Kathmandu",
    hours: "6 AM to 11 PM",
    price: "1,000",
    desc: "A big, fast pitch behind Samakhusi chowk. Viewing deck for friends.",
    tags: ["Floodlights", "Viewing deck", "Showers", "Drinks counter"],
  },
  {
    id: "thamel",
    name: "Thamel Kick-Off",
    area: "Thamel, Kathmandu",
    city: "Kathmandu",
    hours: "7 AM to 10 PM",
    price: "1,500",
    desc: "Rooftop pitch above Thamel with valley views. Booked out most Fridays.",
    tags: ["Rooftop pitch", "Valley view", "Lockers", "Music system"],
  },
  {
    id: "pulchowk",
    name: "Pulchowk Sports House",
    area: "Pulchowk, Lalitpur",
    city: "Lalitpur",
    hours: "5 AM to 10 PM",
    price: "1,100",
    desc: "Lalitpur's best kept venue. Clean lines and a handwritten league wall.",
    tags: ["Floodlights", "League wall", "Showers", "Cycle parking"],
  },
  {
    id: "jhamsikhel",
    name: "Jhamel Futsal Park",
    area: "Jhamsikhel, Lalitpur",
    city: "Lalitpur",
    hours: "6 AM to 10 PM",
    price: "900",
    desc: "Friendly 5 a side hangout near Jhamsikhel cafes. Great for first timers.",
    tags: ["Floodlights", "Bibs provided", "Seating for 30", "Nearby cafes"],
  },
  {
    id: "lakeside",
    name: "Lakeside Futsal Pokhara",
    area: "Lakeside, Pokhara",
    city: "Pokhara",
    hours: "6 AM to 10 PM",
    price: "800",
    desc: "Play with Machhapuchhre behind the goal, two minutes from the lake.",
    tags: ["Floodlights", "Lake view", "Spectator bank", "Drinks & snacks"],
  },
  {
    id: "suryabinayak",
    name: "Bhaktapur Turf House",
    area: "Suryabinayak, Bhaktapur",
    city: "Bhaktapur",
    hours: "6 AM to 9 PM",
    price: "700",
    desc: "Big, breezy and cheaper than the valley core. Popular with school teams.",
    tags: ["Floodlights", "Team training slots", "Parking", "Water & towels"],
  },
  {
    id: "bharatpur",
    name: "Narayani Futsal, Chitwan",
    area: "Bharatpur, Chitwan",
    city: "Chitwan",
    hours: "6 AM to 10 PM",
    price: "600",
    desc: "Chitwan's first venue on Maidan. Fans on full, ice water on tap.",
    tags: ["Fans & cooling", "Ice water", "Changing room", "Seating"],
  },
  {
    id: "butwal",
    name: "Butwal Futsal Arena",
    area: "Milanchowk, Butwal",
    city: "Butwal",
    hours: "6 AM to 10 PM",
    price: "500",
    desc: "Butwal's busy evening venue near Milanchowk. Quick games, cold drinks after.",
    tags: ["Floodlights", "Changing rooms", "Drinks counter", "Bike parking"],
  },
];

const VenueRow = ({ venue, index }) => {
  return (
    <Link
      to={`/venues/${venue.id}`}
      className="grid grid-cols-1 gap-0 border-b border-white/[0.08] py-6 last:border-b-0 md:grid-cols-[40px_320px_1fr_auto] md:items-start md:gap-6"
    >
        <span className="hidden pt-1.5 text-[15px] font-semibold text-[#A1A1A6] md:block">
        0{index + 1}
      </span>

      <span className="block overflow-hidden rounded-2xl">
        <img src={heroImg} alt={venue.name} className="h-[216px] w-full object-cover md:h-[196px]" />
      </span>

      <span>
        <span className="text-[12.5px] font-medium text-green">{venue.area}</span>
        <h3 className="mb-1 mt-3 font-display text-[29px] font-extrabold leading-[1.04] text-[#EFE9DE] md:mt-0.5 md:text-[32px]">
          {venue.name}
        </h3>
    
        <p className="my-2 max-w-[58ch] text-[#C9C4B8]">{venue.desc}</p>
        <span className="mt-[10px] flex flex-wrap gap-1.5">
          {venue.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-[#26241F] px-[11px] py-[5px] text-[12.5px] font-semibold text-[#C9C4B8]">
              {tag}
            </span>
          ))}
        </span>
        <span className="mt-[14px] inline-flex items-center gap-[7px] text-[14.5px] font-extrabold text-[#EFE9DE]">
          <u className="border-b-[3px] border-green no-underline">View venue & slots</u>
          <span>→</span>
        </span>
      </span>


       <span className="mt-[14px] md:mt-0.5 md:min-w-[150px] md:text-right">
        <span className="block text-[13px] font-semibold text-[#A1A1A6]">Open {venue.hours}</span>
        <span className="block font-display text-[32px] font-extrabold leading-[1.1] text-[#EFE9DE]">
          Rs. {venue.price}
        </span>
        <span className="text-[13px] text-[#A1A1A6]">per hour</span>
      </span>


    </Link>
  );
};

export default VenueRow;
