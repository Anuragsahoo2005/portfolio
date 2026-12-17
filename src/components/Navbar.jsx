import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/profile";
import ProfileModal from "./ProfileModal";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-linear-to-b from-black to-slate-900/90 backdrop-blur">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Photo (opens popup) + name (goes Home) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowProfile(true)}
              aria-label="Open profile"
              className="shrink-0"
            >
              <img
                src={profile.photo}
                alt={profile.name}
                className="w-12 h-12 rounded-full border-2 border-purple-500 object-cover hover:scale-110 transition-transform"
              />
            </button>
            <a href="#home" className="text-lg md:text-2xl font-bold text-purple-400">
              {profile.name}
              <span className="hidden lg:inline text-white font-light">
                {" "}| {profile.role}
              </span>
            </a>
          </div>

          {/* Desktop links */}
          <ul className="hidden md:flex gap-6 font-semibold">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-purple-400 transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger (mobile) */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <ul className="md:hidden flex flex-col items-center gap-4 pb-4 font-semibold bg-slate-900">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="hover:text-purple-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>

      {/* Outside <nav> on purpose, see the note below */}
      <AnimatePresence>
        {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
      </AnimatePresence>
    </>
  );
}

export default Navbar;