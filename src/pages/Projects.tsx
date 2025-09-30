import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import { 
  HiSparkles, 
  HiArrowTopRightOnSquare, 
  HiCog6Tooth,
  HiShoppingBag,
  HiChatBubbleBottomCenter,
  HiHeart,
  HiChartBar,
  HiPuzzlePiece
} from "react-icons/hi2";
import { 
  FaPython,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaMobile
} from "react-icons/fa";
import { 
  SiDjango, 
  SiPostgresql, 
  SiMongodb, 
  SiTensorflow, 
  SiFlask,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiAmazon,
  SiDocker,
  SiKubernetes
} from "react-icons/si";
import Navbar from "../components/Home/Navbar";
import Footer from "../components/Home/Footer";

type Project = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  features: string[];
  outcomes: string[];
  link?: string;
  featured?: boolean;
};

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Enterprise Resource Planning System",
    description: "A comprehensive ERP solution that streamlines business operations across multiple departments. Our system integrates inventory management, financial tracking, human resources, and customer relationship management into a unified platform.",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    category: "enterprise",
    features: [
      "Real-time inventory tracking and management",
      "Automated financial reporting and analytics",
      "Multi-department workflow automation",
      "Advanced user role and permission management",
      "Integration with third-party accounting systems"
    ],
    outcomes: [
      "Reduced operational costs by 35%",
      "Improved data accuracy by 90%",
      "Streamlined processes across 5 departments",
      "Enhanced decision-making with real-time insights"
    ],
    link: "#",
    featured: true
  },
  {
    id: 2,
    title: "AI-Powered E-commerce Platform",
    description: "An intelligent e-commerce solution featuring personalized product recommendations, automated inventory management, and advanced analytics. Built with modern technologies to deliver exceptional user experience and business insights.",
    technologies: ["Next.js", "Python", "TensorFlow", "MongoDB", "Kubernetes"],
    category: "ecommerce",
    features: [
      "AI-driven product recommendation engine",
      "Dynamic pricing optimization",
      "Advanced search with natural language processing",
      "Real-time inventory synchronization",
      "Comprehensive analytics dashboard"
    ],
    outcomes: [
      "Increased conversion rates by 45%",
      "Boosted average order value by 30%",
      "Reduced cart abandonment by 25%",
      "Improved customer satisfaction scores"
    ],
    link: "#",
    featured: true
  },
  {
    id: 3,
    title: "Healthcare Management SaaS",
    description: "A cloud-based healthcare management system that digitizes patient records, streamlines appointment scheduling, and provides telemedicine capabilities. Designed with HIPAA compliance and security at its core.",
    technologies: ["Django", "React", "PostgreSQL", "AWS", "Docker"],
    category: "healthcare",
    features: [
      "Electronic health records (EHR) management",
      "Telemedicine video consultation platform",
      "Automated appointment scheduling system",
      "Prescription management and tracking",
      "HIPAA-compliant data encryption"
    ],
    outcomes: [
      "Reduced patient wait times by 40%",
      "Improved appointment scheduling efficiency by 60%",
      "Enhanced patient data security and compliance",
      "Streamlined communication between healthcare providers"
    ],
    link: "#",
    featured: true
  },
  {
    id: 4,
    title: "Financial Planning Mobile App",
    description: "A comprehensive mobile application for personal financial management, featuring budget tracking, investment portfolio analysis, and AI-powered financial advice. Designed to help users achieve their financial goals.",
    technologies: ["React Native", "Node.js", "MongoDB", "TensorFlow", "AWS"],
    category: "finance",
    features: [
      "Automated expense categorization and tracking",
      "Investment portfolio analysis and recommendations",
      "Goal-based savings planning",
      "Credit score monitoring and improvement tips",
      "Secure bank account integration"
    ],
    outcomes: [
      "Helped users save an average of $2,500 annually",
      "Improved financial literacy scores by 50%",
      "Increased user engagement by 70%",
      "Achieved 4.8-star rating on app stores"
    ],
    link: "#",
    featured: true
  },
  {
    id: 5,
    title: "AI Chatbot for Customer Support",
    description: "An intelligent customer support chatbot that handles complex queries, provides instant responses, and seamlessly escalates to human agents when needed. Integrated with multiple communication channels.",
    technologies: ["Python", "Flask", "NLP", "MongoDB", "AWS"],
    category: "ai",
    features: [
      "Natural language processing for query understanding",
      "Multi-channel integration (web, mobile, social)",
      "Intelligent escalation to human agents",
      "Sentiment analysis and customer satisfaction tracking",
      "Automated knowledge base updates"
    ],
    outcomes: [
      "Reduced customer support costs by 50%",
      "Improved response time from hours to seconds",
      "Achieved 85% query resolution rate",
      "Enhanced customer satisfaction by 40%"
    ],
    link: "#",
    featured: true
  },
  {
    id: 6,
    title: "AI Chatbot for Automated Telephone",
    description: "An advanced telephone automation system powered by AI that handles incoming calls, provides information, schedules appointments, and routes calls intelligently. Features natural voice recognition and synthesis.",
    technologies: ["Python", "TensorFlow", "Speech API", "Flask", "PostgreSQL"],
    category: "ai",
    features: [
      "Advanced speech recognition and synthesis",
      "Intelligent call routing and escalation",
      "Automated appointment scheduling",
      "Multi-language support",
      "Real-time call analytics and reporting"
    ],
    outcomes: [
      "Reduced call handling time by 60%",
      "Improved call resolution rate by 45%",
      "Enhanced customer experience with 24/7 availability",
      "Decreased operational costs by 40%"
    ],
    link: "#",
    featured: true
  }
];

const categories: Category[] = [
  {
    id: "all",
    name: "All Projects",
    icon: <HiSparkles />,
    color: "#4f7df3",
    gradient: "from-blue-500 to-purple-600"
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: <HiCog6Tooth />,
    color: "#10b981",
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    icon: <HiShoppingBag />,
    color: "#f59e0b",
    gradient: "from-amber-500 to-orange-600"
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: <HiHeart />,
    color: "#ef4444",
    gradient: "from-red-500 to-pink-600"
  },
  {
    id: "finance",
    name: "Finance",
    icon: <HiChartBar />,
    color: "#8b5cf6",
    gradient: "from-purple-500 to-indigo-600"
  },
  {
    id: "ai",
    name: "AI & Automation",
    icon: <HiPuzzlePiece />,
    color: "#06b6d4",
    gradient: "from-cyan-500 to-blue-600"
  }
];

const getTechIcon = (tech: string) => {
  const iconMap: { [key: string]: React.ReactNode } = {
    "Python": <FaPython className="text-yellow-400" />,
    "React": <FaReact className="text-blue-400" />,
    "Node.js": <FaNodeJs className="text-green-400" />,
    "Django": <SiDjango className="text-green-600" />,
    "PostgreSQL": <SiPostgresql className="text-blue-600" />,
    "MongoDB": <SiMongodb className="text-green-500" />,
    "TensorFlow": <SiTensorflow className="text-orange-500" />,
    "Flask": <SiFlask className="text-gray-300" />,
    "Next.js": <SiNextdotjs className="text-white" />,
    "TypeScript": <SiTypescript className="text-blue-500" />,
    "Tailwind": <SiTailwindcss className="text-cyan-400" />,
    "AWS": <SiAmazon className="text-orange-400" />,
    "Docker": <SiDocker className="text-blue-500" />,
    "Kubernetes": <SiKubernetes className="text-blue-600" />,
    "React Native": <FaMobile className="text-blue-400" />,
    "NLP": <HiChatBubbleBottomCenter className="text-purple-400" />,
    "Speech API": <HiChatBubbleBottomCenter className="text-green-400" />
  };
  return iconMap[tech] || <FaDatabase className="text-gray-400" />;
};

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filteredProjects, setFilteredProjects] = useState(projects);

  useEffect(() => {
    if (selectedCategory === "all") {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === selectedCategory));
    }
  }, [selectedCategory]);

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const heroVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1d29] text-white">
      <Navbar />
      
      {/* Hero Section - Success Stories */}
      <motion.section 
        className="pt-24 pb-16 px-6"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="flex items-center space-x-2 text-[#4f7df3]">
                <HiSparkles className="w-6 h-6" />
                <span className="text-sm font-medium uppercase tracking-wider">Portfolio</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Our <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">Success Stories</span>
              </h1>
              
              <p className="text-lg text-[#94a3b8] leading-relaxed max-w-xl">
                Discover how we've transformed businesses across industries with innovative technology solutions. 
                Each project represents our commitment to excellence and our ability to deliver results that matter.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center space-x-2 bg-[#252a3a] px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-[#94a3b8]">50+ Projects Delivered</span>
                </div>
                <div className="flex items-center space-x-2 bg-[#252a3a] px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-[#94a3b8]">100% Client Satisfaction</span>
                </div>
              </div>
            </motion.div>
            
            {/* Right Image */}
            <motion.div 
              variants={heroVariants}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Team collaboration" 
                  className="w-full h-64 object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d29]/80 via-transparent to-transparent rounded-xl"></div>
                
                {/* Floating Elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] p-4 rounded-xl shadow-lg"
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <HiSparkles className="w-6 h-6 text-white" />
                </motion.div>
                
                <motion.div 
                  className="absolute -bottom-4 -left-4 bg-gradient-to-r from-[#10b981] to-[#06b6d4] p-3 rounded-lg shadow-lg"
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <HiCog6Tooth className="w-5 h-5 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Category Filter */}
      <motion.section 
        className="px-6 pb-8"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    isActive 
                      ? `bg-gradient-to-r ${category.gradient} text-white shadow-lg` 
                      : 'bg-[#252a3a] text-[#94a3b8] hover:bg-[#334155] hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className={isActive ? 'text-white' : ''}>{category.icon}</span>
                  <span>{category.name}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Projects Grid */}
      <motion.section 
        className="px-6 pb-20"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-[#94a3b8] max-w-2xl mx-auto">
              Explore our portfolio of successful projects that have transformed businesses and delivered exceptional results.
            </p>
          </motion.div>
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedCategory}
              className="grid md:grid-cols-2 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {filteredProjects.map((project) => {
                const category = categories.find(cat => cat.id === project.category);
                return (
                  <motion.div
                    key={project.id}
                    variants={itemVariants}
                    className="bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group"
                    whileHover={{ y: -5 }}
                  >
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${category?.gradient} shadow-lg`}>
                          {category?.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-[#4f7df3] transition-colors">
                            {project.title}
                          </h3>
                          <span className="text-sm text-[#94a3b8] capitalize">{project.category}</span>
                        </div>
                      </div>
                      {project.link && (
                        <motion.a
                          href={project.link}
                          className="p-2 bg-[#334155] rounded-lg hover:bg-[#4f7df3] transition-colors group"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <HiArrowTopRightOnSquare className="w-5 h-5 text-[#94a3b8] group-hover:text-white" />
                        </motion.a>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-[#94a3b8] mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-white mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <div 
                            key={index}
                            className="flex items-center space-x-2 bg-[#1a1d29] px-3 py-1.5 rounded-full text-sm"
                          >
                            {getTechIcon(tech)}
                            <span className="text-[#94a3b8]">{tech}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-white mb-3">Key Features</h4>
                      <ul className="space-y-2">
                        {project.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="flex items-start space-x-2 text-sm text-[#94a3b8]">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category?.gradient} mt-2 flex-shrink-0`}></div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Outcomes */}
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-3">Project Outcomes</h4>
                      <ul className="space-y-2">
                        {project.outcomes.slice(0, 2).map((outcome, index) => (
                          <li key={index} className="flex items-start space-x-2 text-sm text-[#94a3b8]">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0"></div>
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default Projects;