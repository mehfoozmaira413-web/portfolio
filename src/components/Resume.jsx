import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
// import hata di kyunke file ab public me hai

const Resume = () => {
  return (
    <section className="min-h-screen py-32 px-6 bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950">
      <div className="max-w-4xl mx-auto text-center">

        <Link to="/" className="text-pink-400 hover:text-pink-300 hover:underline mb-8 inline-block transition">
          ← Back to Home
        </Link>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-6 font-greatvibes bg-gradient-to-r from-pink-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent"
        >
          My Resume
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 border-white/10 shadow-[0_0_30px_rgba(236,72,153,0.2)]"
        >
          <div className="text-7xl mb-6">📄</div>
          <h3 className="text-2xl font-bold mb-2">Maira_Mehfooz_Resume.pdf</h3>
          <p className="text-gray-400 mb-8">Download or View Online</p>

          <div className="flex gap-4 justify-center flex-wrap">
            <motion.a
              href="/Maira_Mehfooz_Resume.pdf" // <-- yahan change
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-purple-500 to-fuchsia-500 px-8 py-4 rounded-full font-semibold text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]"
            >
              👀 View Resume
            </motion.a>

            <motion.a
              href="/Maira_Mehfooz_Resume.pdf" // <-- yahan bhi change
              download="Maira_Mehfooz_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full font-semibold text-white shadow-[0_0_20px_rgba(236,72,153,0.5)]"
            >
              📥 Download PDF
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Resume;