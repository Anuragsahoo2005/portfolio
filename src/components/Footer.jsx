import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { profile } from "../data/profile";

const socials = [
  { Icon: FaGithub, href: profile.github, label: "GitHub" },
  { Icon: FaLinkedin, href: profile.linkedin, label: "LinkedIn" },
  { Icon: FaEnvelope, href: `mailto:${profile.email}`, label: "Email" },
  { Icon: FaWhatsapp, href: `https://wa.me/${profile.whatsapp}`, label: "WhatsApp" },
];

function Footer() {
  return (
    <footer className="bg-black border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400">
          © {new Date().getFullYear()}{" "}
          <span className="text-purple-400 font-semibold">{profile.name}</span>.
          All rights reserved.
        </p>

        <div className="flex gap-6 text-2xl">
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              className="hover:text-purple-400 transition-colors"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;