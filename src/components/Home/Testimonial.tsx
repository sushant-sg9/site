import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  description: string;
  rating: number;
  avatar: string;
  bgColor: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechStart Inc.",
    description: "Codixly transformed our business with their innovative AI solutions. Their team's expertise in machine learning helped us automate our processes and increase efficiency by 300%. The results exceeded our expectations!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    bgColor: "#4f7df3",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO",
    company: "Digital Dynamics",
    description: "Working with Codixly was a game-changer. Their full-stack development team delivered a robust SaaS platform that scaled seamlessly with our growing user base. Professional, reliable, and innovative!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    bgColor: "#8b5cf6",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Founder",
    company: "InnovateLab",
    description: "The mobile app Codixly developed for us has been a tremendous success. Their attention to detail, user experience design, and cross-platform expertise resulted in an app that our customers absolutely love.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    bgColor: "#06b6d4",
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Product Manager",
    company: "NextGen Solutions",
    description: "Codixly's AI chatbot solution revolutionized our customer service. The intelligent automation reduced response times by 80% while maintaining high customer satisfaction. Truly impressive technology!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    bgColor: "#10b981",
  },
  {
    id: 5,
    name: "Lisa Wang",
    role: "Director of Operations",
    company: "Global Enterprises",
    description: "The Laravel-based enterprise platform Codixly built for us handles millions of transactions daily without any issues. Their code quality and system architecture are exceptional. Highly recommended!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    bgColor: "#f59e0b",
  },
  {
    id: 6,
    name: "James Wilson",
    role: "VP of Technology",
    company: "CloudTech Solutions",
    description: "Codixly's cloud infrastructure expertise helped us migrate our entire system seamlessly. Their DevOps team ensured zero downtime during the transition. Outstanding technical knowledge and project management!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    bgColor: "#ef4444",
  },
  {
    id: 7,
    name: "Maria Garcia",
    role: "Marketing Director",
    company: "BrandBoost Agency",
    description: "The e-commerce platform Codixly built for our client increased their online sales by 400%. The user interface is intuitive, the backend is robust, and the analytics dashboard provides incredible insights.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face",
    bgColor: "#8b5cf6",
  },
  {
    id: 8,
    name: "Robert Kim",
    role: "Startup Founder",
    company: "FinTech Innovations",
    description: "From MVP to full-scale application, Codixly supported our journey every step of the way. Their blockchain expertise and security-first approach gave us the confidence to handle sensitive financial data.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face",
    bgColor: "#06b6d4",
  },
  {
    id: 9,
    name: "Amanda Foster",
    role: "Operations Manager",
    company: "HealthCare Plus",
    description: "Codixly's healthcare management system streamlined our patient data processing and appointment scheduling. The HIPAA-compliant solution they delivered exceeded all our regulatory requirements.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
    bgColor: "#10b981",
  },
  {
    id: 10,
    name: "Thomas Anderson",
    role: "Chief Innovation Officer",
    company: "Future Systems Corp",
    description: "The IoT solution Codixly developed connects all our manufacturing equipment seamlessly. Real-time monitoring and predictive maintenance have reduced our operational costs by 35%.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
    bgColor: "#f59e0b",
  },
];

const Testimonial: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 2500); // Changed to 2.5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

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

  const carouselVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        delay: 0.3,
      },
    },
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const getCardPosition = (index: number) => {
    const diff = index - currentIndex;
    const totalCards = testimonials.length;
    
    if (diff === 0) return 0; // Center card
    if (diff === 1 || diff === -(totalCards - 1)) return 1; // Right card
    if (diff === -1 || diff === totalCards - 1) return -1; // Left card
    return diff > 0 ? 2 : -2; // Far cards
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar
        key={i}
        className={`text-sm ${
          i < rating ? "text-yellow-400" : "text-gray-600"
        }`}
      />
    ));
  };

  return (
    <motion.section 
      className="bg-[#1a1d29] text-white py-20 px-6 md:px-16 lg:px-24 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          variants={headingVariants}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <HiSparkles className="text-[#4f7df3] text-2xl" />
            <h2 className="text-4xl md:text-5xl font-bold">
              Client 
              <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                Testimonials
              </span>
            </h2>
            <HiSparkles className="text-[#8b5cf6] text-2xl" />
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] mx-auto rounded-full mb-6"></div>
          <p className="text-[#94a3b8] text-lg max-w-2xl mx-auto">
            Hear what our clients say about their transformative experiences with Codixly's innovative solutions.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <motion.div 
          className="relative"
          variants={carouselVariants}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="flex justify-center items-center min-h-[450px] relative">
            {testimonials.map((testimonial, index) => {
              const position = getCardPosition(index);
              const isCenter = position === 0;
              const isVisible = Math.abs(position) <= 1;
              
              if (!isVisible) return null;

              return (
                <motion.div
                  key={testimonial.id}
                  className={`absolute w-full max-w-sm lg:max-w-md transition-all duration-500 ease-in-out ${
                    isCenter ? 'z-20' : 'z-10'
                  }`}
                  animate={{
                    x: position * 250,
                    scale: isCenter ? 0.85 : 0.65, // Reduced center card size and side cards more
                    opacity: isCenter ? 1 : 0.3, // 70% hidden (30% visible)
                    filter: isCenter ? 'blur(0px)' : 'blur(3px)', // Increased blur
                  }}
                  transition={{
                    duration: 0.5, // Faster transition
                    ease: "easeInOut",
                  }}
                >
                  <div 
                    className={`relative bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-3xl p-6 shadow-2xl border transition-all duration-500 overflow-hidden ${
                      isCenter ? 'border-opacity-50 shadow-2xl' : 'border-opacity-20'
                    }`}
                    style={{
                      borderColor: isCenter ? testimonial.bgColor : '#334155',
                      boxShadow: isCenter ? `0 25px 50px -12px ${testimonial.bgColor}20` : '0 10px 25px -3px rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    {/* Background Gradient */}
                    <div 
                      className="absolute inset-0 opacity-5 transition-opacity duration-700"
                      style={{
                        background: `linear-gradient(135deg, ${testimonial.bgColor}20, transparent)`,
                        opacity: isCenter ? 0.1 : 0.05,
                      }}
                    ></div>
                    
                    {/* Quote Icon */}
                    <div className="relative z-10">
                      <div 
                        className="inline-flex p-3 rounded-full mb-6 transition-all duration-700"
                        style={{
                          background: `linear-gradient(135deg, ${testimonial.bgColor}20, ${testimonial.bgColor}10)`,
                          border: `1px solid ${testimonial.bgColor}30`,
                        }}
                      >
                        <FaQuoteLeft 
                          className="text-2xl transition-colors duration-700" 
                          style={{ color: testimonial.bgColor }}
                        />
                      </div>
                      
                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-6">
                        {renderStars(testimonial.rating)}
                        <span className="text-[#94a3b8] text-sm ml-2">({testimonial.rating}.0)</span>
                      </div>
                      
                      {/* Description */}
                      <p className="text-[#cbd5e1] text-lg leading-relaxed mb-8 font-medium">
                        "{testimonial.description}"
                      </p>
                      
                      {/* Client Info */}
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="w-16 h-16 rounded-full object-cover border-2 transition-all duration-700"
                            style={{ borderColor: testimonial.bgColor }}
                          />
                          <div 
                            className="absolute inset-0 rounded-full transition-all duration-700"
                            style={{
                              boxShadow: isCenter ? `0 0 20px ${testimonial.bgColor}40` : 'none',
                            }}
                          ></div>
                        </div>
                        <div>
                          <h4 
                            className="font-bold text-lg transition-colors duration-700"
                            style={{ color: isCenter ? testimonial.bgColor : '#ffffff' }}
                          >
                            {testimonial.name}
                          </h4>
                          <p className="text-[#94a3b8] text-sm">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4 mt-12">
            <motion.button
              onClick={handlePrevious}
              className="group p-3 bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-full border border-[#334155] hover:border-[#4f7df3] transition-all duration-300 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaChevronLeft className="text-[#94a3b8] group-hover:text-[#4f7df3] transition-colors duration-300" />
            </motion.button>
            
            {/* Dots Indicator */}
            <div className="flex items-center gap-2 mx-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setIsAutoPlaying(false);
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] scale-125'
                      : 'bg-[#334155] hover:bg-[#4f7df3]'
                  }`}
                />
              ))}
            </div>
            
            <motion.button
              onClick={handleNext}
              className="group p-3 bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-full border border-[#334155] hover:border-[#4f7df3] transition-all duration-300 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaChevronRight className="text-[#94a3b8] group-hover:text-[#4f7df3] transition-colors duration-300" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Testimonial;