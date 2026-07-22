import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import developerImg from "../assets/images/girl-developer.png";
function Hero() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    getProfile();
  }, []);

  async function getProfile() {
    const { data } = await supabase
      .from("profile")
      .select("*")
      .single();

    if (data) {
      setProfile(data);
    }
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white flex items-center pt-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Side */}
        <div>

          <p className="text-pink-400 text-xl font-medium mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight">
            {profile.name}
          </h1>

          <h2 className="text-3xl text-purple-300 mt-5">
            {profile.title}
          </h2>

          <p className="text-gray-300 mt-8 text-lg leading-8 max-w-xl">
            {profile.bio}
          </p>

          <div className="flex gap-5 mt-10">

            <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-3 rounded-full font-semibold hover:scale-105 transition">
              View Projects
            </button>

            <button className="border border-pink-400 px-7 py-3 rounded-full hover:bg-pink-500 hover:border-pink-500 transition">
              Contact Me
            </button>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <div className="w-96 h-96 rounded-3xl bg-white/10 backdrop-blur-xl border border-pink-400/30 shadow-2xl flex items-center justify-center">

           <img
  src={developerImg}
  alt="Girl Developer"
  className="w-80 lg:w-96 object-contain"
/> 

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;