import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";

// Cards are built from data. Empty values are removed by .filter()
const items = [
  {
    Icon: FaEnvelope,
    color: "text-pink-400",
    title: "Email",
    text: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    Icon: FaPhoneAlt,
    color: "text-green-400",
    title: "Phone",
    text: profile.phone,
    href: `tel:${profile.phone}`,
  },
  {
    Icon: FaLinkedin,
    color: "text-blue-400",
    title: "LinkedIn",
    text: profile.linkedin.replace("https://", "").replace("www.", ""),
    href: profile.linkedin,
  },
].filter((item) => item.text);

function Contact() {
  return (
    <section id="contact" className="min-h-screen pt-24 pb-16 bg-slate-900 flex items-center">
      <div className="max-w-6xl mx-auto px-4 text-center w-full">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-purple-400"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Contact Me
        </motion.h2>

        <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
          Let's connect and bring your ideas to life. Reach out through any of
          the methods below!
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ Icon, color, title, text, href }, index) => (
            <motion.a
              key={title}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="bg-slate-800 rounded-2xl p-8 flex flex-col items-center hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Icon className={`text-4xl ${color}`} />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-gray-400 break-all">{text}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;