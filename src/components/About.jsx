import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { FaGraduationCap, FaRocket } from "react-icons/fa";
import { FiCode } from "react-icons/fi";
import { profile } from "../data/profile";

const cards = [
  {
    Icon: FaGraduationCap,
    color: "text-yellow-400",
    title: profile.course,
    text: `${profile.college}, ${profile.year}`,
  },
  {
    Icon: FiCode,
    color: "text-green-400",
    title: "Tech Stack",
    text: "React, Node.js, MongoDB, Tailwind",
  },
  {
    Icon: FaRocket,
    color: "text-blue-400",
    title: "Ready to Launch",
    text: profile.goal,
  },
];

// One card: 3D flip-in (outer) + mouse tilt (inner)
function TiltCard({ Icon, color, title, text, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ transformPerspective: 1000, transformOrigin: "bottom" }}
      initial={{ opacity: 0, rotateX: 70, y: 80 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          transformPerspective: 1000,
        }}
        className="bg-slate-800 rounded-2xl p-8 flex flex-col items-center shadow-xl shadow-purple-500/10 hover:shadow-purple-500/30 transition-shadow"
      >
        <div style={{ transform: "translateZ(50px)" }}>
          <Icon className={`text-5xl ${color}`} />
        </div>
        <h3
          className="mt-4 text-xl font-semibold"
          style={{ transform: "translateZ(35px)" }}
        >
          {title}
        </h3>
        <p
          className="mt-2 text-gray-400"
          style={{ transform: "translateZ(20px)" }}
        >
          {text}
        </p>
      </motion.div>
    </motion.div>
  );
}

function About() {
  const ref = useRef(null);

  // scrollYProgress goes from 0 to 1 while the section scrolls into view
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [45, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <section
      ref={ref}
      id="about"
      className="min-h-screen pt-24 pb-16 bg-black overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Heading + text: tied to scroll position */}
        <motion.div
          style={{
            rotateX,
            scale,
            opacity,
            transformPerspective: 1000,
            transformOrigin: "center bottom",
          }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-purple-400">
            About Me
          </h2>

          <div className="mt-10 max-w-3xl mx-auto space-y-6 text-lg md:text-xl text-gray-200">
            <p>
              Hello! I'm{" "}
              <span className="text-yellow-400 font-semibold">
                {profile.firstName}
              </span>
              , a passionate and curious{" "}
              <span className="text-green-400 font-semibold">{profile.role}</span>{" "}
              from <span className="font-bold text-white">{profile.college}</span>.
            </p>
            <p>{profile.about}</p>
            <p>
              I love exploring new technologies and bringing ideas to life
              through code!
            </p>
          </div>
        </motion.div>

        {/* 3 cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <TiltCard key={card.title} {...card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;