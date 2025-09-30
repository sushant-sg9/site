import { motion } from 'framer-motion'
import Navbar from '../components/Home/Navbar'
import Footer from '../components/Home/Footer'
import { FaCode, FaBuilding, FaMobile, FaRobot, FaBrain, FaGlobe } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi2'

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Software Development',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      icon: FaCode,
      tags: ['React', 'Node', '.NET', 'Laravel'],
      description: 'We develop high-performance software solutions using the latest technologies and design patterns. Our team creates scalable applications that grow with your business needs.',
      features: [
        'Build web-based .NET Core mobile web applications, and enterprise-grade solutions',
        'Develop responsive web applications using React, Angular, and Vue.js',
        'Enterprise-grade software solutions, web design, and cutting-edge business systems'
      ]
    },
    {
      id: 2,
      title: 'SaaS Solutions',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      icon: FaBuilding,
      tags: ['Cloud', 'API', 'Python', '.NET', 'Laravel'],
      description: 'Our SaaS development is creating cloud-delivered web apps and web-based solutions. We provide end-to-end SaaS development services that scale with your business.',
      features: [
        'Focus on deliver future-ready platforms, subscription management, data analytics',
        'Automatic cloud-enabled by using microservices and serverless architecture',
        'Scalable, cloud-enabled by using microservices and serverless architecture'
      ]
    },
    {
      id: 3,
      title: 'Mobile App Development',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      icon: FaMobile,
      tags: ['React Native', 'Flutter', 'Android', 'iOS'],
      description: 'We create engaging mobile applications that bring your business closer to your customers. Our mobile solutions are designed for performance and user experience.',
      features: [
        'Native and cross-platform mobile applications for iOS and Android',
        'React Native and Flutter development for faster time-to-market',
        'Enterprise-grade mobile solutions with advanced security and performance'
      ]
    },
    {
      id: 4,
      title: 'AI Solutions',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      icon: FaBrain,
      tags: ['Machine Learning', 'AI', 'Data Analytics', 'OpenAI'],
      description: 'We unlock the power of Artificial Intelligence and Machine Learning to help businesses automate processes, gain insights, and make data-driven decisions.',
      features: [
        'Natural Language Processing and computer vision solutions',
        'Predictive analytics and machine learning model development',
        'AI-powered chatbots and virtual assistants for customer engagement'
      ]
    },
    {
      id: 5,
      title: 'AI Chatbots & AI Call Bots',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      icon: FaRobot,
      tags: ['OpenAI', 'NLP', 'Voice AI', 'Automation'],
      description: 'Our intelligent chatbots and voice bots provide 24/7 customer support, automate routine tasks, and enhance customer experience through natural conversations.',
      features: [
        'AI-powered chatbots with natural language understanding and contextual responses',
        'Voice-enabled call bots for automated customer service and lead generation',
        'Integration with existing CRM systems and business workflows for seamless automation'
      ]
    },
    {
      id: 6,
      title: 'Website Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      icon: FaGlobe,
      tags: ['React', 'Next.js', 'WordPress', 'SEO'],
      description: 'We create stunning, responsive websites that convert visitors into customers. Our web development services focus on performance, SEO, and user experience.',
      features: [
        'Modern responsive websites with cutting-edge design and user experience',
        'E-commerce platforms with secure payment integration and inventory management',
        'SEO-optimized websites with fast loading times and mobile-first approach'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-[#1a1d29]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-[#1a1d29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-6">
              <HiSparkles className="text-[#4f7df3] text-3xl mr-3" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                Our <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent">Services</span>
              </h1>
              <HiSparkles className="text-[#8b5cf6] text-3xl ml-3" />
            </div>
            <p className="text-[#94a3b8] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Comprehensive IT solutions tailored to fuel your digital transformation needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20 bg-[#1a1d29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-[#252a3a] rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                >
                  {/* Service Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#252a3a] via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <div className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] p-3 rounded-lg">
                        <IconComponent className="text-white text-xl" />
                      </div>
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className="p-6">
                    {/* Title and Tags */}
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#4f7df3] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.tags.map((tag, tagIndex) => (
                          <span 
                            key={tagIndex}
                            className="px-3 py-1 bg-gradient-to-r from-[#4f7df3]/20 to-[#8b5cf6]/20 text-[#4f7df3] text-sm rounded-full border border-[#4f7df3]/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-[#94a3b8] text-sm leading-relaxed">{feature}</p>
                        </div>
                      ))}
                    </div>

                    {/* Learn More Button */}
                    <div className="mt-6">
                      <button className="group/btn bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#4f7df3]/25 hover:scale-105">
                        Learn More
                        <span className="inline-block ml-2 transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-[#4f7df3]/10 to-[#8b5cf6]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-[#94a3b8] text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can help you achieve your digital transformation goals.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#4f7df3]/25"
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Services