import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCode, FaRobot, FaMobile, FaCloud, FaArrowRight, FaPlay, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const Hero: React.FC = () => {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const slides = [
    {
      id: 1,
      badge: 'AI-Powered Solutions',
      title: 'Transform Your Business with',
      highlight: 'Artificial Intelligence',
      subtitle: 'Leverage cutting-edge AI and machine learning to automate processes, gain insights, and drive innovation in your industry.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      icon: FaRobot,
      gradient: 'from-[#4f7df3] to-[#8b5cf6]',
      bgGradient: 'from-[#4f7df3]/10 to-[#8b5cf6]/10'
    },
    {
      id: 2,
      badge: 'Full-Stack Development',
      title: 'Build Scalable Applications with',
      highlight: 'Modern Technology',
      subtitle: 'Create robust web and mobile applications using React, Node.js, Python, and cloud technologies that scale with your business.',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      icon: FaCode,
      gradient: 'from-[#06b6d4] to-[#4f7df3]',
      bgGradient: 'from-[#06b6d4]/10 to-[#4f7df3]/10'
    },
    {
      id: 3,
      badge: 'Mobile Innovation',
      title: 'Reach Your Customers with',
      highlight: 'Mobile Excellence',
      subtitle: 'Develop native and cross-platform mobile apps that deliver exceptional user experiences across iOS and Android.',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      icon: FaMobile,
      gradient: 'from-[#10b981] to-[#06b6d4]',
      bgGradient: 'from-[#10b981]/10 to-[#06b6d4]/10'
    },
    {
      id: 4,
      badge: 'Cloud Solutions',
      title: 'Scale Infinitely with',
      highlight: 'Cloud Technology',
      subtitle: 'Deploy secure, scalable cloud infrastructure and SaaS solutions that grow with your business needs.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      icon: FaCloud,
      gradient: 'from-[#8b5cf6] to-[#ec4899]',
      bgGradient: 'from-[#8b5cf6]/10 to-[#ec4899]/10'
    }
  ]

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [isAutoPlaying, slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  const currentSlideData = slides[currentSlide]
  const IconComponent = currentSlideData.icon

  return (
    <section className="relative min-h-screen bg-[#1a1d29] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 bg-gradient-to-br ${currentSlideData.bgGradient} transition-all duration-1000`}></div>
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234f7df3' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-[#4f7df3]/20 to-[#8b5cf6]/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-r from-[#06b6d4]/20 to-[#10b981]/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-[#8b5cf6]/20 to-[#ec4899]/20 rounded-full blur-lg animate-pulse delay-2000"></div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="min-h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            {/* Left Content */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge with Icon */}
              <motion.div 
                key={`badge-${currentSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center space-x-3"
              >
                <div className={`p-2 rounded-lg bg-gradient-to-r ${currentSlideData.gradient}`}>
                  <IconComponent className="text-white text-sm" />
                </div>
                <span className={`text-sm font-semibold bg-gradient-to-r ${currentSlideData.gradient} bg-clip-text text-transparent`}>
                  {currentSlideData.badge}
                </span>
              </motion.div>

              {/* Main Heading */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`title-${currentSlide}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6 }}
                >
                  <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                    {currentSlideData.title}{' '}
                    <span className={`bg-gradient-to-r ${currentSlideData.gradient} bg-clip-text text-transparent`}>
                      {currentSlideData.highlight}
                    </span>
                  </h1>
                </motion.div>
              </AnimatePresence>

              {/* Subtitle */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`subtitle-${currentSlide}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-[#94a3b8] text-lg md:text-xl lg:text-2xl leading-relaxed max-w-2xl"
                >
                  {currentSlideData.subtitle}
                </motion.p>
              </AnimatePresence>

              {/* Action Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.button
                  onClick={() => navigate('/services')}
                  className={`group bg-gradient-to-r ${currentSlideData.gradient} text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>Explore Services</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>
                
                <motion.button
                  onClick={() => navigate('/contact-us')}
                  className="group border-2 border-[#334155] hover:border-[#4f7df3] text-white hover:text-[#4f7df3] px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:bg-[#4f7df3]/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="flex items-center justify-center space-x-2">
                    <FaPlay className="text-sm" />
                    <span>Get Started</span>
                  </span>
                </motion.button>
              </motion.div>

              {/* Slide Indicators */}
              <div className="flex items-center space-x-4 pt-8">
                <div className="flex space-x-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? `bg-gradient-to-r ${currentSlideData.gradient}` 
                          : 'bg-[#334155] hover:bg-[#4f7df3]'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-[#64748b] text-sm font-medium">
                  {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </div>
              </div>
            </motion.div>

            {/* Right Content - Image Slider */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <FaChevronLeft className="text-lg" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <FaChevronRight className="text-lg" />
                </button>

                {/* Image Container */}
                <div className="relative overflow-hidden rounded-3xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.8 }}
                      className="relative"
                    >
                      <img
                        src={currentSlideData.image}
                        alt={currentSlideData.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${currentSlideData.bgGradient} to-transparent`}></div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Decorative Elements */}
                <div className={`absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r ${currentSlideData.gradient} rounded-full blur-2xl opacity-60 animate-pulse`}></div>
                <div className={`absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r ${currentSlideData.gradient} rounded-full blur-3xl opacity-40 animate-pulse delay-1000`}></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-[#334155]/30">
        <motion.div
          className={`h-full bg-gradient-to-r ${currentSlideData.gradient}`}
          initial={{ width: '0%' }}
          animate={{ width: isAutoPlaying ? '100%' : '0%' }}
          transition={{ duration: 5, ease: 'linear' }}
          key={currentSlide}
        />
      </div>
    </section>
  )
}

export default Hero
