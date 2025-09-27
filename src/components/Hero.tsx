// src/components/Hero.tsx
import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="w-full bg-[#0a0f1c] text-white px-6 md:px-16 py-16 flex flex-col md:flex-row items-center justify-between">
      {/* Left Content */}
      <div className="flex-1 space-y-6">
        {/* Badge */}
        <div className="inline-block bg-[#1b2235] text-gray-300 text-sm px-4 py-2 rounded-full">
          End-to-end IT solutions to fuel your growth
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-bold leading-snug">
          Innovative IT Solutions for{" "}
          <span className="text-blue-400">the Digital Future</span>
        </h1>

        {/* Subtext */}
        <p className="text-gray-400 max-w-lg">
          Transforming businesses with cutting-edge software development, AI
          solutions, and modern web & mobile applications.
        </p>

        {/* Buttons */}
        <div className="flex space-x-4">
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full font-medium transition">
            Explore Services
          </button>
          <button className="border border-gray-500 hover:border-blue-400 hover:text-blue-400 px-6 py-3 rounded-full font-medium transition">
            Get Started
          </button>
        </div>
      </div>

      {/* Right Content - Image */}
      <div className="flex-1 flex justify-center mt-10 md:mt-0">
        <img
          src="/hero-image.png" // replace with your image
          alt="Digital Future"
          className="max-w-sm md:max-w-md lg:max-w-lg drop-shadow-lg"
        />
      </div>
    </section>
  );
};

export default Hero;
