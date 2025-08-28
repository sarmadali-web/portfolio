import React, { useState } from "react";
import { motion } from "framer-motion";

function Contact() {
  const [status, setStatus] = useState(""); // success | error | loading

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.target);
    const response = await fetch("https://formspree.io/f/xqalrzrk", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      setStatus("success");
      e.target.reset();
    } else {
      setStatus("error");
    }
  };

  return (
    <motion.section
      id="contact"
      className="py-32 bg-gray-50 dark:bg-gray-900 text-center px-4"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Title */}
      <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
        Contact Me
      </h2>
      <p className="mb-10 text-gray-700 dark:text-gray-300 text-lg max-w-2xl mx-auto">
        I’d love to hear from you! Whether you have a project idea or just want
        to say hello, feel free to reach out. 🚀
      </p>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-8 space-y-6"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
          rounded-lg bg-transparent text-gray-900 dark:text-white 
          focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
          rounded-lg bg-transparent text-gray-900 dark:text-white 
          focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          required
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 
          rounded-lg bg-transparent text-gray-900 dark:text-white 
          focus:outline-none focus:ring-2 focus:ring-blue-400"
        ></textarea>

        <button
          type="submit"
          disabled={status === "loading"}
          className="px-6 py-3 bg-blue-500 text-white font-medium 
          rounded-lg shadow-md hover:bg-blue-600 disabled:opacity-50
          transition-colors w-full sm:w-auto"
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>

        {/* Status Messages */}
        {status === "success" && (
          <p className="mt-4 text-green-600 font-medium">
            ✅ Message sent successfully!
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-red-600 font-medium">
            ❌ Oops! Something went wrong. Please try again.
          </p>
        )}
      </form>
    </motion.section>
  );
}

export default Contact;
