import heroImg from "../assets/hero_section_image.webp";
import { Link } from "react-router-dom";

export const openMatches = [
  {
    id: 1,
    venue: "Dhuku Futsal Hub",
    area: "Balaju, Kathmandu",
    day: "Today",
    time: "6:00 to 7:00 PM",
    host: "Sagar",
    filled: 7,
    players: 10,
    perPlayer: 160,
  },
  {
    id: 2,
    venue: "Pulchowk Sports House",
    area: "Pulchowk, Lalitpur",
    day: "Today",
    time: "7:00 to 8:00 PM",
    host: "Prerana",
    filled: 8,
    players: 10,
    perPlayer: 150,
  },
  {
    id: 3,
    venue: "Lakeside Futsal Pokhara",
    area: "Lakeside, Pokhara",
    day: "Tomorrow",
    time: "5:00 to 6:00 PM",
    host: "Bibash",
    filled: 5,
    players: 10,
    perPlayer: 120,
  },
];


export const allMatches = [
  {
    id: 1,
    venue: "Dhuku Futsal Hub",
    area: "Balaju, Kathmandu",
    day: "Today",
    dayKey: "tonight",
    time: "6:00 to 7:00 PM",
    host: "Sagar",
    filled: 7,
    players: 10,
    perPlayer: 160,
  },
  {
    id: 2,
    venue: "Pulchowk Sports House",
    area: "Pulchowk, Lalitpur",
    day: "Today",
    dayKey: "tonight",
    time: "7:00 to 8:00 PM",
    host: "Prerana",
    filled: 8,
    players: 10,
    perPlayer: 150,
  },
  {
    id: 3,
    venue: "Lakeside Futsal Pokhara",
    area: "Lakeside, Pokhara",
    day: "Tomorrow",
    dayKey: "tomorrow",
    time: "5:00 to 6:00 PM",
    host: "Bibash",
    filled: 5,
    players: 10,
    perPlayer: 120,
  },
  {
    id: 4,
    venue: "GoalStar Arena",
    area: "Samakhusi, Kathmandu",
    day: "Tomorrow",
    dayKey: "tomorrow",
    time: "8:00 to 9:00 PM",
    host: "Anish",
    filled: 9,
    players: 10,
    perPlayer: 150,
  },
  {
    id: 5,
    venue: "Jhamel Futsal Park",
    area: "Jhamsikhel, Lalitpur",
    day: "In 2 days",
    dayKey: "weekend",
    time: "6:00 to 7:00 PM",
    host: "Rojina",
    filled: 4,
    players: 10,
    perPlayer: 130,
  },
  {
    id: 6,
    venue: "Bhaktapur Turf House",
    area: "Suryabinayak, Bhaktapur",
    day: "In 2 days",
    dayKey: "weekend",
    time: "4:00 to 5:00 PM",
    host: "Nima",
    filled: 6,
    players: 10,
    perPlayer: 100,
  },
  {
    id: 7,
    venue: "Thamel Kick-Off",
    area: "Thamel, Kathmandu",
    day: "In 3 days",
    dayKey: "weekend",
    time: "6:00 to 7:00 PM",
    host: "Kiran",
    filled: 5,
    players: 8,
    perPlayer: 250,
  },
  {
    id: 8,
    venue: "Dhuku Futsal Hub",
    area: "Balaju, Kathmandu",
    day: "Today",
    dayKey: "tonight",
    time: "8:00 to 9:00 PM",
    host: "Sujan",
    filled: 10,
    players: 10,
    perPlayer: 140,
  },
  {
    id: 9,
    venue: "Narayani Futsal, Chitwan",
    area: "Bharatpur, Chitwan",
    day: "Tomorrow",
    dayKey: "tomorrow",
    time: "6:00 to 7:00 PM",
    host: "Dipesh",
    filled: 6,
    players: 10,
    perPlayer: 90,
  },
  {
    id: 10,
    venue: "Butwal Futsal Arena",
    area: "Milanchowk, Butwal",
    day: "In 2 days",
    dayKey: "weekend",
    time: "7:00 to 8:00 PM",
    host: "Sandip",
    filled: 5,
    players: 10,
    perPlayer: 80,
  },
];


const MatchCard = ({match}) => {
const spotLeft = match.players - match.filled;
  return (
    <div className="flex flex-col rounded-3xl border border-white/[0.08] bg-[#1B1A17] p-[22px]">
      <div className="flex-none overflow-hidden rounded-2xl">
        <img
          src={heroImg}
          alt={match.venue}
          className="h-[150px] w-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <h4 className="mt-4 font-display text-2xl font-extrabold leading-[1.08] text-[#EFE9DE]">
        {match.venue}
      </h4>
      <div className="mt-[5px] text-[13.5px] font-semibold leading-[1.45] text-[#A1A1A6]">
        {match.area}
      </div>

      <div className="mt-[14px] leading-[1.3]">
        <span className="block text-base font-extrabold text-[#EFE9DE]">
          {match.day}
        </span>
        <span className="mt-0.5 block text-sm font-semibold text-[#A1A1A6]">
          {match.time}
        </span>
      </div>
      <div className="mb-4 mt-3 flex items-center gap-2 text-[13.5px] font-bold text-[#C9C4B8]">
        <span className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-[#EFE9DE] font-display text-sm font-extrabold text-dark">
          {match.host.charAt(0)}
        </span>
        Hosted by {match.host}
      </div>

      <div className="mt-auto flex items-start justify-between gap-3 border-t border-white/[0.08] pt-4">
        <div className="text-[12.5px] leading-[1.35] text-[#A1A1A6]">
          <b className="block text-[26px] font-semibold leading-[1.1] text-[#EFE9DE]">
            Rs. {match.perPlayer}
          </b>
          per player
        </div>
        <div className="text-right text-[12.5px] leading-[1.35] text-[#A1A1A6]">
          <b className="block font-display text-[27px] font-extrabold leading-[1.1] text-green">
            {spotLeft}
          </b>
          spots left
          <span className="mt-0.5 block">
            {match.filled} of {match.players} players in
          </span>
        </div>
      </div>

      <Link
        to="/login"
        className="mt-4 flex min-h-12 w-full items-center justify-center rounded-3xl bg-green px-6 py-3 text-base font-bold text-dark transition-colors hover:bg-[#CDFFAD]"
      >
        Join match
      </Link>
    </div>
  );
};

export default MatchCard;
