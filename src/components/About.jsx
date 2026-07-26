import React from "react";
import { motion } from "framer-motion";
import girlImg from "../assets/images/girl-developer.png"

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
            Hello! I am <span className="font-semibold text-pink-400">Maira Mehfooz</span>, a passionate Frontend React Developer.
          </p>

          <p className="text-gray-200 text-base leading-relaxed font-inter mb-4">
            Currently, I am a student of <span className="font-semibold text-purple-400">BS Computer Science</span> at 
            <span className="font-semibold text-purple-400"> Haripur University</span>. I am in my 
            <span className="font-semibold text-pink-400"> 5th semester</span> and I am learning new technologies every day.
          </p>

          <p className="text-gray-200 text-base leading-relaxed font-inter mb-4">
            I love creating beautiful, responsive, and user-friendly websites using React, Tailwind CSS, and modern tools. 
            My goal is to turn creative ideas into real, modern web experiences that people love to use.
          </p>

          <p className="text-gray-200 text-base leading-relaxed font-inter mb-6">
            I am a quick learner, problem solver, and I enjoy working on real-world projects. 
            I am always open to new opportunities and collaborations.
          </p>

          {/* Skills tags */}
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="px-4 py-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 text-purple-300 rounded-full text-sm font-inter hover:scale-105 transition">React</span>
            <span className="px-4 py-2 bg-pink-500/20 backdrop-blur-sm border border-pink-400/30 text-pink-300 rounded-full text-sm font-inter hover:scale-105 transition">Tailwind CSS</span>
            <span className="px-4 py-2 bg-fuchsia-500/20 backdrop-blur-sm border border-fuchsia-400/30 text-fuchsia-300 rounded-full text-sm font-inter hover:scale-105 transition">JavaScript</span>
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