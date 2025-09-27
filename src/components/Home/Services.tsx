import React from "react";
import { FaCode, FaCloud, FaMobileAlt, FaRobot, FaCogs, FaComments } from "react-icons/fa";

type Service = {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    id: 1,
    icon: <FaCode className="text-3xl text-blue-400" />,
    title: "Software Development",
    description:
      "Custom software tailored to your business needs. From ERP to CRM, we deliver robust applications that streamline operations and improve efficiency.",
  },
  {
    id: 2,
    icon: <FaCloud className="text-3xl text-blue-400" />,
    title: "SaaS Solutions",
    description:
      "We design and develop scalable, secure, and user-friendly SaaS platforms that grow with your business and provide reliable cloud experiences.",
  },
  {
    id: 3,
    icon: <FaMobileAlt className="text-3xl text-blue-400" />,
    title: "Mobile App Development",
    description:
      "Native and cross-platform apps for iOS and Android with engaging UI/UX, ensuring user retention and business impact.",
  },
  {
    id: 4,
    icon: <FaRobot className="text-3xl text-blue-400" />,
    title: "Web Development",
    description:
      "AI-powered tools and machine learning models to automate processes, analyze data, and enhance decision-making.",
  },
  {
    id: 5,
    icon: <FaCogs className="text-3xl text-blue-400" />,
    title: "AI Solutions",
    description:
      "AI-powered tools and machine learning models to automate processes, analyze data, and enhance decision-making.",
  },
  {
    id: 6,
    icon: <FaComments className="text-3xl text-blue-400" />,
    title: "AI Chatbots & AI Call Bots",
    description:
      "Voice AI solutions for customer service, appointment scheduling, and sales automation.",
  },
];

const Services: React.FC = () => {
  return (
    <section className="bg-[#0f172a] text-white py-16 px-6 md:px-12 lg:px-20">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          Our <span className="text-blue-400">Services</span>
        </h2>
        <p className="text-gray-400 mt-4">
          Custom software tailored to your business needs. From ERP to CRM, we deliver robust applications that streamline operations and improve efficiency.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-[#1e293b] hover:bg-[#334155] transition-colors duration-300 rounded-xl p-6 text-center shadow-lg"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-[#0f172a] p-4 rounded-full shadow-md">
                {service.icon}
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
            <p className="text-sm text-gray-400">{service.description}</p>
          </div>
        ))}
      </div>

      {/* See More Button */}
      <div className="text-center mt-10">
        <button className="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-full text-white font-medium shadow-lg transition">
          See More &gt;
        </button>
      </div>
    </section>
  );
};

export default Services;
