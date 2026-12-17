import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaLaptopCode,
  FaJava,
  FaPython,
} from "react-icons/fa";
import { SiTailwindcss, SiExpress, SiMongodb, SiPostman } from "react-icons/si";
import { FiCode } from "react-icons/fi";
import { skills } from "../data/skills";

// Lookup table: skill name -> icon and color
const iconMap = {
  HTML: { Icon: FaHtml5, color: "text-orange-500" },
  CSS: { Icon: FaCss3Alt, color: "text-blue-500" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "text-cyan-400" },
  Bootstrap: { Icon: FaBootstrap, color: "text-purple-500" },
  JavaScript: { Icon: FaJs, color: "text-yellow-400" },
  "React.js": { Icon: FaReact, color: "text-sky-400" },
  "Node.js": { Icon: FaNodeJs, color: "text-green-500" },
  "Express.js": { Icon: SiExpress, color: "text-gray-300" },
  MongoDB: { Icon: SiMongodb, color: "text-emerald-400" },
//   Git: { Icon: FaGitAlt, color: "text-red-500" },
  GitHub: { Icon: FaGithub, color: "text-white" },
  Postman: { Icon: SiPostman, color: "text-orange-400" },
  Java: { Icon: FaJava, color: "text-red-400" },
  Python: { Icon: FaPython, color: "text-yellow-300" },
};

function Skills() {
  return (
    <section id="skills" className="min-h-screen pt-24 pb-16 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-purple-400"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Skills
        </motion.h2>

        {/* Floating illustration */}
        <motion.div
          className="mt-10 flex justify-center text-purple-400 text-8xl"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <FaLaptopCode />
        </motion.div>

        {/* Skill cards */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const { Icon, color } = iconMap[skill] || {
              Icon: FiCode,
              color: "text-gray-400",
            };

            return (
              <motion.div
                key={skill}
                className="bg-slate-800 rounded-2xl py-8 flex flex-col items-center hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
              >
                <Icon className={`text-5xl ${color}`} />
                <p className="mt-3 font-semibold">{skill}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;