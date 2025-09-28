import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";


const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-12 pb-6 px-6 md:px-12 lg:px-20">
      {/* Top Section */}
      <div className="flex flex-col items-center text-center md:flex-row md:justify-between md:text-left">
        {/* Logo and Name */}
        <div className="mb-6 md:mb-0">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <div className="bg-blue-500 p-2 rounded-lg">
              {/* Placeholder for Logo */}
              <span className="text-white font-bold">✦</span>
            </div>
            <h2 className="text-xl font-bold text-white">Codixly Solutions</h2>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          {[
            "Home",
            "Services",
            "Technologies",
            "Projects",
            "Experts",
            "Careers",
            "About Us",
            "Contact",
          ].map((link) => (
            <a
              key={link}
              href="#"
              className="hover:text-blue-400 transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>

      {/* Divider */}
      <div className="my-6 border-t border-gray-700" />

      {/* Contact Info */}
      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-center md:gap-12 text-sm">
        <div className="flex items-center space-x-2">
          <MdEmail className="text-blue-400" />
          <span>connect@codixlysolutions.in</span>
        </div>
        <div className="flex items-center space-x-2">
          <MdPhone className="text-blue-400" />
          <span>+91 863 017 2681</span>
        </div>
        <div className="flex items-center space-x-2">
          <MdLocationOn className="text-blue-400" />
          <span>Ahmedabad</span>
        </div>
      </div>

      {/* Divider */}
      <div className="my-6 border-t border-gray-700" />

      {/* Bottom Section */}
      <div className="flex flex-col items-center justify-between md:flex-row md:items-center">
        {/* Social Icons */}
        <div className="flex space-x-4 mb-4 md:mb-0">
          <a
            href="#"
            className="p-2 bg-[#1e293b] rounded-full hover:bg-blue-500 transition-colors"
          >
            <FaFacebookF className="text-lg" />
          </a>
          <a
            href="#"
            className="p-2 bg-[#1e293b] rounded-full hover:bg-blue-500 transition-colors"
          >
            <FaTwitter className="text-lg" />
          </a>
          <a
            href="#"
            className="p-2 bg-[#1e293b] rounded-full hover:bg-blue-500 transition-colors"
          >
            <FaLinkedinIn className="text-lg" />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-400">
          © 2025 Codixly Solutions. All rights reserved.
        </p>

        {/* Policy Links */}
        <div className="flex space-x-4 mt-4 md:mt-0 text-xs text-gray-400">
          <a href="#" className="hover:text-blue-400">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="#" className="hover:text-blue-400">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
