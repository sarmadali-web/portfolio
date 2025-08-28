import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

function Hero() {
  // Typing effect state
  const roles = ["Web Developer", "React Developer", "Frontend Engineer"];
  const [currentText, setCurrentText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText(roles[roleIndex].slice(0, charIndex + 1));
      setCharIndex((prev) => prev + 1);

      if (charIndex === roles[roleIndex].length) {
        setTimeout(() => {
          setCharIndex(0);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setCurrentText("");
        }, 1500);
      }
    }, 120);

    return () => clearInterval(interval);
  }, [charIndex, roleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center 
                 bg-white dark:bg-gray-900 
                 text-gray-900 dark:text-white text-center px-4 sm:px-6 
                 overflow-x-hidden w-full"
    >
      {/* Animated Gradient Name */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold 
                   bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 
                   bg-clip-text text-transparent max-w-full"
      >
        Hi, I’m Sarmad
      </motion.h1>

      {/* Typing Effect */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-3 text-lg sm:text-xl md:text-2xl h-8 max-w-full"
      >
        {currentText}
        <span className="border-r-2 border-blue-400 ml-1 animate-pulse"></span>
      </motion.p>

      {/* CTA Button with Glow */}
      <motion.a
        href="#projects"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 sm:mt-10 px-5 sm:px-6 py-2 sm:py-3 rounded-xl 
                   bg-gradient-to-r from-blue-500 to-purple-600 
                   shadow-lg shadow-purple-500/40 hover:shadow-xl 
                   transition text-white text-sm sm:text-base"
      >
        View My Work
      </motion.a>

      {/* Social Icons */}
      <div className="flex flex-wrap justify-center gap-6 mt-8 sm:mt-10">
        <a
          href="https://github.com/sarmadali-web"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition"
        >
          <Github size={28} />
        </a>
        <a
          href="https://www.linkedin.com/in/sarmad-ali-11383333b/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition"
        >
          <Linkedin size={28} />
        </a>
        <a
          href="mailto:nop96826@gmail.com"
          className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition"
        >
          <Mail size={28} />
        </a>
      </div>
    </section>
  );
}

export default Hero;
