import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

function Contact() {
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
    <section className="bg-gradient-to-b from-purple-950 to-slate-950 py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-12">
          Contact Me
        </h2>

        <div className="bg-white/10 backdrop-blur-xl border border-pink-400/20 rounded-3xl p-10 shadow-xl">

          <div className="space-y-6 text-lg">

            <p className="text-gray-300">
              📧 <span className="text-pink-300 font-semibold">Email:</span>{" "}
              {profile.email}
            </p>

            <p className="text-gray-300">
              💼 <span className="text-pink-300 font-semibold">GitHub:</span>{" "}
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="text-purple-300 hover:underline"
              >
                {profile.github}
              </a>
            </p>

            <p className="text-gray-300">
              🔗 <span className="text-pink-300 font-semibold">LinkedIn:</span>{" "}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-purple-300 hover:underline"
              >
                {profile.linkedin}
              </a>
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;