import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { HiSparkles, HiEye, HiHeart } from "react-icons/hi2";
import { FaRocket, FaUsers, FaShieldAlt, FaLightbulb } from "react-icons/fa";
import Navbar from "../components/Home/Navbar";
import Footer from "../components/Home/Footer";

const About: React.FC = () => {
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
            className="text-center mb-20"
            variants={headingVariants}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About 
              <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                US
              </span>
            </h1>
            <p className="text-[#94a3b8] text-lg max-w-3xl mx-auto leading-relaxed">
              Empowering businesses with technology, creativity, and innovation
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] mx-auto rounded-full mt-6"></div>
          </motion.div>

          {/* Who We Are Section */}
          <motion.section 
            className="grid lg:grid-cols-2 gap-12 items-center mb-20"
            variants={contentVariants}
          >
            <motion.div 
              className="order-2 lg:order-1"
              variants={imageVariants}
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#4f7df3] to-[#8b5cf6] rounded-full blur-3xl opacity-20"></div>
                  <div className="relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Team collaboration" 
                      className="w-full h-64 object-cover rounded-xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d29] via-transparent to-transparent rounded-xl"></div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="order-1 lg:order-2"
              variants={contentVariants}
            >
              <div className="flex items-center gap-3 mb-6">
                <FaUsers className="text-[#4f7df3] text-2xl" />
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Who <span className="text-[#4f7df3]">We Are</span>
                </h2>
              </div>
              <p className="text-[#94a3b8] text-lg leading-relaxed mb-6">
                Codixly Solutions is a team specializing in IT services, particularly dedicated to transforming businesses through innovative technology solutions. As a business, and Engineering company, we provide comprehensive services that span technology, creativity, and strategy to deliver solutions that not only meet business problems but also drive growth and innovation.
              </p>
              <p className="text-[#94a3b8] text-lg leading-relaxed">
                We blend technology, creativity, and strategy to deliver solutions that not only solve business problems but also drive growth and innovation. From startups to enterprises, we've partnered with organizations across industries to build scalable, secure, and future-ready digital ecosystems.
              </p>
            </motion.div>
          </motion.section>

          {/* Our Mission Section */}
          <motion.section 
            className="grid lg:grid-cols-2 gap-12 items-center mb-20"
            variants={contentVariants}
          >
            <motion.div variants={contentVariants}>
              <div className="flex items-center gap-3 mb-6">
                <FaRocket className="text-[#06b6d4] text-2xl" />
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Our <span className="text-[#06b6d4]">Mission</span>
                </h2>
              </div>
              <p className="text-[#94a3b8] text-lg leading-relaxed">
                To empower businesses with innovative digital solutions that drive growth, streamline operations, and create meaningful user experiences.
              </p>
            </motion.div>
            
            <motion.div variants={imageVariants}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#06b6d4] to-[#4f7df3] rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] overflow-hidden">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-[#06b6d4] to-[#4f7df3] rounded-full blur-3xl opacity-20"></div>
                  <div className="relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Digital innovation" 
                      className="w-full h-64 object-cover rounded-xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d29] via-transparent to-transparent rounded-xl"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.section>

          {/* Our Vision Section */}
          <motion.section 
            className="grid lg:grid-cols-2 gap-12 items-center mb-20"
            variants={contentVariants}
          >
            <motion.div 
              className="order-2 lg:order-1"
              variants={imageVariants}
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] overflow-hidden">
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] rounded-full blur-3xl opacity-20"></div>
                  <div className="relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Future vision" 
                      className="w-full h-64 object-cover rounded-xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d29] via-transparent to-transparent rounded-xl"></div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="order-1 lg:order-2"
              variants={contentVariants}
            >
              <div className="flex items-center gap-3 mb-6">
                <HiEye className="text-[#8b5cf6] text-2xl" />
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Our <span className="text-[#8b5cf6]">Vision</span>
                </h2>
              </div>
              <p className="text-[#94a3b8] text-lg leading-relaxed">
                To become a global leader in digital transformation by combining advanced technology with human-centered design, delivering innovative solutions that redefine industries.
              </p>
            </motion.div>
          </motion.section>

          {/* Our Core Values Section */}
          <motion.section 
            className="mb-20"
            variants={contentVariants}
          >
            <motion.div 
              className="text-center mb-16"
              variants={headingVariants}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Our <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">Core Values</span>
              </h2>
              <p className="text-[#94a3b8] text-lg max-w-3xl mx-auto leading-relaxed">
                At Codixly, our values form the foundation of our organization and guide our actions. We believe in upholding the highest standards of integrity, delivering exceptional service, and fostering innovation. These values define our culture and shape how we work together to achieve our goals.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Innovation First */}
              <motion.div 
                className="bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] text-center group hover:border-[#4f7df3] transition-all duration-300"
                variants={contentVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(79, 125, 243, 0.2)",
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FaLightbulb className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Innovation First</h3>
                <p className="text-[#94a3b8] leading-relaxed">
                  We embrace innovation as the driving force behind progress. At Codixly Solutions, we are committed to exploring new technologies and methodologies that push the boundaries of what's possible, delivering solutions that challenge the status quo.
                </p>
              </motion.div>

              {/* Client-Centric Approach */}
              <motion.div 
                className="bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] text-center group hover:border-[#06b6d4] transition-all duration-300"
                variants={contentVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(6, 182, 212, 0.2)",
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#06b6d4] to-[#4f7df3] rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <HiHeart className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Client-Centric Approach</h3>
                <p className="text-[#94a3b8] leading-relaxed">
                  Your success is at the heart of everything we do. We focus on building long-term partnerships by understanding your unique challenges and creating solutions that drive real business value and growth.
                </p>
              </motion.div>

              {/* Excellence in Delivery */}
              <motion.div 
                className="bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] text-center group hover:border-[#10b981] transition-all duration-300"
                variants={contentVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(16, 185, 129, 0.2)",
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#10b981] to-[#06b6d4] rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FaRocket className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Excellence in Delivery</h3>
                <p className="text-[#94a3b8] leading-relaxed">
                  Quality is never an afterthought - it's built into every step of our process. From planning and development to testing and deployment, we maintain the highest standards to deliver solutions that exceed expectations.
                </p>
              </motion.div>

              {/* Transparency & Integrity */}
              <motion.div 
                className="bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] text-center group hover:border-[#8b5cf6] transition-all duration-300"
                variants={contentVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(139, 92, 246, 0.2)",
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FaShieldAlt className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Transparency & Integrity</h3>
                <p className="text-[#94a3b8] leading-relaxed">
                  We believe trust is the foundation of successful relationships. Our approach is open, honest, and transparent in all project timelines, pricing, and communication, ensuring confidence in every decision we make along the way.
                </p>
              </motion.div>
            </div>
          </motion.section>

          {/* Call to Action */}
          <motion.section 
            className="text-center bg-gradient-to-r from-[#1e293b] to-[#252a3a] rounded-3xl p-12 border-2 border-[#4f7df3] shadow-2xl"
            variants={contentVariants}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 40px rgba(79, 125, 243, 0.3)",
            }}
          >
            <HiSparkles className="text-[#4f7df3] text-4xl mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-[#94a3b8] text-lg mb-8 max-w-2xl mx-auto">
              Let's work together to bring your vision to life with cutting-edge technology and innovative solutions.
            </p>
            <motion.button 
              className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
            </motion.button>
          </motion.section>
        </div>
      </motion.main>
      
      <Footer />
    </div>
  );
};

export default About;