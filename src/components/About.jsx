import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

function About() {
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
    <section className="bg-gradient-to-b from-slate-950 to-purple-950 py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-14">
          About Me
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* About Card */}
          <div className="bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-3xl p-8 shadow-xl">

            <h3 className="text-3xl font-bold text-pink-400 mb-6">
              🌸 About Me
            </h3>

            <p className="text-gray-300 text-lg leading-8">
              {profile.bio}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;