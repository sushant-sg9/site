import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram,
  FaGithub,
  FaRobot
} from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { HiSparkles } from "react-icons/hi2";



const Footer: React.FC = () => {
  // Animation variants
  const footerVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const socialIcons = [
    { icon: FaFacebookF, href: "#", color: "#1877F2", label: "Facebook" },
    { icon: FaTwitter, href: "#", color: "#1DA1F2", label: "Twitter" },
    { icon: FaLinkedinIn, href: "#", color: "#0A66C2", label: "LinkedIn" },
    { icon: FaInstagram, href: "#", color: "#E4405F", label: "Instagram" },
    { icon: FaGithub, href: "#", color: "#ffffff", label: "GitHub" },
  ];

  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "Privacy Policies", href: "/privacy" },
    { name: "Terms and Conditions", href: "/terms" },
    {name: "Projects", href:"/projects"},
    { name: "Careers", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Contact", href: "/contact-us" },
  ];

  const contactInfo = [
    { icon: MdEmail, text: "connect@codixlysolutions.in", href: "mailto:connect@codixlysolutions.in" },
    { icon: MdPhone, text: "+91 863 017 2681", href: "tel:+918630172681" },
    { icon: MdLocationOn, text: "Ahmedabad, Gujarat, India", href: "#" },
  ];

  return (
    <motion.footer 
      className="bg-[#1a1d29] text-white pt-16 pb-8 px-6 md:px-16 lg:px-24 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={footerVariants}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#252a3a]/20 via-transparent to-[#4f7df3]/5"></div>
      
      {/* Floating Particles */}
      <div className="absolute top-10 right-10 w-2 h-2 bg-[#4f7df3] rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-1 h-1 bg-[#8b5cf6] rounded-full opacity-40 animate-pulse"></div>
      <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-[#06b6d4] rounded-full opacity-25 animate-pulse"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Section */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12"
          variants={itemVariants}
        >
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] p-3 rounded-xl shadow-lg">
                  <FaRobot className="text-2xl text-white" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-xl blur-lg opacity-30"></div>
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">
                  Codixly Solutions
                </h2>
                <p className="text-[#94a3b8] text-sm">Innovative Technology Partners</p>
              </div>
            </div>
            <p className="text-[#94a3b8] leading-relaxed mb-6 max-w-md">
              Transforming businesses through cutting-edge AI solutions, full-stack development, and innovative technology implementations. Your success is our mission.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex items-center gap-4">
              <span className="text-[#94a3b8] text-sm font-medium">Follow us:</span>
              <div className="flex gap-3">
                {socialIcons.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      className="group relative p-3 rounded-xl transition-all duration-300 overflow-hidden transform hover:scale-110 hover:-translate-y-1"
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        background: `linear-gradient(135deg, ${social.color}15, ${social.color}25)`,
                        border: `2px solid ${social.color}40`,
                        boxShadow: `0 4px 15px ${social.color}20`,
                      }}
                    >
                      {/* Animated background glow */}
                      <div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-all duration-300 animate-pulse"
                        style={{
                          background: `radial-gradient(circle, ${social.color}60, transparent 70%)`,
                        }}
                      ></div>
                      
                      {/* Icon with vibrant colors */}
                      <IconComponent 
                        className="text-xl relative z-10 transition-all duration-300 group-hover:scale-110" 
                        style={{
                          color: social.color,
                          filter: 'brightness(1.2) saturate(1.3)',
                        }}
                      />
                      
                      {/* Enhanced hover glow effect */}
                      <div 
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 blur-sm"
                        style={{
                          background: `linear-gradient(135deg, ${social.color}40, ${social.color}20)`,
                          boxShadow: `0 0 25px ${social.color}50, inset 0 0 15px ${social.color}20`,
                        }}
                      ></div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-6">
              <HiSparkles className="text-[#4f7df3] text-xl" />
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            </div>
            <nav className="space-y-3">
              {navigationLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="block text-[#94a3b8] hover:text-[#4f7df3] transition-colors duration-300 hover:translate-x-1 transform"
                  whileHover={{ x: 4 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-6">
              <HiSparkles className="text-[#8b5cf6] text-xl" />
              <h3 className="text-lg font-semibold text-white">Get in Touch</h3>
            </div>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <motion.a
                    key={index}
                    href={contact.href}
                    className="flex items-center gap-3 text-[#94a3b8] hover:text-[#4f7df3] transition-colors duration-300 group"
                    whileHover={{ x: 4 }}
                  >
                    <div className="p-2 bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-lg border border-[#334155] group-hover:border-[#4f7df3]/50 transition-all duration-300">
                      <IconComponent className="text-[#4f7df3]" />
                    </div>
                    <span className="text-sm">{contact.text}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="h-px bg-gradient-to-r from-transparent via-[#334155] to-transparent mb-8"
          variants={itemVariants}
        ></motion.div>

        {/* Bottom Section */}
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between gap-6"
          variants={itemVariants}
        >
          {/* Copyright */}
          <div className="flex items-center gap-2">
            <span className="text-[#94a3b8] text-sm">
              © {new Date().getFullYear()} Codixly Solutions. All rights reserved.
            </span>
          </div>

          {/* Policy Links */}
          <div className="flex items-center gap-6 text-sm">
            <motion.a 
              href="#" 
              className="text-[#94a3b8] hover:text-[#4f7df3] transition-colors duration-300"
              whileHover={{ y: -1 }}
            >
              Privacy Policy
            </motion.a>
            <span className="text-[#334155]">•</span>
            <motion.a 
              href="#" 
              className="text-[#94a3b8] hover:text-[#4f7df3] transition-colors duration-300"
              whileHover={{ y: -1 }}
            >
              Terms of Service
            </motion.a>
            <span className="text-[#334155]">•</span>
            <motion.a 
              href="#" 
              className="text-[#94a3b8] hover:text-[#4f7df3] transition-colors duration-300"
              whileHover={{ y: -1 }}
            >
              Cookie Policy
            </motion.a>
          </div>

          {/* Made with Love */}
          <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
            <span>Made with</span>
            <motion.span 
              className="text-red-400"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ♥
            </motion.span>
            <span>in India</span>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
