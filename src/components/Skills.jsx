function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Supabase",
    "Git",
    "GitHub",
  ];

  return (
    <section className="bg-gradient-to-b from-slate-950 to-purple-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-14">
          My Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-2xl p-8 text-center shadow-lg hover:scale-105 hover:border-pink-400 transition duration-300"
            >
              <h3 className="text-xl font-semibold text-pink-300">
                {skill}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;