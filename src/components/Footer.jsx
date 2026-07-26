import React from "react";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="bg-gradient-to-t from-purple-950 to-slate-950 border-t border-pink-400/20 py-10 px-6">
      <div className="max-w-7xl mx-auto flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo */}
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl font-bold font-greatvibes bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
        >
          Maira<span className="text-white">.</span>
        </motion.h2>

        {/* Copyright */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-center font-inter"
        >
          © 2026 Maira Mehfooz. All Rights Reserved. 
          <span className="block md:inline"> Built with ❤️ React + Tailwind</span>
        </motion.p>

        {/* Social Links */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex gap-6"
        >
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="text-pink-300 hover:text-pink-500 hover:scale-110 transition duration-300 font-inter font-semibold"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-pink-300 hover:text-pink-500 hover:scale-110 transition duration-300 font-inter font-semibold"
          >
            LinkedIn
          </a>

          <a
            href="mailto:your@email.com"
            className="text-pink-300 hover:text-pink-500 hover:scale-110 transition duration-300 font-inter font-semibold"
          >
            Email
          </a>

        </motion.div>

      </div>
    </footer>
  );
}

export default Footer;