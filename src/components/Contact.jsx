import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../services/supabase";

function Contact() {
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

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
    } else if (data) {
      setProfile(data);
    }
    setLoading(false);
  }

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("messages").insert([formData]);
    if (error) {
      console.log(error);
    } else {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section id="contact" className="bg-gradient-to-b from-purple-950 to-slate-950 py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold text-center mb-12 font-greatvibes bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
        >
          Contact Me
        </motion.h2>

        {loading? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-pink-400/20 rounded-3xl p-10 shadow-[0_0_40px_rgba(236,72,153,0.2)] hover:shadow-[0_0_50px_rgba(236,72,153,0.3)] transition-all duration-300"
          >

            {/* Contact Info */}
            <div className="space-y-6 text-lg font-inter mb-10">

              <div className="flex items-center gap-4 group">
                <span className="text-3xl">📧</span>
                <div>
                  <span className="text-pink-300 font-semibold">Email: </span>
                  <a href={`mailto:${profile.email}`} className="text-gray-300 hover:text-pink-300 transition">
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <span className="text-3xl">💼</span>
                <div>
                  <span className="text-pink-300 font-semibold">GitHub: </span>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-purple-300 hover:text-pink-300 hover:underline transition"
                  >
                    {profile.github}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <span className="text-3xl">🔗</span>
                <div>
                  <span className="text-pink-300 font-semibold">LinkedIn: </span>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-purple-300 hover:text-pink-300 hover:underline transition"
                  >
                    {profile.linkedin}
                  </a>
                </div>
              </div>

            </div>

            {/* Contact Form */}
            <div className="border-t border-pink-400/20 pt-8">
              <h3 className="text-2xl font-semibold text-white mb-6 font-inter">Send Me a Message</h3>

              {submitted && (
                <div className="bg-green-500/20 border border-green-400/30 text-green-300 p-3 rounded-lg mb-4">
                  Message sent successfully! ✨
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full p-3 bg-white/10 border border-pink-400/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 transition"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full p-3 bg-white/10 border-pink-400/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 transition"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="4"
                  required
                  className="w-full p-3 bg-white/10 border border-pink-400/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 transition"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-lg font-semibold text-white hover:scale-105 transition duration-300 shadow-[0_0_20px_rgba(236,72,153,0.3)]"
                >
                  Send Message
                </button>
              </form>
            </div>

          </motion.div>
        )}

      </div>
    </section>
  );
}

export default Contact;