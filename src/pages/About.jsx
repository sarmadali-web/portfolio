import React from "react";
import { motion } from "framer-motion";
import { SiReact, SiFirebase, SiTailwindcss, SiJavascript } from "react-icons/si";

function About() {
  // Variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      id="about"
      className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
        
        {/* Tech Stack Icons with hover effect */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-2 gap-6 justify-items-center"
          variants={containerVariants}
        >
          {[ 
            { icon: <SiReact className="text-blue-500 text-6xl mb-2" />, label: "React" },
            { icon: <SiFirebase className="text-yellow-500 text-6xl mb-2" />, label: "Firebase" },
            { icon: <SiTailwindcss className="text-cyan-500 text-6xl mb-2" />, label: "Tailwind" },
            { icon: <SiJavascript className="text-yellow-400 text-6xl mb-2" />, label: "JavaScript" },
          ].map((tech, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center p-6 rounded-2xl shadow-lg bg-gray-100 dark:bg-gray-800 cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.1, rotate: 3 }}
              whileTap={{ scale: 0.95 }}
            >
              {tech.icon}
              <p className="text-gray-700 dark:text-gray-300">{tech.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* About Text */}
        <motion.div variants={itemVariants}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
            About Me
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
            Hi 👋 I’m <span className="font-semibold text-blue-500">Sarmad</span>, a passionate 
            <span className="text-blue-500"> Web Developer</span> who loves building 
            modern, responsive, and user-friendly applications.  
            With experience in <b>React, Tailwind, Firebase</b>, and APIs, I aim to 
            create solutions that are not only functional but also engaging. 🚀
          </p>

          <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            What I Do
          </h3>
          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-700 dark:text-gray-300"
            variants={containerVariants}
          >
            {["Frontend Development", "React & Firebase", "API Integration", "Responsive Design"].map((skill, i) => (
              <motion.li
                key={i}
                className="bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg shadow-sm"
                variants={itemVariants}
                whileHover={{ scale: 1.05, x: 5 }}
              >
                ⚡ {skill}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default About;
