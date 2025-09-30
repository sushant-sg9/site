import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { HiSparkles, HiDocumentText, HiScale, HiUserGroup } from "react-icons/hi2";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGavel } from "react-icons/fa";
import Navbar from "../components/Home/Navbar";
import Footer from "../components/Home/Footer";

const Terms: React.FC = () => {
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

  const contentVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#1a1d29]">
      <Navbar />
      
      <motion.main 
        className="w-full bg-[#1a1d29] text-white py-20 px-6 md:px-16 lg:px-24"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        style={{
          backgroundColor: '#1a1d29',
          width: '100%',
        }}
      >
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            variants={headingVariants}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <HiDocumentText className="text-[#4f7df3] text-3xl" />
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                Terms & 
                <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                  Conditions
                </span>
              </h1>
            </div>
            <p className="text-[#94a3b8] text-lg max-w-3xl mx-auto leading-relaxed">
              These Terms & Conditions govern your use of the Codixly Solutions website, services, and digital products. By accessing or using our services, you agree to comply with these terms.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] mx-auto rounded-full mt-6"></div>
          </motion.div>

          {/* Terms & Conditions Content */}
          <div className="space-y-12">
            {/* Acceptance of Terms */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-xl shadow-lg">
                  <HiDocumentText className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Acceptance of Terms
                </h2>
              </div>
              <div className="text-[#94a3b8] leading-relaxed">
                <p>By using our website or services, you acknowledge that you have read, understood, and agreed to be bound by these Terms & Conditions. If you do not agree, please refrain from using our services.</p>
              </div>
            </motion.section>

            {/* Services Overview */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#06b6d4] to-[#8b5cf6] rounded-xl shadow-lg">
                  <HiSparkles className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Services Overview
                </h2>
              </div>
              <div className="text-[#94a3b8] leading-relaxed">
                <p>Codixly Solutions provides software development, AI solutions, web development, mobile app development, and related technology services. Service availability may vary by location, and we reserve the right to modify or discontinue services at any time.</p>
              </div>
            </motion.section>

            {/* User Responsibilities */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#f59e0b] to-[#ef4444] rounded-xl shadow-lg">
                  <HiUserGroup className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  User Responsibilities
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Use our website and services lawfully and responsibly</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Provide accurate information when communicating or submitting forms</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Not interfere with website security or functionality of any of our services</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Respect intellectual property rights and confidentiality of the projects</span>
                </p>
              </div>
            </motion.section>

            {/* Intellectual Property Rights */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#10b981] to-[#06b6d4] rounded-xl shadow-lg">
                  <FaGavel className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Intellectual Property Rights
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#10b981] rounded-full mt-2 flex-shrink-0"></span>
                  <span>All content, designs, code, logos, and intellectual property remain our property or that of our clients</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#10b981] rounded-full mt-2 flex-shrink-0"></span>
                  <span>You may not copy, reproduce, distribute, or create derivative works without prior written permission</span>
                </p>
              </div>
            </motion.section>

            {/* Payment & Billing (If Applicable) */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] rounded-xl shadow-lg">
                  <HiScale className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Payment & Billing (If Applicable)
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full mt-2 flex-shrink-0"></span>
                  <span>All fees and charges are outlined in our service or proposal</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Payments must be made as mentioned in the project or service agreement</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Refund policies, if any, will be specified during the project agreement</span>
                </p>
              </div>
            </motion.section>

            {/* Limitation of Liability */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#ef4444] to-[#f97316] rounded-xl shadow-lg">
                  <HiScale className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Limitation of Liability
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#ef4444] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Codixly Solutions is not liable for indirect, incidental, or consequential damages arising from the use of our services</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#ef4444] rounded-full mt-2 flex-shrink-0"></span>
                  <span>We do not guarantee that services will be uninterrupted, error-free, or completely secure</span>
                </p>
              </div>
            </motion.section>

            {/* Privacy & Data Protection */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#06b6d4] to-[#4f7df3] rounded-xl shadow-lg">
                  <HiDocumentText className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Privacy & Data Protection
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#06b6d4] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Use of personal data is governed by our Privacy Policy</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#06b6d4] rounded-full mt-2 flex-shrink-0"></span>
                  <span>We are committed to protecting your information in accordance with applicable data protection laws</span>
                </p>
              </div>
            </motion.section>

            {/* Termination */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#f59e0b] to-[#ef4444] rounded-xl shadow-lg">
                  <HiSparkles className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Termination
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>We reserve the right to suspend or terminate access for any violation of these terms</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Either party may terminate agreements as per the specific terms mentioned in the project agreement</span>
                </p>
              </div>
            </motion.section>

            {/* Governing Law */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#8b5cf6] to-[#4f7df3] rounded-xl shadow-lg">
                  <FaGavel className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Governing Law
                </h2>
              </div>
              <div className="text-[#94a3b8] leading-relaxed">
                <p>These terms are governed by the laws of India. Any disputes will be resolved in the courts having jurisdiction in Gurgaon, Haryana, India.</p>
              </div>
            </motion.section>

            {/* Changes to Terms */}
            <motion.section 
              className="bg-gradient-to-r from-[#252a3a] to-[#1e293b] rounded-2xl p-8 border border-[#334155] shadow-lg"
              variants={contentVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#06b6d4] to-[#4f7df3] rounded-xl shadow-lg">
                  <HiDocumentText className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Changes to Terms
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p>Codixly Solutions may update these Terms & Conditions from time to time.</p>
                <p>Updated versions will be posted on this website with a "Last Modified" date.</p>
                <p className="text-sm text-[#64748b]">Last Modified: September 2024</p>
              </div>
            </motion.section>

            {/* Contact Information */}
            <motion.section 
              className="bg-gradient-to-r from-[#1e293b] to-[#252a3a] rounded-2xl p-8 border-2 border-[#4f7df3] shadow-2xl"
              variants={contentVariants}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px rgba(79, 125, 243, 0.3)",
                transition: { duration: 0.3 },
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] rounded-xl shadow-lg">
                  <FaEnvelope className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Contact Information
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="mb-6">If you have questions regarding these Terms & Conditions, please contact us:</p>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <motion.div 
                    className="flex items-center gap-3 p-4 bg-[#1a1d29] rounded-xl border border-[#334155]"
                    whileHover={{ scale: 1.05, borderColor: "#4f7df3" }}
                  >
                    <FaEnvelope className="text-[#4f7df3] text-lg" />
                    <div>
                      <p className="text-sm text-[#64748b]">Email</p>
                      <p className="text-white font-medium">info@codixlysolutions.com</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center gap-3 p-4 bg-[#1a1d29] rounded-xl border border-[#334155]"
                    whileHover={{ scale: 1.05, borderColor: "#06b6d4" }}
                  >
                    <FaPhone className="text-[#06b6d4] text-lg" />
                    <div>
                      <p className="text-sm text-[#64748b]">Phone</p>
                      <p className="text-white font-medium">+91-XXXX-XXXXX</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center gap-3 p-4 bg-[#1a1d29] rounded-xl border border-[#334155]"
                    whileHover={{ scale: 1.05, borderColor: "#8b5cf6" }}
                  >
                    <FaMapMarkerAlt className="text-[#8b5cf6] text-lg" />
                    <div>
                      <p className="text-sm text-[#64748b]">Address</p>
                      <p className="text-white font-medium">Gurgaon, Haryana, India</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      </motion.main>
      
      <Footer />
    </div>
  );
};

export default Terms;