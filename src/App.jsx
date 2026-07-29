import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom"; // useLocation add kiya
import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard"; 
import LoginPage from "./pages/LoginPage"; 
import AdminPanel from "./pages/AdminPanel"; 
import ProtectedRoute from "./components/ProtectedRoute"; 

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

      <motion.section id="contact" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-24">
        <Contact />
      </motion.section>
      
    
    </>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation(); // check karenge hum kis page pe hain

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "contact"]; // resume hata diya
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

  // Agar /resume, /dashboard, /login pe hain to Footer mat dikhao
  const showFooter = location.pathname === "/";

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <Navbar activeSection={activeSection} />

      <main className="pt-20"> 
        <Routes>
          <Route path="/" element={<HomePage activeSection={activeSection} />} /> 
          <Route path="/resume" element={<Resume />} /> {/* Sirf Resume component */}
          <Route path="/login" element={<LoginPage />} />

          <Route 
            path="/dashboard" 
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>} 
          />
          <Route 
            path="/admin" 
            element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} 
          />

          <Route path="*" element={<HomePage activeSection={activeSection} />} />
        </Routes>
      </main>

      {showFooter && <Footer />} {/* Footer sirf home pe */}
    </div>
  );
}
export default App;