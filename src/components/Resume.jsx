import React from "react";
import { motion } from "framer-motion";

const Resume = () => {
  return (
    <section id="resume" className="min-h-screen py-20 px-6 bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 font-greatvibes bg-gradient-to-r from-pink-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent"
        >
          My Resume
        </motion.h2>

        {/* PDF Viewer - Google Docs se */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-[0_0_30px_rgba(236,72,153,0.2)]"
        >
          <iframe
            src={`https://docs.google.com/gview?url=${window.location.origin}/Maira_Mehfooz_Resume.pdf&embedded=true`}
            className="w-full h-[800px] rounded-xl"
            title="Maira Mehfooz Resume"
          ></iframe>
        </motion.div>

        {/* Download Button */}
        <div className="text-center mt-8">
          <motion.a
            href="/Maira_Mehfooz_Resume.pdf"
            download="Maira_Mehfooz_Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full font-semibold text-white shadow-[0_0_20px_rgba(236,72,153,0.5)]"
          >
            📄 Download PDF
          </motion.a>
        </div>

      </div>
    </section>
  );
};

export default Resume;