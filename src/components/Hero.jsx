import React, { useState, useEffect } from "react";
import heroBg from "../assets/hero-code-bg.jpeg";

const Hero = () => {
  const [text, setText] = useState("");
  const fullText = "Full Stack Web Developer & React Designer";

  useEffect(() => {
    let i = 1;
    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(typing);
      }
    }, 85);

    return () => clearInterval(typing);
  }, []);

  return (
    <section
      className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark Overlay - Taake text clear rahe */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Animated Aurora Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="text-center z-10 max-w-6xl mx-auto">
        <p className="text-pink-400 text-lg mb-4 tracking-widest drop-shadow-md">
          HELLO, I'M
        </p>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold whitespace-nowrap bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(236,72,153,0.5)] mb-6">
          Maira Mehfooz
        </h1>

        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-200 mb-6 min-h-12 drop-shadow-md">
          {text}
          <span className="animate-pulse text-pink-400">|</span>
        </h2>

        <p className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto mb-10 drop-shadow-md leading-relaxed">
          I build responsive web applications from UI to backend using React,
          Python, Flask, Node.js, and modern databases; including AI-powered web
          experiences that turn ideas into working products.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-full 
            hover:scale-110 hover:shadow-[0_0_30px_rgba(236,72,153,0.7)] transition-all duration-300"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-transparent border-2 border-purple-400 text-purple-300 font-bold rounded-full 
            hover:bg-purple-400 hover:text-white hover:scale-110 transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <div className="absolute bottom-10 animate-bounce z-10">
        <svg
          className="w-8 h-8 text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
