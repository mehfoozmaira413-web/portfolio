import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../services/supabase";
import { useUser } from "@clerk/clerk-react"; // <-- yahan theek hai

import studentManagementImg from "../assets/images/student-management.png";
import weatherAppImg from "../assets/images/weather-app.png";
import portfolioWebsiteImg from "../assets/images/portfolio-website.png";

// Image Mapping
const projectImages = {
  "student-management.png": studentManagementImg,
  "weather-app.png": weatherAppImg,
  "portfolio-website.png": portfolioWebsiteImg,
};

function Projects() {
  const { user } = useUser(); // <-- andar le aaye
  const isAdmin = user?.primaryEmailAddress?.emailAddress === "mehfoozmaira413@gmail.com";

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects();
  }, []);

  async function getProjects() {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.log(error);
    } else {
      setProjects(data);
    }
    setLoading(false);
  }

  return (
    <section id="projects" className="bg-gradient-to-b from-purple-950 to-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold text-center text-white mb-14 font-greatvibes bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
        >
          My Projects
        </motion.h2>

        {loading && <p className="text-center text-gray-400">Loading projects...</p>}

        {/* Admin ke liye Add Button */}
        {isAdmin && (
          <div className="text-center mb-10">
            <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-3 rounded-full font-semibold text-white shadow-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.5)]">
              + Add New Project
            </button>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-xl border-pink-400/20 rounded-3xl overflow-hidden 
              shadow-xl hover:shadow-[0_0_40px_rgba(236,72,153,0.4)] hover:border-pink-400 transition-all duration-300"
            >

              <div className="overflow-hidden">
                <img
                  src={projectImages[project.image]}
                  alt={project.title}
                  className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold text-pink-300 font-inter mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4 font-inter leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech_stack?.split(",").map(tech => (
                    <span key={tech} className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full font-inter">
                      {tech.trim()}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">

                  <a
                    href={project.github_link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-full font-semibold hover:scale-105 transition"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo_link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center border-2 border-pink-400 px-4 py-2 rounded-full hover:bg-pink-500 hover:text-white transition"
                  >
                    Live Demo
                  </a>

                </div>


              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;