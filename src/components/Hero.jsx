import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaLaptopCode } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { profile } from "../data/profile";

// Each floating icon: which icon, its color, its position, animation delay
const floatingIcons = [
  { Icon: FaReact, color: "text-cyan-400", pos: "top-0 left-8", delay: 0 },
  { Icon: FaNodeJs, color: "text-green-500", pos: "top-6 right-6", delay: 0.5 },
  { Icon: SiMongodb, color: "text-emerald-400", pos: "bottom-10 left-0", delay: 1 },
  { Icon: FaHtml5, color: "text-orange-500", pos: "bottom-0 right-10", delay: 1.5 },
  { Icon: FaCss3Alt, color: "text-blue-500", pos: "top-1/2 right-0", delay: 2 },
];

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 flex items-center bg-linear-to-b from-black to-slate-900"
    >
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold">
            Hi, I'm <span className="text-purple-400">{profile.firstName}</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl leading-relaxed text-gray-200">
            I'm a <span className="text-green-400 font-semibold">MERN Stack Developer</span>{" "}
            passionate about building high-quality applications using modern tech
            like <span className="text-blue-400 font-semibold">React</span>,{" "}
            <span className="text-pink-400 font-semibold">Node.js</span>, and{" "}
            <span className="text-teal-300 font-semibold">MongoDB</span>. I love
            solving real-world problems with clean, scalable code.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-700 font-semibold transition-colors"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-purple-500 hover:bg-purple-500/20 font-semibold transition-colors"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right: illustration */}
        <motion.div
          className="relative h-80 md:h-96"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <FaLaptopCode className="text-purple-400 text-[9rem] md:text-[12rem]" />
          </div>

          {/* Floating icons */}
          {floatingIcons.map(({ Icon, color, pos, delay }, index) => (
            <motion.div
              key={index}
              className={`absolute ${pos} ${color} text-4xl md:text-5xl`}
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay }}
            >
              <Icon />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;