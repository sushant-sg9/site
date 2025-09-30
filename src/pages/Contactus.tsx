import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter } from "react-icons/fa";
import Navbar from "../components/Home/Navbar";
import Footer from "../components/Home/Footer";

const Contactus: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Animation variants
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.3,
      },
    },
  };

  const headingVariants: Variants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
      },
    },
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-[#1a1d29]">
      <Navbar />
      
      <motion.main 
        className="w-full bg-[#1a1d29] text-white py-20 px-6 md:px-16 lg:px-24"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        style={{
          backgroundColor: '#1a1d29',
          width: '100%',
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            variants={headingVariants}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <FaEnvelope className="text-[#4f7df3] text-3xl" />
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                Contact 
                <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                  Us
                </span>
              </h1>
            </div>
            <p className="text-[#94a3b8] text-lg max-w-3xl mx-auto leading-relaxed">
              Ready to start your next project? Get in touch with us and let's discuss how we can help bring your vision to life.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] mx-auto rounded-full mt-6"></div>
          </motion.div>

          {/* Hero Section */}
          <motion.section 
            className="grid lg:grid-cols-2 gap-12 items-center mb-20"
            variants={contentVariants}
          >
            <motion.div variants={contentVariants}>
              <div className="flex items-center gap-3 mb-6">
                <HiSparkles className="text-[#4f7df3] text-2xl" />
                <span className="text-[#4f7df3] font-semibold text-lg">Let's Build</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Something
                <br />
                <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">
                  Great Together
                </span>
              </h1>
              <p className="text-[#94a3b8] text-lg leading-relaxed mb-8">
                Whether you have a clear vision or just an idea, we're here to help you build something amazing. Let's discuss your project and see how we can bring your vision to life.
              </p>
              
              {/* Contact Info Cards */}
              <div className="space-y-4">
                <motion.div 
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-xl border border-[#334155]"
                  whileHover={{ scale: 1.02, borderColor: "#4f7df3" }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-lg flex items-center justify-center">
                    <FaEnvelope className="text-white text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-[#64748b]">Email Us</p>
                    <p className="text-white font-medium">info@codixlysolutions.com</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-xl border border-[#334155]"
                  whileHover={{ scale: 1.02, borderColor: "#06b6d4" }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#06b6d4] to-[#4f7df3] rounded-lg flex items-center justify-center">
                    <FaPhone className="text-white text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-[#64748b]">Call Us</p>
                    <p className="text-white font-medium">+91-XXXX-XXXXX</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-xl border border-[#334155]"
                  whileHover={{ scale: 1.02, borderColor: "#8b5cf6" }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] rounded-lg flex items-center justify-center">
                    <FaMapMarkerAlt className="text-white text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-[#64748b]">Visit Us</p>
                    <p className="text-white font-medium">Gurgaon, Haryana, India</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div variants={imageVariants}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#4f7df3] to-[#8b5cf6] rounded-full blur-3xl opacity-20"></div>
                  <div className="relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Professional collaboration" 
                      className="w-full h-80 object-cover rounded-xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d29] via-transparent to-transparent rounded-xl"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.section>

          {/* Contact Form Section */}
          <motion.section 
            className="max-w-4xl mx-auto"
            variants={contentVariants}
          >
            <motion.div 
              className="text-center mb-12"
              variants={headingVariants}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">Contact Us</span>
              </h2>
              <p className="text-[#94a3b8] text-lg max-w-2xl mx-auto leading-relaxed">
                Ready to start your next project? Fill out the form below and we'll get back to you within 24 hours.
              </p>
            </motion.div>

            <motion.div 
              className="bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-3xl p-8 md:p-12 border border-[#334155] shadow-2xl"
              variants={contentVariants}
              whileHover={{
                boxShadow: "0 0 40px rgba(79, 125, 243, 0.1)",
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <motion.div 
                    className="space-y-2"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <label htmlFor="name" className="block text-sm font-medium text-[#94a3b8]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#1a1d29] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3] focus:ring-opacity-20 transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </motion.div>

                  {/* Email Field */}
                  <motion.div 
                    className="space-y-2"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <label htmlFor="email" className="block text-sm font-medium text-[#94a3b8]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#1a1d29] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3] focus:ring-opacity-20 transition-all duration-300"
                      placeholder="Enter your email address"
                    />
                  </motion.div>
                </div>

                {/* Phone Field */}
                <motion.div 
                  className="space-y-2"
                  whileFocus={{ scale: 1.02 }}
                >
                  <label htmlFor="phone" className="block text-sm font-medium text-[#94a3b8]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#1a1d29] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3] focus:ring-opacity-20 transition-all duration-300"
                    placeholder="Enter your phone number"
                  />
                </motion.div>

                {/* Message Field */}
                <motion.div 
                  className="space-y-2"
                  whileFocus={{ scale: 1.02 }}
                >
                  <label htmlFor="message" className="block text-sm font-medium text-[#94a3b8]">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-[#1a1d29] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3] focus:ring-opacity-20 transition-all duration-300 resize-none"
                    placeholder="Tell us about your project or how we can help you..."
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div className="text-center pt-4">
                  <motion.button
                    type="submit"
                    className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] text-white px-12 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 w-full md:w-auto"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Send Message
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          </motion.section>

          {/* Additional Contact Info */}
          <motion.section 
            className="mt-20 text-center"
            variants={contentVariants}
          >
            <h3 className="text-2xl font-bold text-white mb-8">Connect With Us</h3>
            <div className="flex justify-center gap-6">
              <motion.a
                href="#"
                className="w-12 h-12 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full flex items-center justify-center text-white hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaLinkedin className="text-lg" />
              </motion.a>
              <motion.a
                href="#"
                className="w-12 h-12 bg-gradient-to-r from-[#06b6d4] to-[#4f7df3] rounded-full flex items-center justify-center text-white hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTwitter className="text-lg" />
              </motion.a>
              <motion.a
                href="mailto:info@codixlysolutions.com"
                className="w-12 h-12 bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] rounded-full flex items-center justify-center text-white hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaEnvelope className="text-lg" />
              </motion.a>
            </div>
          </motion.section>
        </div>
      </motion.main>
      
      <Footer />
    </div>
  );
};

export default Contactus;