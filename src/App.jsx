import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Routes, Route } from "react-router-dom"; // <-- ye naya import

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard"; // <-- Dashboard import kiya

// Ye tumhara main portfolio wala page hai
function HomePage({ activeSection }) {
  const fadeIn = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <>
      <motion.section id="home" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}>
        <Hero />
      </motion.section>

      <motion.section id="about" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-24">
        <About />
      </motion.section>

      <motion.section id="skills" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-24">
        <Skills />
      </motion.section>

      <motion.section id="projects" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-24">
        <Projects />
      </motion.section>

      <motion.section id="resume" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-24">
        <Resume />
      </motion.section>

      <motion.section id="contact" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-24">
        <Contact />
      </motion.section>
      
      <Footer />
    </>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "resume", "contact"];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(section);
          break; 
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-slate-950 text-white">
      <Navbar activeSection={activeSection} />

      {/* YAHAN ROUTER LAG GAYA */}
      <Routes>
        <Route path="/" element={<HomePage activeSection={activeSection} />} /> 
        <Route path="/dashboard" element={<Dashboard />} /> 
      </Routes>

    </div>
  );
}
export default App;