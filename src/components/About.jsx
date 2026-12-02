import React from "react";
import { motion } from "framer-motion";
import girlImg from "../assets/images/girl-developer.png";

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-gray-900 via-purple-950 to-gray-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-2xl opacity-40"></div>
            <img 
              src={girlImg} 
              alt="Maira Mehfooz" 
              className="relative w-80 h-80 rounded-full object-cover border-4 border-pink-500 shadow-[0_0_40px_rgba(236,72,153,0.5)] hover:scale-105 transition-transform duration-300"
            />
          </div>
        </motion.div>

        {/* Right - Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-5xl font-greatvibes bg-gradient-to-r from-pink-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent mb-6">
            About Me
          </h2>
          
          <p className="text-gray-100 text-lg leading-relaxed font-inter mb-4">
            Hello! I am <span className="font-semibold text-pink-400">Maira Mehfooz</span>, a <span className="font-semibold text-purple-300">Full Stack Web Developer & React Designer</span>.
          </p>

          <p className="text-gray-200 text-base leading-relaxed font-inter mb-4">
            I am a <span className="font-semibold text-purple-400">5th-semester BS Computer Science</span> student at 
            <span className="font-semibold text-purple-400"> Haripur University</span>, where I spend my time building practical web applications and strengthening my core CS fundamentals.
          </p>

          <p className="text-gray-200 text-base leading-relaxed font-inter mb-4">
            I enjoy taking an idea from rough UI layout to a working product—crafting clean, responsive interfaces with <span className="font-semibold text-pink-300">React</span> and <span className="font-semibold text-pink-300">Tailwind CSS</span>, and wiring up backends and databases with <span className="font-semibold text-purple-300">Python</span>, <span className="font-semibold text-purple-300">Flask</span>, <span className="font-semibold text-purple-300">Node.js</span>, <span className="font-semibold text-purple-300">MongoDB</span>, and <span className="font-semibold text-purple-300">Supabase</span>.
          </p>

          <p className="text-gray-200 text-base leading-relaxed font-inter mb-6">
            I also build <span className="font-semibold text-pink-400">AI-powered web apps</span> by integrating modern AI models into real-world tools—whether it is an analytics dashboard, an intelligent web platform, or a custom API, I focus on making things fast, clear, and genuinely useful.
          </p>

          {/* Skills tags */}
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="px-4 py-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 text-purple-300 rounded-full text-sm font-inter hover:scale-105 transition">React</span>
            <span className="px-4 py-2 bg-pink-500/20 backdrop-blur-sm border border-pink-400/30 text-pink-300 rounded-full text-sm font-inter hover:scale-105 transition">Tailwind CSS</span>
            <span className="px-4 py-2 bg-fuchsia-500/20 backdrop-blur-sm border border-fuchsia-400/30 text-fuchsia-300 rounded-full text-sm font-inter hover:scale-105 transition">JavaScript</span>
            <span className="px-4 py-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 text-purple-300 rounded-full text-sm font-inter hover:scale-105 transition">Python</span>
            <span className="px-4 py-2 bg-pink-500/20 backdrop-blur-sm border border-pink-400/30 text-pink-300 rounded-full text-sm font-inter hover:scale-105 transition">Flask</span>
            <span className="px-4 py-2 bg-fuchsia-500/20 backdrop-blur-sm border border-fuchsia-400/30 text-fuchsia-300 rounded-full text-sm font-inter hover:scale-105 transition">Node.js</span>
            <span className="px-4 py-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 text-purple-300 rounded-full text-sm font-inter hover:scale-105 transition">MongoDB</span>
            <span className="px-4 py-2 bg-pink-500/20 backdrop-blur-sm border border-pink-400/30 text-pink-300 rounded-full text-sm font-inter hover:scale-105 transition">Supabase</span>
            <span className="px-4 py-2 bg-fuchsia-500/20 backdrop-blur-sm border border-fuchsia-400/30 text-fuchsia-300 rounded-full text-sm font-inter hover:scale-105 transition">AI Integration</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-purple-500/10 rounded-lg border border-purple-400/20 hover:border-purple-400/40 transition">
              <h3 className="text-3xl font-bold text-pink-400">10+</h3>
              <p className="text-gray-400 text-sm">Projects</p>
            </div>
            <div className="text-center p-4 bg-pink-500/10 rounded-lg border border-pink-400/20 hover:border-pink-400/40 transition">
              <h3 className="text-3xl font-bold text-pink-400">1+</h3>
              <p className="text-gray-400 text-sm">Years Learning</p>
            </div>
            <div className="text-center p-4 bg-fuchsia-500/10 rounded-lg border border-fuchsia-400/20 hover:border-fuchsia-400/40 transition">
              <h3 className="text-3xl font-bold text-pink-400">100%</h3>
              <p className="text-gray-400 text-sm">Dedicated</p>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default About;
