import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import ProjectForm from "./ProjectForm";
import ProjectList from "./ProjectList";

function Admin() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [bio, setBio] = useState("");

  // New State
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    getProfile();
  }, []);

  async function getProfile() {
    const { data, error } = await supabase
      .from("profile")
      .select("*")
      .single();

    if (error) {
      console.log(error);
    } else {
      setName(data.name);
      setTitle(data.title);
      setBio(data.bio);
    }
  }

  async function updateProfile() {
    const { error } = await supabase
      .from("profile")
      .update({
        name,
        title,
        bio,
      })
      .eq("id", 1);

    if (error) {
      console.log(error);
      alert("Update Failed!");
    } else {
      alert("Profile Updated Successfully!");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-pink-950 text-white py-12 px-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-center text-pink-400 mb-12">
          Admin Dashboard
        </h1>

        {/* Profile */}

        <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-3xl p-8 shadow-2xl">

          <h2 className="text-2xl font-bold mb-8">
            Update Profile
          </h2>

          <div className="space-y-6">

            <input
              type="text"
              placeholder="Enter Name"
              className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Enter Title"
              className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              rows="5"
              placeholder="Enter Bio"
              className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />

            <button
              onClick={updateProfile}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500"
            >
              Update Profile
            </button>

          </div>

        </div>

        {/* Project Form */}

        <div className="mt-14">
          <ProjectForm
            selectedProject={selectedProject}
            setSelectedProject={setSelectedProject}
          />
        </div>

        {/* Project List */}

        <div className="mt-14">
          <ProjectList
            setSelectedProject={setSelectedProject}
          />
        </div>

      </div>

    </div>
  );
}

export default Admin;