import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

function ProjectForm({ selectedProject, setSelectedProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (selectedProject) {
      setTitle(selectedProject.title || "");
      setDescription(selectedProject.description || "");
      setTechStack(selectedProject.tech_stack || "");
      setGithub(selectedProject.github_link || "");
      setDemo(selectedProject.demo_link || "");
      setImage(selectedProject.image || "");
    }
  }, [selectedProject]);

  function clearForm() {
    setTitle("");
    setDescription("");
    setTechStack("");
    setGithub("");
    setDemo("");
    setImage("");
    setSelectedProject(null);
  }

  async function saveProject() {
    if (
      !title ||
      !description ||
      !techStack ||
      !github ||
      !demo ||
      !image
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (selectedProject) {
      const { error } = await supabase
        .from("projects")
        .update({
          title,
          description,
          tech_stack: techStack,
          github_link: github,
          demo_link: demo,
          image,
        })
        .eq("id", selectedProject.id);

      if (error) {
        console.log(error);
        alert("Update Failed!");
      } else {
        alert("Project Updated Successfully!");
        clearForm();
        window.location.reload();
      }
    } else {
      const { error } = await supabase.from("projects").insert([
        {
          title,
          description,
          tech_stack: techStack,
          github_link: github,
          demo_link: demo,
          image,
        },
      ]);

      if (error) {
        console.log(error);
        alert("Error Adding Project!");
      } else {
        alert("Project Added Successfully!");
        clearForm();
        window.location.reload();
      }
    }
  }

  return (
    <div className="max-w-2xl mx-auto mt-12 bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-3xl p-8 shadow-2xl">

      <h2 className="text-3xl font-bold text-pink-400 mb-8">
        {selectedProject ? "Update Project" : "Add New Project"}
      </h2>

      <div className="space-y-5">

        <input
          type="text"
          placeholder="Project Title"
          className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 text-white"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          rows="4"
          placeholder="Project Description"
          className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 text-white"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Tech Stack"
          className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 text-white"
          value={techStack}
          onChange={(e) => setTechStack(e.target.value)}
        />

        <input
          type="text"
          placeholder="GitHub Link"
          className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 text-white"
          value={github}
          onChange={(e) => setGithub(e.target.value)}
        />

        <input
          type="text"
          placeholder="Live Demo Link"
          className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 text-white"
          value={demo}
          onChange={(e) => setDemo(e.target.value)}
        />

        <input
          type="text"
          placeholder="Image Name"
          className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 text-white"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <div className="flex gap-4">

          <button
            onClick={saveProject}
            className="flex-1 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 font-semibold"
          >
            {selectedProject ? "Update Project" : "Add Project"}
          </button>

          {selectedProject && (
            <button
              onClick={clearForm}
              className="px-6 rounded-xl bg-gray-700 hover:bg-gray-800"
            >
              Cancel
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default ProjectForm;