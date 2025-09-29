import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import { FaQuoteLeft, FaLinkedin, FaTwitter } from "react-icons/fa";

const CEO: React.FC = () => {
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

  const imageVariants: Variants = {
    hidden: { opacity: 0, x: -50, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: 0.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section 
      className="w-full bg-[#1a1d29] text-white py-12 px-6 md:px-16 lg:px-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={sectionVariants}
      style={{
        backgroundColor: '#1a1d29',
        width: '100%',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="mb-12"
          variants={headingVariants}
        >
          <div className="flex items-center gap-3 mb-4">
            <HiSparkles className="text-[#4f7df3] text-2xl" />
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Message From 
              <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                Owner
              </span>
            </h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full"></div>
        </motion.div>

        {/* CEO Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* CEO Image */}
          <motion.div 
            className="relative"
            variants={imageVariants}
          >
            {/* Decorative Background Pattern */}
            <div className="absolute -top-8 -left-8 w-32 h-32 opacity-20">
              <div className="grid grid-cols-8 gap-1 h-full">
                {Array.from({ length: 64 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 h-1 bg-[#4f7df3] rounded-full"
                    animate={{
                      opacity: [0.2, 0.8, 0.2],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.02,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* CEO Photo Container */}
            <motion.div 
              className="relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-6 shadow-2xl border border-[#334155]"
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
            >
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-2xl opacity-20 blur-sm"></div>
              
              {/* Photo */}
              <div className="relative z-10">
                <motion.img
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=350&fit=crop&crop=face"
                  alt="Prof. Shivani Saini - Founder & CEO"
                  className="w-full h-[350px] object-cover rounded-xl shadow-lg"
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.3 },
                  }}
                />
                
                {/* Floating Elements */}
                <motion.div 
                  className="absolute top-4 right-4 w-3 h-3 bg-[#06b6d4] rounded-full shadow-lg"
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div 
                  className="absolute bottom-6 left-6 w-2 h-2 bg-[#8b5cf6] rounded-full shadow-lg"
                  animate={{
                    y: [0, -8, 0],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </motion.div>

            {/* Decorative Lines */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20 opacity-30">
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="h-0.5 bg-gradient-to-r from-[#4f7df3] to-transparent rounded-full"
                    style={{ width: `${(4 - i) * 20}px` }}
                    animate={{
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* CEO Content */}
          <motion.div 
            className="space-y-6"
            variants={contentVariants}
          >
            {/* Quote Icon */}
            <motion.div 
              className="flex items-center gap-4"
              whileHover={{
                x: 5,
                transition: { duration: 0.3 },
              }}
            >
              <div className="p-3 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full shadow-lg">
                <FaQuoteLeft className="text-white text-xl" />
              </div>
              <div className="h-0.5 w-16 bg-gradient-to-r from-[#4f7df3] to-transparent rounded-full"></div>
            </motion.div>

            {/* CEO Info */}
            <div className="space-y-4">
              <motion.h3 
                className="text-3xl md:text-4xl font-bold text-white"
                whileHover={{
                  color: "#4f7df3",
                  transition: { duration: 0.3 },
                }}
              >
                Prof. Shivani Saini
              </motion.h3>
              <motion.p 
                className="text-xl text-[#06b6d4] font-semibold"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 },
                }}
              >
                Founder & CEO
              </motion.p>
            </div>

            {/* Description */}
            <motion.p 
              className="text-[#94a3b8] text-lg leading-relaxed"
              whileHover={{
                color: "#cbd5e1",
                transition: { duration: 0.3 },
              }}
            >
              Visionary leader with 10+ years in IT consulting and digital transformation. Rahul drives Codixly's mission of delivering innovative, scalable, and customer-focused solutions.
            </motion.p>

            {/* Additional Info */}
            {/* <motion.div 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-xl p-6 border border-[#334155] shadow-lg"
              whileHover={{
                scale: 1.02,
                borderColor: "#4f7df3",
                transition: { duration: 0.3 },
              }}
            >
              <p className="text-[#94a3b8] text-base leading-relaxed">
                "At Codixly, we believe in transforming ideas into reality through cutting-edge technology. Our commitment to excellence and innovation drives us to deliver solutions that not only meet but exceed our clients' expectations."
              </p>
            </motion.div> */}

            {/* Social Links */}
            <motion.div 
              className="flex items-center gap-4 pt-4"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    delay: 0.4,
                    staggerChildren: 0.1,
                  },
                },
              }}
            >
              <span className="text-[#94a3b8] text-sm font-medium">Connect:</span>
              <motion.a
                href="#"
                className="p-2 bg-[#252a3a] rounded-full border border-[#334155] hover:border-[#4f7df3] transition-all duration-300 group"
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "#4f7df3",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <FaLinkedin className="text-[#94a3b8] group-hover:text-white text-lg" />
              </motion.a>
              <motion.a
                href="#"
                className="p-2 bg-[#252a3a] rounded-full border border-[#334155] hover:border-[#06b6d4] transition-all duration-300 group"
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "#06b6d4",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <FaTwitter className="text-[#94a3b8] group-hover:text-white text-lg" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default CEO;