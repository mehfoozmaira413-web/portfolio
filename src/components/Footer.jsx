import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-t from-purple-950 to-slate-950 border-t border-pink-400/20 py-10 px-6 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold font-greatvibes bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
        >
          Maira<span className="text-white">.</span>
        </motion.h2>

        {/* Icons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex gap-6"
        >
          <a href="https://github.com/mehfoozmaira413-web" target="_blank" rel="noreferrer" aria-label="GitHub"
            className="text-pink-300 hover:text-pink-500 hover:scale-125 transition duration-300">
            <FaGithub size={28} />
          </a>
          <a href="https://www.linkedin.com/in/maira-mehfooz/" target="_blank" rel="noreferrer" aria-label="LinkedIn"
            className="text-pink-300 hover:text-pink-500 hover:scale-125 transition duration-300">
            <FaLinkedin size={28} />
          </a>
          <a href="mailto:mehfoozmaira413@gmail.com" aria-label="Email"
            className="text-pink-300 hover:text-pink-500 hover:scale-125 transition duration-300">
            <FaEnvelope size={28} />
          </a>
        </motion.div>

        {/* Copyright with nice line */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-center font-inter text-sm"
        >
          © 2026 Maira Mehfooz. Crafted with ❤️ and Code.
        </motion.p>

      </div>
    </footer>
  );
}

export default Footer;