
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#171d32] text-white px-6 md:px-20 py-4 shadow-md relative">

      <div className="flex items-center justify-between">
        {/* Logo */}
        <span className="text-2xl font-bold tracking-wide">
          Portfolio
        </span>

        {/* Hamburger / Close Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl"
        >
          {isOpen ? "✖" : "☰"}
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li><a href="#about" className="hover:text-blue-400 transition">About</a></li>
          <li><a href="#experience" className="hover:text-blue-400 transition">Experience</a></li>
          <li><a href="#projects" className="hover:text-blue-400 transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
        </ul>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="flex flex-col items-center gap-6 mt-6 bg-black py-6 rounded-xl md:hidden">
          <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#experience" onClick={() => setIsOpen(false)}>Experience</a></li>
          <li><a href="#projects" onClick={() => setIsOpen(false)}>Projects</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      )}

    </nav>
  );
};

export default Navbar;