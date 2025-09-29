import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { HiSparkles, HiArrowTopRightOnSquare } from "react-icons/hi2";
import { 
  FaHeart, 
  FaChartLine, 
  FaGamepad, 
  FaShoppingCart, 
  FaGraduationCap, 
  FaComments,
  FaPython,
  FaReact,
  FaNodeJs
} from "react-icons/fa";
import { 
  SiDjango, 
  SiPostgresql, 
  SiMongodb, 
  SiTensorflow, 
  SiFlask 
} from "react-icons/si";

type Project = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  featured?: boolean;
};

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  count: number;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Healthcare DocBot",
    description: "Our Healthcare DocBot is an innovative software solution designed to transform patient engagement and streamline clinical workflows. Powered by advanced AI, our virtual assistant handles appointment scheduling, symptom assessment, and basic medical inquiries 24/7, reducing administrative burden on healthcare staff. The intuitive interface integrates seamlessly with existing electronic health record systems, ensuring data accuracy and security while maintaining HIPAA compliance.",
    technologies: ["Python", "AI/ML", "NLP", "HIPAA"],
    category: "healthcare",
    featured: true,
  },
  {
    id: 2,
    title: "Finance Software Solutions",
    description: "Our finance software solutions empower businesses with intelligent automation and real-time insights. Streamline accounting, payroll, invoicing, and compliance with our secure, cloud-based platform. Advanced analytics transform raw data into actionable forecasts, enabling smarter financial decisions. Integrated risk management tools ensure regulatory adherence while reducing manual errors.",
    technologies: ["Cloud", "Analytics", "Automation", "Security"],
    category: "finance",
    featured: true,
  },
  {
    id: 3,
    title: "Stock Market Charts Platform",
    description: "Our stock market charts platform delivers lightning-fast, interactive visualization for traders and investors. Access real-time data, customizable technical indicators, and predictive analytics across global exchanges. Intuitive dashboards simplify complex market trends, enabling swift identification of opportunities and risks. Seamless integration with trading APIs allows instant execution based on chart insights.",
    technologies: ["React", "Real-time APIs", "Analytics", "Trading APIs"],
    category: "stock-market",
  },
  {
    id: 4,
    title: "E-Commerce Solutions",
    description: "Our e-commerce solutions transform online stores into high-conversion marketplaces. Build scalable, mobile-optimized platforms with seamless payment gateways, inventory management, and AI-driven personalization. Features like abandoned cart recovery, dynamic pricing, and CRM integration boost sales and customer loyalty. Real-time analytics provide deep insights into buyer behavior, enabling data-driven marketing strategies.",
    technologies: ["React", "Payment Gateways", "AI", "CRM"],
    category: "e-commerce",
  },
  {
    id: 5,
    title: "Gaming Technology Platform",
    description: "Our gaming technology creates immersive, high-performance experiences across PC, console, and mobile. Leverage cutting-edge graphics engines, physics simulations, and multiplayer networking to build captivating worlds. Robust anti-cheat systems and low-latency architecture ensure fair, seamless gameplay. Monetization tools like in-game purchases and analytics maximize player engagement and revenue.",
    technologies: ["Unity", "Multiplayer", "Graphics", "Anti-cheat"],
    category: "gaming",
  },
  {
    id: 6,
    title: "Educational LMS & Exam Portals",
    description: "Our Learning Management System (LMS) and exam portals revolutionize education with digital-first solutions. Create engaging courses with multimedia content, interactive assessments, and automated grading. AI-driven analytics track student progress, enabling personalized learning paths. Secure, proctored online exams ensure academic integrity with features like plagiarism detection and live monitoring.",
    technologies: ["LMS", "AI Analytics", "Proctoring", "Assessment"],
    category: "ed-tech",
  },
  {
    id: 7,
    title: "AI-Powered Chatbots & Callbots",
    description: "Our AI-powered chatbots and callbots redefine customer engagement with intelligent, human-like interactions. Handle inquiries, bookings, troubleshooting, and lead qualification 24/7 across web, mobile, and voice channels. Advanced NLP understands context and sentiment, delivering personalized responses. Seamless CRM integration ensures data consistency and handoffs to human agents when needed.",
    technologies: ["AI/ML", "NLP", "Voice AI", "CRM"],
    category: "chat-bots",
  },
  {
    id: 8,
    title: "Location Intelligence Platform",
    description: "Our location intelligence platform leverages Google Maps to revolutionize how businesses manage physical operations. Visualize assets, optimize routes, and analyze geospatial data through an intuitive dashboard. Track fleets in real-time, reduce delivery times with AI-powered routing, and identify high-potential service areas using heatmaps. Seamless integration with existing CRM/ERP systems turns location data into actionable insights.",
    technologies: ["Google Maps", "Geospatial", "AI Routing", "CRM/ERP"],
    category: "location-intelligence",
  },
];

const categories: Category[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    icon: <FaHeart />,
    color: "#10b981",
    count: projects.filter(p => p.category === "healthcare").length,
  },
  {
    id: "finance",
    name: "Finance",
    icon: <FaChartLine />,
    color: "#f59e0b",
    count: projects.filter(p => p.category === "finance").length,
  },
  {
    id: "stock-market",
    name: "Stock Market",
    icon: <FaChartLine />,
    color: "#ef4444",
    count: projects.filter(p => p.category === "stock-market").length,
  },
  {
    id: "e-commerce",
    name: "e-commerce",
    icon: <FaShoppingCart />,
    color: "#8b5cf6",
    count: projects.filter(p => p.category === "e-commerce").length,
  },
  {
    id: "gaming",
    name: "Gaming",
    icon: <FaGamepad />,
    color: "#06b6d4",
    count: projects.filter(p => p.category === "gaming").length,
  },
  {
    id: "ed-tech",
    name: "Ed-Tech",
    icon: <FaGraduationCap />,
    color: "#4f7df3",
    count: projects.filter(p => p.category === "ed-tech").length,
  },
  {
    id: "chat-bots",
    name: "Chat & Call Bots",
    icon: <FaComments />,
    color: "#f97316",
    count: projects.filter(p => p.category === "chat-bots").length,
  },
  {
    id: "location-intelligence",
    name: "Location Intelligence",
    icon: <FaChartLine />,
    color: "#ec4899",
    count: projects.filter(p => p.category === "location-intelligence").length,
  },
];

const getTechIcon = (tech: string) => {
  const iconMap: { [key: string]: React.ReactNode } = {
    "Python": <FaPython className="text-[#3776AB]" />,
    "React": <FaReact className="text-[#61DAFB]" />,
    "Node.js": <FaNodeJs className="text-[#339933]" />,
    "Django": <SiDjango className="text-[#092E20]" />,
    "PostgreSQL": <SiPostgresql className="text-[#336791]" />,
    "MongoDB": <SiMongodb className="text-[#47A248]" />,
    "TensorFlow": <SiTensorflow className="text-[#FF6F00]" />,
    "Flask": <SiFlask className="text-[#000000]" />,
  };
  return iconMap[tech] || <span className="text-[#94a3b8]">{tech}</span>;
};

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("healthcare");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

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

  const tabVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const projectVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.95,
      transition: {
        duration: 0.3,
      },
    },
  };

  const filteredProjects = projects.filter(project => project.category === activeCategory);
  const activeTab = categories.find(cat => cat.id === activeCategory);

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
          className="flex items-center justify-between mb-12"
          variants={headingVariants}
        >
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <HiSparkles className="text-[#4f7df3] text-2xl" />
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Recent 
                <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                  Project
                </span>
              </h2>
            </div>
            <p className="text-[#94a3b8] text-lg max-w-2xl">
              Explore our comprehensive portfolio of innovative solutions across healthcare, finance, gaming, and more. Each project showcases our commitment to delivering cutting-edge technology that transforms businesses and enhances user experiences.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full mt-4"></div>
          </div>
          
          {/* See More Button */}
          <motion.div
            className="hidden md:block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button className="group relative px-6 py-3 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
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
            </button>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Category Tabs - Left Sidebar */}
          <motion.div 
            className="lg:col-span-3 space-y-2"
            variants={tabVariants}
          >
            {categories.map((category, index) => {
              const isActive = activeCategory === category.id;
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 group relative overflow-hidden ${
                    isActive 
                      ? 'bg-gradient-to-r from-[#252a3a] to-[#1e293b] border-[#4f7df3] shadow-lg' 
                      : 'bg-[#252a3a] border-[#334155] hover:border-[#4f7df3] hover:bg-[#1e293b]'
                  }`}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#4f7df3] to-[#8b5cf6] rounded-r"
                      layoutId="activeTab"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  <div className="flex items-center gap-3 relative z-10">
                    <div 
                      className={`p-2 rounded-lg transition-all duration-300 ${
                        isActive ? 'shadow-lg' : 'group-hover:scale-110'
                      }`}
                      style={{
                        backgroundColor: isActive ? `${category.color}20` : `${category.color}10`,
                        color: category.color,
                      }}
                    >
                      {category.icon}
                    </div>
                    <div className="flex-1">
                      <span className={`font-medium transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-[#94a3b8] group-hover:text-white'
                      }`}>
                        {category.name}
                      </span>
                    </div>
                  </div>
                  
                  {/* Hover glow effect */}
                  <div 
                    className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
                      isActive ? 'opacity-20' : ''
                    }`}
                    style={{
                      boxShadow: `0 0 20px ${category.color}15`,
                    }}
                  />
                </motion.button>
              );
            })}
          </motion.div>

          {/* Projects Content - Right Side */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                className="space-y-6"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    variants={projectVariants}
                    className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-6 border border-[#334155] hover:border-opacity-50 transition-all duration-300 group relative overflow-hidden"
                    style={{
                      borderColor: hoveredProject === project.id ? `${activeTab?.color}50` : undefined,
                    }}
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    whileHover={{
                      scale: 1.02,
                      y: -5,
                      transition: { duration: 0.3 },
                    }}
                  >
                    {/* Background gradient effect */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${activeTab?.color}20, transparent)`,
                      }}
                    />
                    
                    {/* Project number and external link */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <span 
                          className="text-2xl font-bold opacity-60"
                          style={{ color: activeTab?.color }}
                        >
                          {index + 1}.
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#4f7df3] transition-colors duration-300">
                          {project.title}
                        </h3>
                      </div>
                      <motion.button
                        className="p-2 rounded-full bg-[#1e293b] border border-[#334155] hover:border-[#4f7df3] transition-all duration-300 group/btn"
                        whileHover={{ scale: 1.1, rotate: 45 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <HiArrowTopRightOnSquare className="text-[#94a3b8] group-hover/btn:text-[#4f7df3] transition-colors duration-300" />
                      </motion.button>
                    </div>
                    
                    {/* Project description */}
                    <p className="text-[#94a3b8] text-base leading-relaxed mb-6 group-hover:text-[#cbd5e1] transition-colors duration-300">
                      {project.description}
                    </p>
                    
                    {/* Technologies */}
                    <div className="space-y-2">
                      <span 
                        className="text-sm font-medium"
                        style={{ color: activeTab?.color }}
                      >
                        Technologies :
                      </span>
                      <div className="flex flex-wrap gap-3">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.div
                            key={tech}
                            className="flex items-center gap-2 px-3 py-1.5 bg-[#1e293b] rounded-full border border-[#334155] hover:border-[#4f7df3] transition-all duration-300 group/tech"
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: techIndex * 0.05 }}
                          >
                            <span className="text-sm group-hover/tech:scale-110 transition-transform duration-300">
                              {getTechIcon(tech)}
                            </span>
                            <span className="text-sm text-[#94a3b8] group-hover/tech:text-white transition-colors duration-300">
                              {tech}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Featured badge */}
                    {project.featured && (
                      <motion.div
                        className="absolute top-4 right-4 px-2 py-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full text-xs font-medium text-white"
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                      >
                        Featured
                      </motion.div>
                    )}
                    
                    {/* Hover glow effect */}
                    <div 
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        boxShadow: `0 0 30px ${activeTab?.color}15`,
                      }}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        {/* Mobile See More Button */}
        <motion.div 
          className="text-center mt-12 md:hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <button className="group relative px-8 py-4 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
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
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;