import React from 'react'
import { motion } from 'framer-motion'

const Customers = () => {
  // Company logos data
  const companies = [
    {
      name: 'Stripe',
      logo: '/api/placeholder/120/40',
      color: '#635bff'
    },
    {
      name: 'Payoneer',
      logo: '/api/placeholder/120/40',
      color: '#ff4800'
    },
    {
      name: 'Visa',
      logo: '/api/placeholder/120/40',
      color: '#1a1f71'
    },
    {
      name: 'Mastercard',
      logo: '/api/placeholder/120/40',
      color: '#eb001b'
    },
    {
      name: 'Cash App',
      logo: '/api/placeholder/120/40',
      color: '#00d632'
    },
    {
      name: 'Bitcoin',
      logo: '/api/placeholder/120/40',
      color: '#f7931a'
    },
    {
      name: 'BitPay',
      logo: '/api/placeholder/120/40',
      color: '#1e88e5'
    },
    {
      name: 'Gumroad',
      logo: '/api/placeholder/120/40',
      color: '#ff90e8'
    }
  ]

  // Duplicate the array for seamless infinite scroll
  const duplicatedCompanies = [...companies, ...companies]

  return (
    <section className="py-16 bg-[#1a1d29] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            Satisfied{' '}
            <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">
              customers
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-[#94a3b8] text-lg max-w-2xl mx-auto"
          >
            Welcome back! Please log in to access your account.
          </motion.p>
        </div>

        {/* Animated Logo Carousel */}
        <div className="relative">
          {/* Gradient overlays for smooth fade effect */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#1a1d29] to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#1a1d29] to-transparent z-10"></div>
          
          {/* Logo container */}
          <div className="flex overflow-hidden">
            <motion.div 
              className="flex space-x-8 md:space-x-12 lg:space-x-16"
              animate={{
                x: ["-50%", "0%"]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear"
                }
              }}
            >
              {duplicatedCompanies.map((company, index) => (
                <motion.div
                  key={`${company.name}-${index}`}
                  className="flex-shrink-0 group cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="relative">
                    {/* Logo background with company color */}
                    <div 
                      className="w-32 h-16 md:w-40 md:h-20 lg:w-48 lg:h-24 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${company.color}15, ${company.color}25)`,
                        border: `1px solid ${company.color}30`
                      }}
                    >
                      {/* Company name as text logo */}
                      <span 
                        className="font-bold text-lg md:text-xl lg:text-2xl transition-all duration-300 group-hover:scale-110"
                        style={{ color: company.color }}
                      >
                        {company.name}
                      </span>
                    </div>
                    
                    {/* Hover glow effect */}
                    <div 
                      className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"
                      style={{ backgroundColor: company.color }}
                    ></div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats or additional info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">
              500+
            </div>
            <div className="text-[#94a3b8] text-sm md:text-base">Happy Clients</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#06b6d4] to-[#8b5cf6] bg-clip-text text-transparent">
              98%
            </div>
            <div className="text-[#94a3b8] text-sm md:text-base">Satisfaction Rate</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#10b981] to-[#06b6d4] bg-clip-text text-transparent">
              24/7
            </div>
            <div className="text-[#94a3b8] text-sm md:text-base">Support</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#8b5cf6] to-[#4f7df3] bg-clip-text text-transparent">
              5+
            </div>
            <div className="text-[#94a3b8] text-sm md:text-base">Years Experience</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Customers