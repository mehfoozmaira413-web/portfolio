import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import ProjectForm from "./ProjectForm";
import ProjectList from "./ProjectList";

function Admin() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [bio, setBio] = useState("");

  // Load existing profile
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

  // Update profile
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
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold text-cyan-400 mb-10">
        Admin Dashboard
      </h1>

      <div className="max-w-xl space-y-6">

        <input
          type="text"
          placeholder="Enter Name"
          className="w-full p-3 rounded-lg bg-slate-800"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Title"
          className="w-full p-3 rounded-lg bg-slate-800"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          rows="5"
          placeholder="Enter Bio"
          className="w-full p-3 rounded-lg bg-slate-800"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <button
          onClick={updateProfile}
          className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition"
        >
          Update Profile
        </button>

      </div>
      <ProjectForm />
      <ProjectList />

    </div>
  );
}

export default Admin;