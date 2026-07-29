import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

function Dashboard() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/login');
      return;
    }

    const adminEmail = "mehfoozmaira413@gmail.com";
    if(session.user.email !== adminEmail) {
      alert("You are not an admin");
      navigate('/');
      return;
    }
    
    getProjects();
    setLoading(false);
  }

  async function getProjects() {
    const { data, error } = await supabase.from("projects").select("*").order("id", { ascending: false });
    if(!error) setProjects(data);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate('/');
  }

  if (loading) return <p className="text-center pt-40 text-white">Loading...</p>

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-950 to-slate-950 pt-28 px-6 text-white">
      <h1 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
        Admin Dashboard
      </h1>
      
      {/* Stats Card */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-2xl p-6 text-center">
          <p className="text-gray-300 text-lg">Total Projects</p>
          <h2 className="text-6xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mt-2">
            {projects.length}
          </h2>
        </div>
      </div>

      {/* Projects List */}
      <div className="max-w-4xl mx-auto mb-16">
        <h2 className="text-2xl font-bold mb-4">All Projects</h2>
        <div className="space-y-3">
          {projects.length === 0 ? (
            <p className="text-gray-400">No projects yet</p>
          ) : (
            projects.map(p => (
              <div key={p.id} className="bg-white/5 p-4 rounded-xl flex items-center gap-4 border-white/10 hover:border-pink-500/30 transition">
                {p.image && <img src={p.image} className="w-20 h-12 object-cover rounded"/>}
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-sm text-gray-400">{p.tech_stack}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Sirf Yahan Logout Button */}
      <div className="max-w-4xl mx-auto pb-20 flex justify-center">
        <button 
          onClick={handleLogout} 
          className="bg-gradient-to-r from-red-500 to-pink-500 hover:shadow-[0_0_20px_rgba(239,68,68,0.5)] px-8 py-3 rounded-full font-semibold text-white transition"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
export default Dashboard;