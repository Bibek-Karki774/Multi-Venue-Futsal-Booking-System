import { Link } from "react-router-dom";
import { FaXTwitter, FaInstagram, FaFacebook, FaYoutube, FaTiktok } from "react-icons/fa6";
import logo from "../assets/maidan_logo.webp";

const socials = [
  { href: "https://x.com", Icon: FaXTwitter },
  { href: "https://www.instagram.com", Icon: FaInstagram },
  { href: "https://www.facebook.com", Icon: FaFacebook },
  { href: "https://www.youtube.com", Icon: FaYoutube },
  { href: "https://www.tiktok.com", Icon: FaTiktok },
];

const columns = [
  {
    title: "Explore",
    links: [
      { to: "/", label: "Home" },
      { to: "/venues", label: "Browse venues" },
      { to: "/slots", label: "Slot availability" },
      { to: "/matches", label: "Open Matches" },
      { to: "/gallery", label: "Gallery" },
    ],
  },
  {
    title: "Venues by city",
    links: [
      { to: "/venues?city=Kathmandu", label: "Kathmandu venues" },
      { to: "/venues?city=Lalitpur", label: "Lalitpur venues" },
      { to: "/venues?city=Pokhara", label: "Pokhara venues" },
      { to: "/venues?city=Bhaktapur", label: "Bhaktapur venues" },
      { to: "/venues?city=Chitwan", label: "Chitwan venues" },
      { to: "/venues?city=Butwal", label: "Butwal venues" },
    ],
  },
  {
    title: "Contact",
    links: [
      { to: "/about", label: "About Maidan" },
      { to: "/contact", label: "Contact us" },
      { to: "/register", label: "Create account" },
      { to: "/login", label: "Log in" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-t-4 border-green bg-dark text-[#B9BBA9] ">
      <div className="mx-auto max-w-container px-5 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="Maidan" className="h-10 w-auto" />
              <span className="text-sm text-[#A9ABA0]">Futsal, Nepal</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm">
              Approved futsal venues across Nepal, on one board.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-green hover:bg-green/10 hover:text-green"
                >
                  <social.Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-3 text-sm font-extrabold text-white">{column.title}</h4>
              {column.links.map((link) => (
                <Link key={link.to} to={link.to} className="block py-1 text-sm transition-colors hover:text-green">
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-5 text-xs">
          <span>© 2026 Maidan. Approved venues only.</span>
          <span>Follow us on X, Instagram, Facebook, YouTube and TikTok</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;