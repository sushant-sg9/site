// src/components/TechStack.tsx
import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { FaReact, FaNodeJs, FaJava, FaAndroid } from "react-icons/fa";
import {
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiFlutter,
  SiAngular,
  SiPython,
} from "react-icons/si";

type Tech = {
  name: string;
  icon: React.ReactNode;
};

const techs: Tech[] = [
  { name: "React", icon: <FaReact /> },
  { name: "Angular", icon: <SiAngular /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Python", icon: <SiPython /> },
  { name: "Android", icon: <FaAndroid /> },
  { name: "Flutter", icon: <SiFlutter /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
];

const TechStack: React.FC = () => {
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

  const scrollingVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        delay: 0.3,
      },
    },
  };

  // Create duplicated array for seamless scrolling
  const duplicatedTechs = [...techs, ...techs, ...techs];

  return (
    <motion.section 
      className="w-full bg-[#1a1d29] py-16 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={sectionVariants}
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Heading */}
        <motion.div 
          className="text-center mb-12"
          variants={headingVariants}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technology
            <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-3">
              Stack
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] mx-auto rounded-full"></div>
        </motion.div>

        {/* Continuous Scrolling Icons */}
        <motion.div 
          className="relative overflow-hidden"
          variants={scrollingVariants}
        >
          <motion.div
            className="flex items-center space-x-12 whitespace-nowrap"
            animate={{
              x: ["-100%", "0%"],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {duplicatedTechs.map((tech, index) => (
              <motion.div
                key={`${tech.name}-${index}`}
                className="flex-shrink-0 cursor-pointer group relative"
                whileHover={{
                  scale: 1.2,
                  rotate: [0, -5, 5, -5, 0],
                  transition: { duration: 0.4 },
                }}
                style={{
                  color: getIconColor(tech.name),
                }}
              >
                <motion.div
                  className="text-5xl md:text-6xl transition-all duration-300"
                  whileHover={{
                    filter: "drop-shadow(0 0 20px currentColor)",
                  }}
                >
                  {tech.icon}
                </motion.div>
                
                {/* Tooltip */}
                <motion.div
                  className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-[#252a3a] text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-20 border border-[#334155]"
                  initial={{ opacity: 0, y: -5 }}
                  whileHover={{ opacity: 1, y: 0 }}
                >
                  {tech.name}
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-[#252a3a] border-l border-t border-[#334155] rotate-45"></div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Gradient Overlays for smooth edges */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#1a1d29] to-transparent pointer-events-none z-10"></div>
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#1a1d29] to-transparent pointer-events-none z-10"></div>
        </motion.div>
      </div>
    </motion.section>
  );
};

// Helper function to assign colors to different technologies
const getIconColor = (techName: string): string => {
  const colorMap: { [key: string]: string } = {
    "React": "#61DAFB",
    "Angular": "#DD0031",
    "TypeScript": "#3178C6",
    "Tailwind CSS": "#06B6D4",
    "Node.js": "#339933",
    "Java": "#ED8B00",
    "Python": "#3776AB",
    "Android": "#3DDC84",
    "Flutter": "#02569B",
    "MongoDB": "#47A248",
    "MySQL": "#4479A1",
    "PostgreSQL": "#336791",
  };
  return colorMap[techName] || "#8B5CF6";
};

export default TechStack;
