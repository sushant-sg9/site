import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { 
  SiPython, 
  SiReact, 
  SiNodedotjs, 
  SiLaravel
} from "react-icons/si";
import { FaMobile, FaBrain } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

type Technology = {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
};

const technologies: Technology[] = [
  {
    id: 1,
    title: "Python",
    description: "Python is at the core of our AI, machine learning, and backend development. With its vast ecosystem of libraries and frameworks, it enables us to build data-driven solutions, intelligent automation systems, and scalable server-side applications that power modern businesses.",
    icon: <SiPython className="text-5xl" />,
    color: "#3776AB",
  },
  {
    id: 2,
    title: "AI/ML",
    description: "We harness the power of Artificial Intelligence and Machine Learning to create smarter applications that learn, adapt, and optimize over time. From predictive analytics to intelligent chatbots and recommendation engines, our AI/ML expertise helps businesses unlock insights and achieve automation at scale.",
    icon: <FaBrain className="text-5xl" />,
    color: "#FF6B6B",
  },
  {
    id: 3,
    title: "Laravel",
    description: "Laravel provides a secure and reliable PHP framework for building enterprise-grade web applications. Its structured architecture allows us to deliver high-performance platforms, APIs, and SaaS solutions with clean code, scalability, and maintainability.",
    icon: <SiLaravel className="text-5xl" />,
    color: "#FF2D20",
  },
  {
    id: 4,
    title: "React & Next.js",
    description: "With React and Next.js, we design dynamic, responsive, and lightning-fast user experiences. These frameworks help us create SEO-friendly, high-performance web apps with smooth user experiences, making them ideal for both startups and enterprises.",
    icon: <SiReact className="text-5xl" />,
    color: "#61DAFB",
  },
  {
    id: 5,
    title: "Node.js",
    description: "Node.js enables us to build real-time, scalable backend systems with concurrent users. Whether it's API development, microservices, or cloud-native applications, Node.js ensures performance, efficiency, and flexibility.",
    icon: <SiNodedotjs className="text-5xl" />,
    color: "#339933",
  },
  {
    id: 6,
    title: "Mobile Development",
    description: "We craft mobile-first solutions using both native technologies (Swift for iOS, Kotlin for Android) and cross-platform frameworks (React Native, Flutter). This ensures your apps deliver seamless performance, engaging user experiences, and broad accessibility across all devices.",
    icon: <FaMobile className="text-5xl" />,
    color: "#4A90E2",
  },
];

const Master: React.FC = () => {
  // Animation variants
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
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
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  const buttonVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: 0.8,
      },
    },
  };

  return (
    <motion.section 
      className="w-full min-h-screen bg-[#1a1d29] text-white py-20 px-6 md:px-16 lg:px-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
      style={{
        backgroundColor: '#1a1d29',
        minHeight: '100vh',
        width: '100%',
      }}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <motion.div 
          className="flex items-center justify-between mb-16"
          variants={headingVariants}
        >
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <HiSparkles className="text-[#4f7df3] text-2xl" />
              <h2 className="text-4xl md:text-5xl font-bold">
                Master In 
                <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                  Technologies
                </span>
              </h2>
            </div>
            <p className="text-[#94a3b8] text-lg max-w-2xl">
              At Codixly, we leverage the latest technologies to ensure your business stays ahead.
            </p>
          </div>
          
          {/* See More Button */}
          <motion.div
            variants={buttonVariants}
            className="hidden md:block"
          >
            <motion.button 
              className="group relative px-6 py-3 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                See More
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
        </motion.div>

        {/* Technologies Grid */}
        <div className="grid gap-8 md:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full">
          {technologies.map((tech) => (
            <motion.div
              key={tech.id}
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className="group relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-6 shadow-xl border border-[#334155] hover:border-opacity-50 transition-all duration-300 overflow-hidden w-full"
              style={{
                borderColor: `${tech.color}30`,
              }}
            >
              {/* Background Gradient Effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${tech.color}20, transparent)`,
                }}
              ></div>
              
              {/* Floating Particles */}
              <div 
                className="absolute top-4 right-4 w-2 h-2 rounded-full opacity-20 group-hover:opacity-60 transition-opacity duration-300"
                style={{ backgroundColor: tech.color }}
              ></div>
              <div 
                className="absolute bottom-6 left-6 w-1 h-1 rounded-full opacity-30 group-hover:opacity-80 transition-opacity duration-300"
                style={{ backgroundColor: tech.color }}
              ></div>
              
              {/* Icon */}
              <motion.div 
                className="flex items-center mb-6 relative z-10"
                whileHover={{
                  rotate: [0, -3, 3, -3, 0],
                  transition: { duration: 0.5 },
                }}
              >
                <div 
                  className="p-4 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${tech.color}15, ${tech.color}05)`,
                    border: `1px solid ${tech.color}25`,
                    color: tech.color,
                  }}
                >
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    {tech.icon}
                  </div>
                </div>
              </motion.div>
              
              {/* Content */}
              <div className="relative z-10">
                <h3 
                  className="text-xl font-bold mb-4 text-white group-hover:transition-colors duration-300"
                  style={{
                    color: `${tech.color}`,
                  }}
                >
                  {tech.title}
                </h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed group-hover:text-[#cbd5e1] transition-colors duration-300">
                  {tech.description}
                </p>
              </div>
              
              {/* Hover Glow Effect */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  boxShadow: `0 0 30px ${tech.color}15`,
                }}
              ></div>
            </motion.div>
          ))}
        </div>

        {/* Mobile See More Button */}
        <motion.div 
          className="text-center mt-12 md:hidden"
          variants={buttonVariants}
        >
          <motion.button 
            className="group relative px-8 py-4 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              See More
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
      </div>
    </motion.section>
  );
};

export default Master;