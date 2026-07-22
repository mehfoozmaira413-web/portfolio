import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

function ProjectList({ setSelectedProject }) {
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

  async function deleteProject(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", id);

    if (error) {
      console.log(error);
      alert("Delete Failed!");
    } else {
      alert("Project Deleted Successfully!");
      getProjects();
    }
  }

  return (
    <div className="max-w-6xl mx-auto mt-14">

      <h2 className="text-4xl font-bold text-center text-pink-400 mb-10">
        All Projects
      </h2>

      {projects.length === 0 ? (
        <p className="text-center text-gray-300">
          No Projects Found
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-3xl p-6 shadow-xl"
            >

              <h3 className="text-2xl font-bold text-pink-300">
                {project.title}
              </h3>

              <p className="text-gray-300 mt-3">
                {project.description}
              </p>

              <p className="text-purple-300 mt-3">
                <strong>Tech Stack:</strong> {project.tech_stack}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">

                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-full"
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

                <button
                  onClick={() => setSelectedProject(project)}
                  className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-full font-semibold"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProject(project.id)}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-full font-semibold"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default ProjectList;