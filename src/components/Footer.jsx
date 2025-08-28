import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="py-6 border-t border-gray-300 dark:border-gray-700 
                       bg-gray-100 dark:bg-gray-900 
                       text-center text-gray-600 dark:text-gray-400 text-sm sm:text-base">
      
      <p className="mb-4">
        © {new Date().getFullYear()} <span className="font-semibold">Sarmad Ali</span> — All Rights Reserved.
      </p>

      {/* Social Icons */}
      <div className="flex justify-center gap-6">
        {[
          { href: "https://github.com/sarmadali-web", icon: <Github className="w-6 h-6" /> },
          { href: "https://www.linkedin.com/in/sarmad-ali-11383333b/", icon: <Linkedin className="w-6 h-6" /> },
          { href: "mailto:nop96826@gmail.com", icon: <Mail className="w-6 h-6" /> },
        ].map((item, index) => (
          <motion.a
            key={index}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, y: -3 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="hover:text-blue-500 transition-colors"
          >
            {item.icon}
          </motion.a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
