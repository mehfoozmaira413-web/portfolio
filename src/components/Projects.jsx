import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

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
  const [projects, setProjects] = useState([]);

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
  }

  return (
    <section className="bg-gradient-to-b from-purple-950 to-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-14">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-3xl overflow-hidden shadow-xl hover:scale-105 hover:shadow-pink-500/30 transition duration-300"
            >

              <img
                src={projectImages[project.image]}
                alt={project.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-pink-300">
                  {project.title}
                </h3>

                <p className="text-gray-300 mt-3 leading-7">
                  {project.description}
                </p>

                <p className="text-purple-300 mt-4 font-semibold">
                  {project.tech_stack}
                </p>

                <div className="flex gap-3 mt-6">

                  <a
                    href={project.github_link}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-full font-semibold hover:scale-105 transition"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo_link}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-pink-400 px-4 py-2 rounded-full hover:bg-pink-500 transition"
                  >
                    Live Demo
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;