import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { FaCode, FaCloud, FaMobileAlt, FaRobot, FaCogs, FaComments } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

type Service = {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    id: 1,
    icon: <FaCode className="text-4xl" />,
    title: "Software Development",
    description:
      "Custom software tailored to your business needs. From ERP to CRM, we deliver robust applications that streamline operations and improve efficiency.",
  },
  {
    id: 2,
    icon: <FaCloud className="text-4xl" />,
    title: "SaaS Solutions",
    description:
      "We design and develop scalable, secure, and user-friendly SaaS platforms that grow with your business and provide reliable cloud experiences.",
  },
  {
    id: 3,
    icon: <FaMobileAlt className="text-4xl" />,
    title: "Mobile App Development",
    description:
      "Native and cross-platform apps for iOS and Android with engaging UI/UX, ensuring user retention and business impact.",
  },
  {
    id: 4,
    icon: <FaRobot className="text-4xl" />,
    title: "Website Development",
    description:
      "Modern, responsive websites and web applications built with cutting-edge technologies for optimal performance and user experience.",
  },
  {
    id: 5,
    icon: <FaCogs className="text-4xl" />,
    title: "AI Solutions",
    description:
      "AI-powered tools and machine learning models to automate processes, analyze data, and enhance decision-making capabilities.",
  },
  {
    id: 6,
    icon: <FaComments className="text-4xl" />,
    title: "AI Chatbots & AI Call Bots",
    description:
      "Voice AI solutions for customer service, appointment scheduling, and sales automation to enhance customer engagement.",
  },
];

const Services: React.FC = () => {
  // Animation variants
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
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

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const iconColors = [
    "#4f7df3", // Blue
    "#06b6d4", // Cyan
    "#8b5cf6", // Purple
    "#10b981", // Emerald
    "#f59e0b", // Amber
    "#ef4444", // Red
  ];

  return (
    <motion.section 
      className="bg-[#1a1d29] text-white py-20 px-6 md:px-16 lg:px-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      {/* Section Header */}
      <motion.div 
        className="text-center max-w-3xl mx-auto mb-16"
        variants={headingVariants}
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <HiSparkles className="text-[#4f7df3] text-2xl" />
          <h2 className="text-4xl md:text-5xl font-bold">
            Our 
            <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
              Services
            </span>
          </h2>
          <HiSparkles className="text-[#8b5cf6] text-2xl" />
        </div>
        <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] mx-auto rounded-full mb-6"></div>
        <p className="text-[#94a3b8] text-lg leading-relaxed">
          Comprehensive digital solutions tailored to transform your business. From custom software to AI-powered innovations, we deliver excellence at every step.
        </p>
      </motion.div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 px-4 md:px-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className="group relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 text-center shadow-xl border border-[#334155] hover:border-[#4f7df3]/50 transition-all duration-300 overflow-hidden"
            >
              {/* Background Gradient Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#4f7df3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Floating Particles Effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-[#4f7df3] rounded-full opacity-20 group-hover:opacity-60 transition-opacity duration-300"></div>
              <div className="absolute bottom-6 left-6 w-1 h-1 bg-[#8b5cf6] rounded-full opacity-30 group-hover:opacity-80 transition-opacity duration-300"></div>
              
              {/* Icon Container */}
              <motion.div 
                className="flex justify-center mb-6 relative z-10"
                whileHover={{
                  rotate: [0, -5, 5, -5, 0],
                  transition: { duration: 0.5 },
                }}
              >
                <div 
                  className="relative p-6 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${iconColors[index]}20, ${iconColors[index]}10)`,
                    border: `1px solid ${iconColors[index]}30`,
                  }}
                >
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle, ${iconColors[index]}40, transparent)`,
                    }}
                  ></div>
                  <div 
                    style={{ color: iconColors[index] }}
                    className="relative z-10 group-hover:scale-110 transition-transform duration-300"
                  >
                    {service.icon}
                  </div>
                </div>
              </motion.div>
              
              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#4f7df3] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-[#94a3b8] leading-relaxed group-hover:text-[#cbd5e1] transition-colors duration-300">
                  {service.description}
                </p>
              </div>
              
              {/* Hover Border Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                   style={{
                     boxShadow: `0 0 30px ${iconColors[index]}20`,
                   }}>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* See More Button */}
      <motion.div 
        className="text-center mt-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <motion.button 
          className="group relative px-8 py-4 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10 flex items-center gap-2">
            Explore All Services
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-[#8b5cf6] to-[#4f7df3] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default Services;
