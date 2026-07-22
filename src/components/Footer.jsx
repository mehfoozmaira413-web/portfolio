function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-pink-400/20 py-8">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <h2 className="text-2xl font-bold text-pink-400">
          Maira<span className="text-white">.</span>
        </h2>

        <p className="text-gray-400 mt-4 md:mt-0">
          © 2026 Maira Mehfooz. All Rights Reserved.
        </p>

        <div className="flex gap-6 mt-4 md:mt-0">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="text-pink-300 hover:text-pink-500 transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-pink-300 hover:text-pink-500 transition"
          >
            LinkedIn
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;