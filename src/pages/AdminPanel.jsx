import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";
import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const AdminPanel = () => {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    id: null,
    title: '',
    description: '',
    image: '',
    demo_link: '',
    github_link: '',
    tech_stack: ''
  });

  // Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    const { data, error } = await supabase
     .from('projects')
     .select('*')
     .order('created_at', { ascending: false });

    if (error) console.log(error);
    else setProjects(data || []);
  }

  // ADD + UPDATE
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const projectData = {
      title: form.title,
      description: form.description,
      image: form.image,
      demo_link: form.demo_link,
      github_link: form.github_link,
      tech_stack: form.tech_stack
    };

    if(isEditing) {
      // UPDATE
      const { error } = await supabase.from('projects').update(projectData).eq('id', form.id);
      if (error) alert(error.message);
      else alert("Project Updated!");
    } else {
      // ADD
      const { error } = await supabase.from('projects').insert([projectData]);
      if (error) alert(error.message);
      else alert("Project Added!");
    }

    // Form reset
    setForm({id:null, title:'', description:'', image:'', demo_link:'', github_link:'', tech_stack:''});
    setShowForm(false);
    setIsEditing(false);
    fetchProjects();
    setLoading(false);
  }

  // EDIT
  function handleEdit(project) {
    setForm(project);
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id) {
    if (!confirm("Delete this project?")) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) alert(error.message);
    else fetchProjects();
  }

  function cancelForm() {
    setShowForm(false);
    setIsEditing(false);
    setForm({id:null, title:'', description:'', image:'', demo_link:'', github_link:'', tech_stack:''});
  }

  return (
    <div className="bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 p-6 md:p-10 text-white min-h-[calc(100vh-80px)]">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Admin Dashboard
        </h1>
        <button onClick={handleLogout} className="bg-red-500/80 hover:bg-red-500 px-4 py-2 rounded-lg text-sm font-medium transition">
          Log Out
        </button>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 mb-8">
        <h2 className="text-2xl font-semibold mb-2">Welcome, Admin! 👋</h2>
        <p className="text-gray-300">Manage your portfolio projects here</p>
      </motion.div>

      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">Manage Projects - {projects.length}</h3>
          <button onClick={() => {setShowForm(!showForm); setIsEditing(false);}} className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 px-5 py-2 rounded-lg font-medium transition">
            {showForm? 'Cancel' : '+ Add New Project'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="space-y-4 mb-8 p-6 bg-white/5 rounded-xl border border-white/10">
            <h4 className="text-lg font-semibold">{isEditing? 'Edit Project' : 'Add New Project'}</h4>
            <input type="text" placeholder="Project Title *" value={form.title} onChange={e => setForm({...form, title:e.target.value})} required className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 outline-none"/>
            <textarea placeholder="Description *" value={form.description} onChange={e => setForm({...form, description:e.target.value})} required className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 h-24 focus:border-purple-500 outline-none"/>
            <input type="text" placeholder="Tech Stack: React, Tailwind" value={form.tech_stack} onChange={e => setForm({...form, tech_stack:e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 outline-none"/>
            <input type="text" placeholder="Image URL" value={form.image} onChange={e => setForm({...form, image:e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 outline-none"/>
            <input type="text" placeholder="Demo Link - optional" value={form.demo_link} onChange={e => setForm({...form, demo_link:e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 outline-none"/>
            <input type="text" placeholder="Github Link - optional" value={form.github_link} onChange={e => setForm({...form, github_link:e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 outline-none"/>
            <div className="flex gap-3">
              <button disabled={loading} className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 py-3 rounded-lg font-semibold">
                {loading? 'Saving...' : isEditing? 'Update Project' : 'Save Project'}
              </button>
              {isEditing && <button type="button" onClick={cancelForm} className="px-6 bg-gray-600 rounded-lg">Cancel</button>}
            </div>
          </form>
        )}

        <div className="space-y-4">
          {projects.length === 0? (
            <p className="text-gray-400">No projects yet. Add your first project!</p>
          ) : (
            projects.map(p => (
              <div key={p.id} className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white/5 p-4 rounded-lg border border-white/10 gap-4">
                <div className="flex gap-4">
                  {p.image && <img src={p.image} alt={p.title} className="w-16 h-16 rounded-lg object-cover"/>}
                  <div>
                    <h4 className="font-bold text-lg">{p.title}</h4>
                    <p className="text-sm text-gray-400">{p.description?.slice(0,80)}...</p>
                    <div className="flex gap-3 mt-2 text-xs">
                      {p.demo_link && <a href={p.demo_link} target="_blank" rel="noreferrer" className="text-purple-400 hover:underline">Demo</a>}
                      {p.github_link && <a href={p.github_link} target="_blank" rel="noreferrer" className="text-purple-400 hover:underline">Github</a>}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(p)} className="bg-blue-500/80 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-medium">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="bg-red-500/80 hover:bg-red-500 px-4 py-2 rounded-lg text-sm font-medium">
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  )
}

export default AdminPanel;