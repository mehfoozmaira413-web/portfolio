import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; 
import { supabase } from "../services/supabase"; 

function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const isAdmin = user?.email === "mehfoozmaira413@gmail.com";

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const scrollLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  const pageLinks = [
    { name: "Resume", href: "/resume", id: "resume" },
  ];

  if (isAdmin) {
    pageLinks.push({ name: "Dashboard", href: "/dashboard", id: "dashboard" });
  }

  const allLinks = [...scrollLinks, ...pageLinks];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(236,72,153,0.1)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
        <Link to="/" className="text-3xl font-extrabold font-greatvibes bg-gradient-to-r from-pink-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent cursor-pointer hover:scale-105 transition">
          Maira<span className="text-white">.</span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-gray-200 font-medium font-inter">
            {allLinks.map((link) => (
              <li key={link.id}>
                {link.href.startsWith("#") ? (
                  <a href={link.href} className={`hover:text-pink-400 transition duration-300 cursor-pointer relative group ${activeSection === link.id ? "text-pink-400 font-semibold" : ""}`}>
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 transition-all duration-300 group-hover:w-full ${activeSection === link.id ? "w-full" : ""}`}></span>
                  </a>
                ) : (
                  <Link to={link.href} className="hover:text-pink-400 transition duration-300 cursor-pointer relative group">
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex">
          <motion.a href="/Maira_Mehfooz_Resume.pdf" download="Maira_Mehfooz_Resume.pdf" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] text-white">
            📄 Download Resume
          </motion.a>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white text-3xl p-2">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {isOpen && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="md:hidden bg-slate-900/95 backdrop-blur-xl px-6 pb-6 flex-col gap-4 text-gray-200 font-medium border-t border-white/10">
          {allLinks.map((link) => (
            link.href.startsWith("#") ? (
              <a key={link.id} href={link.href} onClick={() => setIsOpen(false)} className="hover:text-pink-400 py-3 border-b border-white/10 transition">{link.name}</a>
            ) : (
              <Link key={link.id} to={link.href} onClick={() => setIsOpen(false)} className="hover:text-pink-400 py-3 border-b border-white/10 transition">{link.name}</Link>
            )
          ))}
          <motion.a href="/Maira_Mehfooz_Resume.pdf" download="Maira_Mehfooz_Resume.pdf" className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-semibold text-center text-white mt-2">
            📄 Download Resume
          </motion.a>
        </motion.div>
      )}
    </header>
  );
}

export default Navbar;