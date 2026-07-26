import { useEffect, useState } from "react"; // 1. useState add
import { supabase } from "../services/supabase";
import { motion } from "framer-motion"; // 2. framer motion import

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  const [activeSection, setActiveSection] = useState("home"); // 3. active state

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase.from("profile").select("*");
      console.log("Data:", data);
      console.log("Error:", error);
    }
    testConnection();

    // Scroll par active section detect
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];
      const scrollPos = window.scrollY + 100; // 100px offset for navbar
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fade animation
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <Navbar activeSection={activeSection} /> {/* activeSection pass kiya */}
      
      <motion.section id="home" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-20">
        <Hero />
      </motion.section>

      <motion.section id="about" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-20">
        <About />
      </motion.section>

      <motion.section id="skills" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-20">
        <Skills />
      </motion.section>

      <motion.section id="projects" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-20">
        <Projects />
      </motion.section>

      <motion.section id="contact" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="pt-20">
        <Contact />
      </motion.section>

      <Footer />
    </div>
  );
}

export default Home;