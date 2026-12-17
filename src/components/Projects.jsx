import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data/projects";

// Buttons: "All" plus every category found in the data
const categories = ["All", ...new Set(projects.map((p) => p.category))];

// Tag colors by technology name
const tagColors = {
  React: "bg-blue-500",
  "Node.js": "bg-green-600",
  MongoDB: "bg-emerald-500",
  Express: "bg-gray-600",
  Tailwind: "bg-teal-500",
  "Framer Motion": "bg-pink-500",
};

function Projects() {
  const [active, setActive] = useState("All");

  // Keep only the projects that match the selected button
  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <section id="projects" className="min-h-screen pt-24 pb-16 bg-black">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-purple-400"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>

        {/* Filter buttons */}
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                active === category
                  ? "bg-purple-600 text-white"
                  : "bg-slate-800 text-gray-300 hover:bg-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 text-left">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-800 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
              >
                {/* Image (gradient shows if the image is missing) */}
                <div className="h-48 bg-linear-to-br from-purple-700 to-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-semibold text-yellow-400">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-gray-300 flex-1">{project.description}</p>

                  {/* Tech tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          tagColors[t] || "bg-slate-600"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex justify-between">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300"
                      >
                        <FiGithub /> GitHub
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-green-400 hover:text-green-300"
                      >
                        Live Demo <FiExternalLink />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Projects;