import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/maidan_logo.webp";
import { Menu, X } from "lucide-react";

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const LINKS = [
    { to: "/", label: "Home" },
    { to: "/venues", label: "Venues" },
    { to: "/matches", label: "Open Matches" },
    { to: "/slots", label: "Slots" },
    { to: "/gallery", label: "Gallery" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-dark">
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-baseline gap-2"
        >
          <img src={logo} alt="Maidan Logo" className="h-10 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
          <NavLink
  key={link.to}
  to={link.to}
  end={link.to === "/"}
  className="group relative rounded-full px-3 py-2 text-sm font-semibold text-[#F2F0E9] transition-colors duration-200 hover:bg-white/10"
>
  {({ isActive }) => (
    <>
      {link.label}
      <span
        className={`absolute bottom-1 left-3 right-3 h-[2px] origin-left rounded-full bg-green transition-transform duration-200 ${
          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </>
  )}
</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            to="/register"
            className="hidden rounded-full px-3 py-3 text-sm font-bold text-[#F2F0E9] transition-colors hover:bg-white/10 sm:block"
          >
            Create account
          </Link>

          <Link
            to="/login"
            className="hidden rounded-full bg-green px-4 py-2 text-sm font-bold text-dark transition-transform hover:scale-[1.03] hover:bg-[#CDFFAD] sm:block"
          >
            Log in
          </Link>

          <button
            type="button"
            onClick={() => setOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F2F0E9] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Naviation Menu*/}

      {open && (
        <nav className="border-t border-white/10 bg-dark px-4 pb-6 pt-2 lg:hidden">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-2xl px-3 py-3 text-base font-semibold ${
                  isActive ? "bg-white/10 text-[#F2F0E9]" : "text-[#F2F0E9]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-4 flex gap-2 px-1">
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full border border-white/20 px-4 py-2.5 text-center text-sm font-bold text-[#F2F0E9]"
            >
              Log in
            </Link>
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full bg-green px-4 py-2.5 text-center text-sm font-bold text-dark"
            >
              Create account
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default NavBar;
