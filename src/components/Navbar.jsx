import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; 
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/clerk-react";

function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false); // <-- Mobile menu ke liye
  const { user } = useUser();
  const isAdmin = user?.primaryEmailAddress?.emailAddress === "mehfoozmaira413@gmail.com";

  const links = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Resume", href: "#resume", id: "resume" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  // SIRF ADMIN KO DASHBOARD LINK DIKHEGA
  if (isAdmin) {
    links.push({ name: "Dashboard", href: "/dashboard", id: "dashboard" });
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(236,72,153,0.1)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="#home" className="text-3xl font-extrabold font-greatvibes bg-gradient-to-r from-pink-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent cursor-pointer hover:scale-105 transition">
          Maira<span className="text-white">.</span>
        </a>

        {/* Menu - Desktop */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-gray-200 font-medium font-inter">
            {links.map((link) => (
              <li key={link.id}>
                {/* AGAR DASHBOARD HAI TO LINK USE KARO, WARNA A TAG */}
                {link.id === "dashboard" ? (
                  <Link 
                    to={link.href}
                    className={`hover:text-pink-400 transition duration-300 cursor-pointer relative group ${
                      activeSection === link.id ? "text-pink-400 font-semibold" : "" 
                    }`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 transition-all duration-300 group-hover:w-full ${
                      activeSection === link.id ? "w-full" : ""
                    }`}></span>
                  </Link>
                ) : (
                  <a 
                    href={link.href}
                    className={`hover:text-pink-400 transition duration-300 cursor-pointer relative group ${
                      activeSection === link.id ? "text-pink-400 font-semibold" : "" 
                    }`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 transition-all duration-300 group-hover:w-full ${
                      activeSection === link.id ? "w-full" : ""
                    }`}></span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Buttons - Desktop + Mobile Icon */}
        <div className="flex items-center gap-4">
          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <motion.a 
              href="/Maira_Mehfooz_Resume.pdf" 
              download="Maira_Mehfooz_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] text-white"
            >
              📄 Download Resume
            </motion.a>

            <SignedOut>
              <SignInButton mode="modal">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-500 to-fuchsia-500 px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] text-white"
                >
                  Admin Login
                </motion.button>
              </SignInButton>
            </SignedOut>

            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>

          {/* Yahi Mobile Menu Button hai ☰ */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white text-3xl p-2"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-slate-900/95 backdrop-blur-xl px-6 pb-6 flex flex-col gap-4 text-gray-200 font-medium border-t border-white/10"
        >
          {links.map((link) => (
            link.id === "dashboard" ? (
              <Link 
                key={link.id} 
                to={link.href} 
                onClick={() => setIsOpen(false)} 
                className="hover:text-pink-400 py-3 border-b border-white/10 transition"
              >
                {link.name}
              </Link>
            ) : (
              <a 
                key={link.id} 
                href={link.href} 
                onClick={() => setIsOpen(false)} 
                className="hover:text-pink-400 py-3 border-b border-white/10 transition"
              >
                {link.name}
              </a>
            )
          ))}
          
          {/* Mobile me bhi buttons */}
          <div className="flex flex-col gap-3 mt-4">
            <motion.a 
              href="/Maira_Mehfooz_Resume.pdf" 
              download="Maira_Mehfooz_Resume.pdf" 
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full font-semibold text-center text-white"
            >
              📄 Download Resume
            </motion.a>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="bg-gradient-to-r from-purple-500 to-fuchsia-500 px-6 py-3 rounded-full font-semibold text-white">Admin Login</button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <div className="flex justify-center py-2"><UserButton /></div>
            </SignedIn>
          </div>
        </motion.div>
      )}
    </header>
  );
}

export default Navbar;