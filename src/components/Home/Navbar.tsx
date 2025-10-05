import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaRocket } from "react-icons/fa";
import { BiMenuAltRight } from "react-icons/bi";
import { IoCloseSharp } from "react-icons/io5";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scroll effect and progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      
      setIsScrolled(scrollTop > 10);
      setScrollProgress(progress);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", type: "page" },
    { name: "Services", href: "/services", type: "page" },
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
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#1a1d29]/20 z-[60]">
        <div 
          className="h-full bg-gradient-to-r from-[#4f7df3] via-[#6366f1] to-[#8b5cf6] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Full Screen Modern Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 w-full">
        <div className={`backdrop-blur-xl transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#1a1d29]/90 py-3'
            : 'bg-[#1a1d29]/95 py-4'
        }`}>
          
          {/* Main Content */}
          <div className="mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            
            {/* Clean Modern Logo */}
            <div className="flex items-center group cursor-pointer" onClick={() => handleNavClick("/", "page")}>
              <div className="relative mr-3">
                <div className="relative p-2 rounded-lg bg-gradient-to-br from-[#4f7df3]/10 to-[#8b5cf6]/10 group-hover:from-[#4f7df3]/20 group-hover:to-[#8b5cf6]/20 transition-all duration-300">
                  <FaRocket className="w-6 h-6 text-[#4f7df3] group-hover:text-white transition-colors duration-300" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-[#4f7df3] bg-clip-text text-transparent group-hover:from-[#4f7df3] group-hover:to-[#8b5cf6] transition-all duration-500">
                  Codixly Solutions
                </h1>
              </div>
            </div>

            {/* Clean Desktop Navigation */}
            <div className="hidden lg:flex items-center">
              <nav className="flex items-center space-x-8">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href, link.type)}
                    className={`relative cursor-pointer px-3 py-2 text-base font-medium rounded-md transition-all duration-200 ${
                      isActiveLink(link.href, link.type)
                        ? 'text-[#4f7df3] font-semibold'
                        : 'text-white/90 hover:text-[#4f7df3] hover:bg-white/5'
                    }`}
                  >
                    {/* Clean underline */}
                    <div className={`absolute bottom-0 left-0 h-0.5 bg-[#4f7df3] transition-all duration-300 ${
                      isActiveLink(link.href, link.type) 
                        ? 'w-full opacity-100' 
                        : 'w-0 hover:w-full opacity-0 hover:opacity-100'
                    }`}></div>
                    
                    {link.name}
                  </button>
                ))}
              </nav>
              
              {/* Simple CTA Button */}
              <div className="ml-8">
                <button 
                  onClick={() => handleNavClick("/contact-us", "page")}
                  className="cursor-pointer px-6 py-2.5 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#4f7df3] rounded-lg font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-[#4f7df3]/25"
                >
                  Get Started
                </button>
              </div>
            </div>

            {/* Simple Mobile Menu Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white focus:outline-none transition-all duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <IoCloseSharp className="w-6 h-6" />
              ) : (
                <BiMenuAltRight className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Clean Mobile Menu */}
      <div className={`lg:hidden fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isOpen ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className={`bg-[#1a1d29]/95 backdrop-blur-xl shadow-xl transition-all duration-300 ${
          isScrolled ? 'pt-16' : 'pt-20'
        }`}>
          <div className="px-4 py-6">
            <nav className="space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href, link.type)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-lg font-medium cursor-pointer transition-all duration-200 ${
                    isActiveLink(link.href, link.type)
                      ? 'text-[#4f7df3] bg-white/5 font-semibold'
                      : 'text-white hover:text-[#4f7df3] hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </nav>
            
            {/* Mobile CTA */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <button 
                onClick={() => handleNavClick("/contact-us", "page")}
                className="cursor-pointer w-full px-6 py-3 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#4f7df3] rounded-lg font-medium text-white transition-all duration-300"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Spacer for fixed navbar */}
      <div className={`transition-all duration-300 ${
        isScrolled ? 'h-16' : 'h-20'
      }`}></div>
    </>
  );
};

export default Navbar;
