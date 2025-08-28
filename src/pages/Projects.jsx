import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Weather App",
    description: "A weather app built with React and an API.",
    tech: ["React", "API", "Tailwind"],
    demo: "https://weather-kotri.vercel.app",
    github: "https://github.com/sarmadali-web/Weather-kotri",
    image: "/projects/weather-app.png",
  },
  {
    title: "Recipe Finder",
    description: "Find recipes with category-based filtering.",
    tech: ["React", "API"],
    demo: "https://recipefinder-silk.vercel.app/",
    github: "https://github.com/sarmadali-web/recipefinder.git",
    image: "/projects/recipefinder.png",
  },
  {
    title: "Expense Tracker",
    description: "Expense tracker with responsive UI.",
    tech: ["React", "Firebase", "Tailwind"],
    demo: "https://expensetracker-green-eight.vercel.app/",
    github: "https://github.com/sarmadali-web/Expensetracker.git",
    image: "/projects/expensetracker.png",
  },
  {
    title: "Chat App",
    description: "Real-time chat app with authentication & responsive UI.",
    tech: ["React", "Firebase", "Tailwind"],
    demo: "https://lets-talk-hazel.vercel.app/",
    github: "https://github.com/sarmadali-web/Lets-Talk.git",
    image: "/projects/chat-app.png",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio with smooth animations and responsive design.",
    tech: ["React", "Tailwind", "Framer Motion"],
    demo: "https://portfolio-umber-ten-34.vercel.app/",
    github: "https://github.com/sarmadali-web/portfolio.git",
    image: "/projects/portfolio.png",
  },
  {
    title: "E-Commerce Store",
    description: "Simple e-commerce UI with product listings and cart system.",
    tech: ["React", "Firebase", "Tailwind"],
    demo: "https://man-go-rust.vercel.app/",
    github: "https://github.com/sarmadali-web/man-go.git",
    image: "/projects/E-commerce.png",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-gray-50 dark:bg-gray-900 text-center"
    >
      {/* Section Title */}
      <motion.h2
        className="text-4xl font-bold mb-12 text-gray-800 dark:text-white"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {projects.map((proj, i) => (
          <motion.div
            key={i}
            className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            {/* Background Image */}
            <img
              src={proj.image}
              alt={proj.title}
              className="w-full h-60 object-cover transform group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-white">
              <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
              <p className="text-sm mb-3">{proj.description}</p>

              {/* Tech badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {proj.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs rounded-full bg-blue-500/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <a
                  href={proj.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 text-sm"
                >
                  Live Demo
                </a>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 bg-gray-700 rounded-lg hover:bg-gray-800 text-sm"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
