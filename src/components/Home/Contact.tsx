import React, { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaClock,
  FaPaperPlane,
  FaUser,
  FaBuilding,
  FaComments
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

type FormData = {
  name: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
  service: string;
};

type ContactInfo = {
  icon: React.ReactNode;
  title: string;
  details: string[];
  color: string;
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
    service: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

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
        duration: 0.6,
      },
    },
  };

  const contactInfo: ContactInfo[] = [
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: "Email Us",
      details: ["connect@codixlysolutions.in", "support@codixlysolutions.in"],
      color: "#4f7df3",
    },
    {
      icon: <FaPhone className="text-2xl" />,
      title: "Call Us",
      details: ["+91 863 017 2681", "Mon - Fri: 9AM - 6PM IST"],
      color: "#8b5cf6",
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl" />,
      title: "Visit Us",
      details: ["Ahmedabad, Gujarat", "India - 380001"],
      color: "#06b6d4",
    },
    {
      icon: <FaClock className="text-2xl" />,
      title: "Working Hours",
      details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM"],
      color: "#10b981",
    },
  ];

  const services = [
    "AI & Machine Learning",
    "Web Development",
    "Mobile App Development",
    "SaaS Solutions",
    "Cloud Services",
    "Consulting",
    "Other",
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        subject: "",
        message: "",
        service: "",
      });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  return (
    <motion.section 
      className="bg-[#1a1d29] text-white py-20 px-6 md:px-16 lg:px-24 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#252a3a]/20 via-transparent to-[#4f7df3]/5"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-[#4f7df3] rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-32 left-16 w-2 h-2 bg-[#8b5cf6] rounded-full opacity-40 animate-pulse"></div>
      <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-[#06b6d4] rounded-full opacity-25 animate-pulse"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          variants={headingVariants}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <HiSparkles className="text-[#4f7df3] text-2xl" />
            <h2 className="text-4xl md:text-5xl font-bold">
              Get In 
              <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                Touch
              </span>
            </h2>
            <HiSparkles className="text-[#8b5cf6] text-2xl" />
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] mx-auto rounded-full mb-6"></div>
          <p className="text-[#94a3b8] text-lg max-w-3xl mx-auto">
            Ready to transform your business with cutting-edge technology? Let's discuss your project and create something amazing together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <motion.div 
            className="lg:col-span-1 space-y-8"
            variants={cardVariants}
          >
            <div className="bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <motion.div
                    key={info.title}
                    className="group flex items-start gap-4 p-4 rounded-xl hover:bg-[#252a3a]/50 transition-all duration-300"
                    whileHover={{ x: 4 }}
                  >
                    <div 
                      className="p-3 rounded-xl shadow-lg transition-all duration-300 group-hover:shadow-xl"
                      style={{
                        background: `linear-gradient(135deg, ${info.color}20, ${info.color}10)`,
                        border: `1px solid ${info.color}30`,
                      }}
                    >
                      <div style={{ color: info.color }}>
                        {info.icon}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{info.title}</h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-[#94a3b8] text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Response Promise */}
            <motion.div 
              className="bg-gradient-to-br from-[#4f7df3]/10 to-[#8b5cf6]/10 rounded-2xl p-6 border border-[#4f7df3]/30"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-lg">
                  <FaClock className="text-white" />
                </div>
                <h4 className="font-semibold text-white">Quick Response</h4>
              </div>
              <p className="text-[#94a3b8] text-sm">
                We typically respond within 2-4 hours during business hours. For urgent matters, please call us directly.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="lg:col-span-2"
            variants={cardVariants}
          >
            <div className="bg-gradient-to-br from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      <FaUser className="inline mr-2 text-[#4f7df3]" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#1e293b] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3]/20 transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      <FaEnvelope className="inline mr-2 text-[#4f7df3]" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#1e293b] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3]/20 transition-all duration-300"
                      placeholder="Enter your email address"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      <FaBuilding className="inline mr-2 text-[#4f7df3]" />
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#1e293b] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3]/20 transition-all duration-300"
                      placeholder="Enter your company name"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      <FaPhone className="inline mr-2 text-[#4f7df3]" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#1e293b] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3]/20 transition-all duration-300"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                {/* Service Interest */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    <FaComments className="inline mr-2 text-[#4f7df3]" />
                    Service of Interest
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#1e293b] border border-[#334155] rounded-xl text-white focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3]/20 transition-all duration-300"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-[#1e293b] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3]/20 transition-all duration-300"
                    placeholder="Enter the subject of your inquiry"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-[#1e293b] border border-[#334155] rounded-xl text-white placeholder-[#64748b] focus:border-[#4f7df3] focus:ring-2 focus:ring-[#4f7df3]/20 transition-all duration-300 resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-8 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3 ${
                    isSubmitting
                      ? 'bg-[#334155] cursor-not-allowed'
                      : 'bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] hover:shadow-xl hover:shadow-[#4f7df3]/25'
                  }`}
                  whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-lg" />
                      Send Message
                    </>
                  )}
                </motion.button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div 
                    className="p-4 bg-[#10b981]/20 border border-[#10b981]/30 rounded-xl text-[#10b981] text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ✓ Message sent successfully! We'll get back to you soon.
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div 
                    className="p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ✗ Something went wrong. Please try again or contact us directly.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;