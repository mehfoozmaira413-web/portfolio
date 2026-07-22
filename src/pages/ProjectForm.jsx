import { useState } from "react";
import { supabase } from "../services/supabase";

function ProjectForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");
  const [image, setImage] = useState("");

  async function addProject() {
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
      alert("Error adding project");
    } else {
      alert("Project Added Successfully!");

      setTitle("");
      setDescription("");
      setTechStack("");
      setGithub("");
      setDemo("");
      setImage("");
    }
  }

  return (
    <div className="mt-12 max-w-xl space-y-4">
      <h2 className="text-2xl font-bold text-cyan-400">
        Add New Project
      </h2>

      <input
        type="text"
        placeholder="Project Title"
        className="w-full p-3 rounded bg-slate-800"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Project Description"
        className="w-full p-3 rounded bg-slate-800"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="text"
        placeholder="Tech Stack"
        className="w-full p-3 rounded bg-slate-800"
        value={techStack}
        onChange={(e) => setTechStack(e.target.value)}
      />

      <input
        type="text"
        placeholder="GitHub Link"
        className="w-full p-3 rounded bg-slate-800"
        value={github}
        onChange={(e) => setGithub(e.target.value)}
      />

      <input
        type="text"
        placeholder="Live Demo Link"
        className="w-full p-3 rounded bg-slate-800"
        value={demo}
        onChange={(e) => setDemo(e.target.value)}
      />

      <input
        type="text"
        placeholder="Image Name (example: project4.png)"
        className="w-full p-3 rounded bg-slate-800"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button
        onClick={addProject}
        className="bg-cyan-500 px-6 py-3 rounded-lg font-semibold"
      >
        Add Project
      </button>
    </div>
  );
}

export default ProjectForm;