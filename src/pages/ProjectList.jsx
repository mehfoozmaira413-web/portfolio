import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

function ProjectList() {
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
    <div className="mt-12">
      <h2 className="text-3xl font-bold text-cyan-400 mb-6">
        All Projects
      </h2>

      {projects.length === 0 ? (
        <p className="text-gray-400">No projects found.</p>
      ) : (
        projects.map((project) => (
          <div
            key={project.id}
            className="bg-slate-800 p-6 rounded-xl mb-5 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-white">
              {project.title}
            </h3>

            <p className="text-slate-300 mt-2">
              {project.description}
            </p>

            <p className="text-cyan-400 mt-2">
              <strong>Tech Stack:</strong> {project.tech_stack}
            </p>

            <div className="flex gap-4 mt-4">
              <a
                href={project.github_link}
                target="_blank"
                rel="noreferrer"
                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg"
              >
                GitHub
              </a>

              <a
                href={project.demo_link}
                target="_blank"
                rel="noreferrer"
                className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg"
              >
                Live Demo
              </a>

              <button
                onClick={() => deleteProject(project.id)}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ProjectList;