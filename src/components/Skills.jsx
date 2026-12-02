import React from "react";
import { motion } from "framer-motion";

function Skills() {
  const skills = [
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "JavaScript", icon: "⚡" },
    { name: "React", icon: "⚛️" },
    { name: "Tailwind CSS", icon: "💨" },
    { name: "Python", icon: "🐍" },
    { name: "Flask", icon: "🌶️" },
    { name: "Node.js", icon: "🟢" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Supabase", icon: "🗄️" },
    { name: "AI Integration", icon: "🤖" },
    { name: "Git & GitHub", icon: "🐙" },
  ];

  return (
    <section id="skills" className="bg-gradient-to-b from-slate-950 to-purple-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold text-center text-white mb-14 font-greatvibes bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
        >
          My Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ scale: 1.08, y: -5 }}
              className="bg-white/5 backdrop-blur-xl border border-pink-400/20 rounded-2xl p-8 text-center 
              shadow-[0_0_20px_rgba(236,72,153,0.1)] hover:shadow-[0_0_30px_rgba(236,72,153,0.4)] 
              hover:border-pink-400 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold text-pink-300 font-inter">
                {skill.name}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;
