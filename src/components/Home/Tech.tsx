// src/components/TechStack.tsx
import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [centerIndex, setCenterIndex] = useState<number | null>(null);
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);
  const controls = useAnimation();
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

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

  // Function to detect which icon is in center
  const detectCenterIcon = () => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;
    
    const icons = container.querySelectorAll('.tech-icon');
    let closestIndex = null;
    let closestDistance = Infinity;
    
    icons.forEach((icon, index) => {
      const iconRect = icon.getBoundingClientRect();
      const iconCenter = iconRect.left + iconRect.width / 2;
      const distance = Math.abs(iconCenter - containerCenter);
      
      if (distance < closestDistance && distance < 100) { // Within 100px of center
        closestDistance = distance;
        closestIndex = index;
      }
    });
    
    setCenterIndex(closestIndex);
  };

  // Handle icon click
  const handleIconClick = (index: number) => {
    setClickedIndex(index);
    setTimeout(() => setClickedIndex(null), 600); // Reset after animation
  };

  useEffect(() => {
    const interval = setInterval(detectCenterIcon, 100); // Check every 100ms
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.section 
      className="w-full bg-[#1a1d29] py-16 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={sectionVariants}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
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
          ref={containerRef}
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
            style={{
              backfaceVisibility: 'hidden',
              transform: 'translateZ(0)',
              willChange: 'transform',
            }}
          >
            {duplicatedTechs.map((tech, index) => {
              const isCenterIcon = centerIndex === index;
              const isClicked = clickedIndex === index;
              
              return (
                <motion.div
                  key={`${tech.name}-${index}`}
                  className="tech-icon flex-shrink-0 cursor-pointer group relative"
                  onClick={() => handleIconClick(index)}
                  whileHover={{
                    scale: 1.15,
                    transition: { type: "spring", stiffness: 400, damping: 25 },
                  }}
                  whileTap={{
                    scale: 0.95,
                    transition: { type: "spring", stiffness: 600, damping: 30 },
                  }}
                  animate={{
                    scale: isCenterIcon ? 1.2 : isClicked ? 1.3 : 1,
                    y: isCenterIcon ? -8 : isClicked ? -15 : 0,
                    rotateY: isClicked ? 360 : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                    mass: 0.8,
                  }}
                  style={{
                    color: getIconColor(tech.name),
                    zIndex: isCenterIcon || isClicked ? 30 : 10,
                    backfaceVisibility: 'hidden',
                    transform: 'translateZ(0)',
                    willChange: 'transform',
                  }}
                >
                  <motion.div
                    className="text-5xl md:text-6xl relative"
                    style={{
                      filter: isCenterIcon || isClicked 
                        ? `drop-shadow(0 0 15px ${getIconColor(tech.name)}80)`
                        : 'none',
                      transition: 'filter 0.3s ease-out',
                      backfaceVisibility: 'hidden',
                      transform: 'translateZ(0)',
                      willChange: 'transform, filter',
                    }}
                  >
                    {tech.icon}
                    
                    {/* Pulse effect for center and clicked icons */}
                    {(isCenterIcon || isClicked) && (
                      <motion.div
                        className="absolute inset-0 rounded-full pointer-events-none"
                        style={{
                          background: `radial-gradient(circle, ${getIconColor(tech.name)}15 0%, transparent 60%)`,
                          backfaceVisibility: 'hidden',
                          transform: 'translateZ(0)',
                        }}
                        animate={{
                          scale: [1, 1.4],
                          opacity: [0.6, 0],
                        }}
                        transition={{
                          duration: 0.6,
                          ease: "easeOut",
                          repeat: Infinity,
                          repeatDelay: 0.2,
                        }}
                      />
                    )}
                  </motion.div>
                  
                  {/* Enhanced Tooltip */}
                  <motion.div
                    className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-[#252a3a] text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-40 border border-[#334155]"
                    initial={{ opacity: 0, y: -5 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    animate={{
                      opacity: isCenterIcon ? 1 : undefined,
                      y: isCenterIcon ? 0 : undefined,
                      scale: isCenterIcon ? 1.1 : 1,
                    }}
                    style={{
                      boxShadow: isCenterIcon ? `0 0 20px ${getIconColor(tech.name)}40` : undefined,
                    }}
                  >
                    {tech.name}
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-[#252a3a] border-l border-t border-[#334155] rotate-45"></div>
                  </motion.div>
                  
                  {/* Click ripple effect */}
                  {isClicked && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 pointer-events-none"
                      style={{
                        borderColor: getIconColor(tech.name),
                        backfaceVisibility: 'hidden',
                        transform: 'translateZ(0)',
                      }}
                      initial={{
                        scale: 1,
                        opacity: 0.7,
                      }}
                      animate={{
                        scale: 2.2,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: "easeOut",
                      }}
                    />
                  )}
                </motion.div>
              );
            })}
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
