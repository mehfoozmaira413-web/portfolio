function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent cursor-pointer">
          Maira<span className="text-white">.</span>
        </h1>

        {/* Menu */}
        <nav>
          <ul className="hidden md:flex items-center gap-8 text-gray-200 font-medium">

            <li className="hover:text-pink-400 hover:scale-110 transition duration-300 cursor-pointer">
              Home
            </li>

            <li className="hover:text-pink-400 hover:scale-110 transition duration-300 cursor-pointer">
              About
            </li>

            <li className="hover:text-pink-400 hover:scale-110 transition duration-300 cursor-pointer">
              Skills
            </li>

            <li className="hover:text-pink-400 hover:scale-110 transition duration-300 cursor-pointer">
              Projects
            </li>

            <li className="hover:text-pink-400 hover:scale-110 transition duration-300 cursor-pointer">
              Contact
            </li>

          </ul>
        </nav>

        {/* Hire Me Button */}
        <button className="hidden md:block bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition duration-300 px-6 py-2 rounded-full font-semibold shadow-lg">
          Hire Me
        </button>

      </div>
    </header>
  );
}

export default Navbar;