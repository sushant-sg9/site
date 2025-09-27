// src/components/Navbar.tsx
import React, { useState } from "react";
import { FaRobot, FaBars, FaTimes } from "react-icons/fa";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home", highlight: true },
    { name: "Services", href: "#services" },
    { name: "Technologies", href: "#technologies" },
    { name: "Projects", href: "#projects" },
    { name: "Experts", href: "#experts" },
    { name: "Careers", href: "#careers" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="w-full bg-[#0a0f1c] text-white px-6 py-3 flex items-center justify-between shadow-md rounded-full relative">
      {/* Left Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="/logo.png" // replace with your logo
          alt="Codixly Logo"
          className="w-8 h-8"
        />
        <span className="font-semibold text-lg">Codixly Solutions</span>
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center space-x-6">
        {navLinks.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className={`${
                link.highlight
                  ? "bg-[#1b2235] px-4 py-1 rounded-full text-sm font-medium"
                  : "hover:text-blue-400 transition"
              }`}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>

      {/* AI Button (always visible) */}
      <button className="hidden md:flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full font-medium transition">
        <span>AI Gent</span>
        <FaRobot />
      </button>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden text-white text-2xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-[#0a0f1c] text-white rounded-b-2xl shadow-md md:hidden z-50">
          <ul className="flex flex-col space-y-4 py-6 px-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`block ${
                    link.highlight
                      ? "bg-[#1b2235] px-4 py-2 rounded-full text-sm font-medium"
                      : "hover:text-blue-400 transition"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full font-medium transition">
                <span>AI Gent</span>
                <FaRobot />
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
