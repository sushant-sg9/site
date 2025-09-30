import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaRobot, FaBars, FaTimes } from "react-icons/fa";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: "Home", href: "/", type: "page" },
    { name: "Services", href: "#services", type: "section" },
    { name: "Projects", href: "/projects", type: "page" },
    { name: "About Us", href: "/about-us", type: "page" },
    { name: "Contact", href: "/contact-us", type: "page" },
  ];

  const handleNavClick = (href: string, type: string) => {
    setIsOpen(false);
    
    if (type === "page") {
      // Navigate to different page using React Router
      navigate(href);
    } else if (type === "section") {
      // Handle section scrolling within the home page
      if (location.pathname !== "/") {
        // If not on home page, navigate to home first, then scroll
        navigate("/");
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        // If on home page, just scroll to section
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const isActiveLink = (href: string, type: string) => {
    if (type === "page") {
      return location.pathname === href;
    } else {
      return location.pathname === "/" && location.hash === href;
    }
  };

  return (
    <>
      {/* Fixed Navbar */}
      <nav className="w-full bg-[#1a1d29] text-white px-6 py-3 flex items-center justify-between shadow-lg border-b border-[#334155] fixed top-0 left-0 right-0 z-50">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <FaRobot className="w-8 h-8 text-[#4f7df3]" />
        <button 
          onClick={() => handleNavClick("/", "page")}
          className="font-bold text-xl bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent hover:opacity-80 transition-opacity"
        >
          Codixly Solutions
        </button>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-1">
        <ul className="flex items-center space-x-1">
          {navLinks.map((link) => (
            <li key={link.name}>
              <button
                onClick={() => handleNavClick(link.href, link.type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActiveLink(link.href, link.type)
                    ? 'bg-white text-[#1a1d29] shadow-md'
                    : 'text-white hover:text-[#4f7df3] hover:bg-[#252a3a]'
                }`}
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile menu button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 text-white hover:text-[#4f7df3] focus:outline-none transition-colors duration-300"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <FaTimes className="w-6 h-6" />
        ) : (
          <FaBars className="w-6 h-6" />
        )}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#1a1d29]/95 backdrop-blur-sm shadow-lg border-t border-[#334155] p-4">
          <ul className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <button
                  onClick={() => handleNavClick(link.href, link.type)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActiveLink(link.href, link.type)
                      ? 'bg-white text-[#1a1d29] shadow-md'
                      : 'text-white hover:text-[#4f7df3] hover:bg-[#252a3a]'
                  }`}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      </nav>
      
      {/* Spacer to prevent content from being hidden behind fixed navbar */}
      <div className="h-16"></div>
    </>
  );
};

export default Navbar;
