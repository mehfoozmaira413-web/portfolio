import { useState, useEffect } from "react";
import { supabase } from "../services/supabase";
import { useUser, RedirectToSignIn } from "@clerk/clerk-react";

function Dashboard() {
  const { user, isLoaded } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin"; // <-- ye wala use karo

  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    id: null, title: "", description: "", tech_stack: "", image: "", github_link: "", demo_link: ""
  });
  const [isEditing, setIsEditing] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { if(isLoaded && isAdmin) getProjects(); }, [isLoaded, isAdmin]);

  async function getProjects() {
    const { data, error } = await supabase.from("projects").select("*").order("id", { ascending: false });
    if(!error) setProjects(data);
  }

  async function uploadImage(e) {
    const file = e.target.files[0];
    if(!file) return;
    setUploading(true);

    const fileName = `${Date.now()}-${file.name}`;
    const { error } = await supabase.storage
     .from('project-images')
     .upload(fileName, file);

    if(error){
      alert("Upload Error: " + error.message);
    } else {
      const { data: { publicUrl } } = supabase.storage.from('project-images').getPublicUrl(fileName);
      setFormData({...formData, image: publicUrl});
    }
    setUploading(false);
  }

  async function addProject(e) {
    e.preventDefault();
    if(isEditing){
      await supabase.from("projects").update(formData).eq("id", formData.id);
      alert("Project Updated!");
      setIsEditing(false);
    } else {
      await supabase.from("projects").insert([formData]);
      alert("Project Added!");
    }
    getProjects();
    setFormData({id: null, title: "", description: "", tech_stack: "", image: "", github_link: "", demo_link: ""})
  }

  function handleEdit(project) {
    setFormData(project);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function deleteProject(id) {
    if(confirm("Delete karna hai?")){
      await supabase.from("projects").delete().eq("id", id);
      getProjects();
    }
  }

  if (!isLoaded) return <p className="text-center pt-40">Loading...</p>
  if (!isAdmin) return <RedirectToSignIn />

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-950 to-slate-950 pt-28 px-6 text-white">
      <h1 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
        Admin Dashboard
      </h1>

      <div className="max-w-2xl mx-auto mb-8">
        <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-2xl p-6 text-center">
          <p className="text-gray-300">Total Projects</p>
          <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            {projects.length}
          </h2>
        </div>
      </div>

      <div className="max-w-2xl mx-auto bg-white/5 p-8 rounded-2xl mb-12 border border-pink-500/20">
        <h2 className="text-2xl font-bold mb-4">{isEditing? "Edit Project" : "+ Add New Project"}</h2>
        <form onSubmit={addProject} className="flex flex-col gap-4">
          <input placeholder="Title" value={formData.title} onChange={e=>setFormData({...formData, title: e.target.value})} className="p-3 rounded bg-white/10 outline-none" required/>
          <textarea placeholder="Description" value={formData.description} onChange={e=>setFormData({...formData, description: e.target.value})} className="p-3 rounded bg-white/10 outline-none" required/>
          <input placeholder="Tech Stack: React, Tailwind" value={formData.tech_stack} onChange={e=>setFormData({...formData, tech_stack: e.target.value})} className="p-3 rounded bg-white/10 outline-none"/>

          <div>
            <label className="block mb-2 text-sm text-gray-300">Project Image</label>
            <input type="file" accept="image/*" onChange={uploadImage} className="w-full p-3 rounded bg-white/10 outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-pink-500 file:text-white file:cursor-pointer"/>
            {uploading && <p className="text-pink-400 text-sm mt-2">Uploading...</p>}
            {formData.image && <img src={formData.image} className="w-32 h-20 object-cover rounded mt-2"/>}
          </div>

          <input placeholder="GitHub Link" value={formData.github_link} onChange={e=>setFormData({...formData, github_link: e.target.value})} className="p-3 rounded bg-white/10 outline-none"/>
          <input placeholder="Demo Link" value={formData.demo_link} onChange={e=>setFormData({...formData, demo_link: e.target.value})} className="p-3 rounded bg-white/10 outline-none"/>

          <div className="flex gap-3">
            <button type="submit" className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-full font-semibold">
              {isEditing? "Update Project" : "Add Project"}
            </button>
            {isEditing && (
              <button type="button" onClick={()=>{setIsEditing(false); setFormData({id: null, title: "", description: "", tech_stack: "", image: "", github_link: "", demo_link: ""})}} className="px-6 bg-gray-600 rounded-full">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">All Projects</h2>
        {projects.map(p => (
          <div key={p.id} className="bg-white/5 p-4 rounded-xl mb-3 flex justify-between items-center">
            <div className="flex items-center gap-3">
              {p.image && <img src={p.image} className="w-16 h-10 object-cover rounded"/>}
              <p>{p.title}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>handleEdit(p)} className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">Edit</button>
              <button onClick={()=>deleteProject(p.id)} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Dashboard;