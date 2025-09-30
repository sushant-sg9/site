import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { HiSparkles, HiShieldCheck, HiEye, HiLockClosed } from "react-icons/hi2";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Navbar from "../components/Home/Navbar";
import Footer from "../components/Home/Footer";

const Privacy: React.FC = () => {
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
              <HiShieldCheck className="text-[#4f7df3] text-3xl" />
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                Privacy 
                <span className="bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] bg-clip-text text-transparent ml-2">
                  Policy
                </span>
              </h1>
            </div>
            <p className="text-[#94a3b8] text-lg max-w-3xl mx-auto leading-relaxed">
              Your privacy is important to us. Codixly Solutions is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your data.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#4f7df3] to-[#8b5cf6] mx-auto rounded-full mt-6"></div>
          </motion.div>

          {/* Privacy Policy Content */}
          <div className="space-y-12">
            {/* Information We Collect */}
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
                  <HiEye className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Information We Collect
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#4f7df3] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Personal Information: Name, email address, phone number, company details, and any information you provide via forms or communication with us.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#4f7df3] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Non-Personal Information: Browser type, IP address, device information, pages visited, and usage patterns collected automatically.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#4f7df3] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Cookies & Tracking Technologies: We use cookies and similar technologies to enhance your experience and understand how you interact with our services.</span>
                </p>
              </div>
            </motion.section>

            {/* How We Use Your Information */}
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
                  How We Use Your Information
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#06b6d4] rounded-full mt-2 flex-shrink-0"></span>
                  <span>To provide and improve requested services</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#06b6d4] rounded-full mt-2 flex-shrink-0"></span>
                  <span>To send updates, newsletters, and promotional communications (if opted-in)</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#06b6d4] rounded-full mt-2 flex-shrink-0"></span>
                  <span>To enhance website functionality and user experience</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#06b6d4] rounded-full mt-2 flex-shrink-0"></span>
                  <span>To ensure security and prevent unauthorized access or fraudulent activity</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#06b6d4] rounded-full mt-2 flex-shrink-0"></span>
                  <span>To comply with legal obligations and enforce our terms and agreements</span>
                </p>
              </div>
            </motion.section>

            {/* Data Sharing and Disclosure */}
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
                  <HiLockClosed className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Data Sharing and Disclosure
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Third Party Service Providers: We may share information with trusted partners for hosting, analytics, or payment processing.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Legal Compliance: Information may be shared to comply with legal requirements or protect rights.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#f59e0b] rounded-full mt-2 flex-shrink-0"></span>
                  <span>No Sale of Personal Data: We do not sell, rent, or trade your personal information.</span>
                </p>
              </div>
            </motion.section>

            {/* Data Security */}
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
                  <HiShieldCheck className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Data Security
                </h2>
              </div>
              <div className="text-[#94a3b8] leading-relaxed">
                <p>We implement industry-standard security measures to protect your information from unauthorized access, disclosure, or misuse. However, no method of transmission over the internet is 100% secure.</p>
              </div>
            </motion.section>

            {/* Your Privacy Rights */}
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
                  <HiEye className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Your Privacy Rights
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Access or correct your personal information</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Request deletion of personal data we hold</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Opt-out of marketing communications</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-[#8b5cf6] rounded-full mt-2 flex-shrink-0"></span>
                  <span>Contact us for questions or concerns regarding your data</span>
                </p>
              </div>
            </motion.section>

            {/* Third-Party Links */}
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
                  <HiSparkles className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Third-Party Links
                </h2>
              </div>
              <div className="text-[#94a3b8] leading-relaxed">
                <p>Our website may contain links to external sites. We are not responsible for the privacy practices of third-party websites.</p>
              </div>
            </motion.section>

            {/* Changes to This Privacy Policy */}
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
                  <HiLockClosed className="text-white text-xl" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                  Changes to This Privacy Policy
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p>We may update this policy from time to time. Any changes will be posted on this page with an updated "Last Modified" date.</p>
                <p className="text-sm text-[#64748b]">Last Modified: September 2024</p>
              </div>
            </motion.section>

            {/* Contact Us */}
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
                  Contact Us
                </h2>
              </div>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p className="mb-6">If you have any questions about this Privacy Policy or your personal information, please contact us:</p>
                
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

export default Privacy;