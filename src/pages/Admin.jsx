import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import ProjectForm from "./ProjectForm";
import ProjectList from "./ProjectList";
import { SignedIn, SignedOut, RedirectToSignIn, UserButton, useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom"; // 👈 1. Ye add kiya

function Admin() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [bio, setBio] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate(); // 👈 2. Ye add kiya

  const ADMIN_EMAIL = "mehfoozmaira413@gmail.com"; 

  useEffect(() => {
    getProfile();
  }, []);

  async function getProfile() {
    const { data, error } = await supabase.from("profile").select("*").single();
    if (error) console.log(error);
    else { setName(data.name); setTitle(data.title); setBio(data.bio); }
  }

  async function updateProfile() {
    const { error } = await supabase.from("profile").update({ name, title, bio }).eq("id", 1);
    alert(error ? "Update Failed!" : "Profile Updated Successfully!");
  }

  return (
    <>
      <SignedIn>
        <AdminCheck adminEmail={ADMIN_EMAIL}>
          <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-pink-950 text-white py-12 px-6">
            <div className="max-w-6xl mx-auto">

              {/* HEADER */}
              <div className="flex justify-between items-center mb-12">
                <h1 className="text-5xl font-bold text-pink-400">Admin Dashboard</h1>
                
                {/* 👇 3. onClick add kiya taa ke 100% /login pe jaye */}
                <UserButton 
                  afterSignOutUrl="/login"
                  onClick={() => navigate('/login')} 
                /> 
              </div>

              {/* Profile */}
              <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-3xl p-8 shadow-2xl mb-14">
                <h2 className="text-2xl font-bold mb-8">Update Profile</h2>
                <div className="space-y-6">
                  <input type="text" placeholder="Enter Name" className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 focus:outline-none focus:border-pink-400" value={name} onChange={(e) => setName(e.target.value)} />
                  <input type="text" placeholder="Enter Title" className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 focus:outline-none focus:border-pink-400" value={title} onChange={(e) => setTitle(e.target.value)} />
                  <textarea rows="5" placeholder="Enter Bio" className="w-full p-4 rounded-xl bg-white/10 border border-pink-400/20 focus:outline-none focus:border-pink-400" value={bio} onChange={(e) => setBio(e.target.value)} />
                  <button onClick={updateProfile} className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 font-semibold hover:opacity-90 transition">Update Profile</button>
                </div>
              </div>

              <ProjectForm selectedProject={selectedProject} setSelectedProject={setSelectedProject} />
              <ProjectList setSelectedProject={setSelectedProject} />

            </div>
          </div>
        </AdminCheck>
      </SignedIn>
      
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}

// 👇 Ye component sirf tumhe admin access dega
function AdminCheck({ children, adminEmail }) {
  const { user, isLoaded } = useUser();
  if (!isLoaded) return <div className="text-center mt-20">Loading...</div>;
  const userEmail = user?.primaryEmailAddress?.emailAddress;
  if (userEmail !== adminEmail) {
    return <div className="min-h-screen flex items-center justify-center"><p className="text-center text-red-400 text-2xl font-bold">Access Denied. You are not Admin.</p></div>
  }
  return children;
}

export default Admin;