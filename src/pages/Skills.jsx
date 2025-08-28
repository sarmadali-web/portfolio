import React from "react";
import { motion } from "framer-motion";

const frontend = [
  { name: "HTML5", level: 95 },
  { name: "CSS3", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "TypeScript", level: 75 },
  { name: "React", level: 80 },
  { name: "Bootstrap", level: 95 },
  { name: "TailwindCSS", level: 90 },
];

const backend = [
  { name: "Node.js", level: 75 },
  { name: "Express.js", level: 65 },
  { name: "MongoDB", level: 55 },
  { name: "Firebase", level: 85 },
];

const tools = [
  { name: "Git & GitHub", level: 85 },
  { name: "Vercel / Deployment", level: 95 },
];

const otherSkills = [
  { name: "Problem Solving", level: 85 },
  { name: "Communication", level: 80 },
  { name: "Teamwork", level: 85 },
  { name: "Adaptability", level: 75 },
  { name: "Time Management", level: 80 },
  { name: "Critical Thinking", level: 70 },
];

function Skills() {
  const renderSkill = (skill, color, i) => (
    <div key={i} className="mb-6">
      <div className="flex justify-between items-center mb-1">
        <p className="font-medium">{skill.name}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">{skill.level}%</p>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className={`h-3 rounded-full ${color}`}
        />
      </div>
    </div>
  );

  return (
    <section
      id="skills"
      className="py-24 bg-gray-50 dark:bg-gray-900 text-center transition-colors duration-300"
    >
      <h2 className="text-4xl font-bold mb-12 text-gray-900 dark:text-white">
        Skills
      </h2>

      {/* Responsive Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 text-left">
        {/* Frontend */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 transition-colors duration-300">
          <h3 className="text-xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
            Frontend
          </h3>
          {frontend.map((s, i) => renderSkill(s, "bg-blue-500", i))}
        </div>

        {/* Backend */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 transition-colors duration-300">
          <h3 className="text-xl font-semibold mb-6 text-green-600 dark:text-green-400">
            Backend
          </h3>
          {backend.map((s, i) => renderSkill(s, "bg-green-500", i))}
        </div>

        {/* Tools */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 transition-colors duration-300">
          <h3 className="text-xl font-semibold mb-6 text-orange-600 dark:text-orange-400">
            Tools & Deployment
          </h3>
          {tools.map((s, i) => renderSkill(s, "bg-orange-500", i))}
        </div>

        {/* Other Skills */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 transition-colors duration-300">
          <h3 className="text-xl font-semibold mb-6 text-purple-600 dark:text-purple-400">
            Other Skills
          </h3>
          {otherSkills.map((s, i) => renderSkill(s, "bg-purple-500", i))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
