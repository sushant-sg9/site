// src/components/Hero.tsx
import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="w-full bg-gradient-to-r from-[#0a0f1c] via-[#111827] to-[#1e293b] text-white px-6 md:px-16 py-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
      {/* Left Content */}
      <div className="flex-1 flex flex-col justify-center space-y-6">
        {/* Badge */}
        <div className="inline-block bg-gradient-to-r from-blue-600/20 to-blue-400/20 text-blue-400 text-sm px-3 py-2 rounded-full font-medium tracking-wide">
          End-to-end IT solutions to fuel your growth
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight md:leading-snug tracking-tight">
          Innovative IT Solutions for{" "}
          <span className="text-blue-400 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            the Digital Future
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-gray-300 max-w-xl text-lg md:text-xl">
          Transforming businesses with cutting-edge software development, AI
          solutions, and modern web & mobile applications.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-4">
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
            Explore Services
          </button>
          <button className="border border-gray-500 hover:border-blue-400 hover:text-blue-400 px-8 py-3 rounded-full font-semibold transition-all transform hover:-translate-y-1">
            Get Started
          </button>
        </div>
      </div>

      {/* Right Content - Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <img
          src="/hero-image.png" // replace with your image
          alt="Digital Future"
          className="w-full max-w-sm md:max-w-md lg:max-w-lg rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
        />
      </div>
    </section>
  );
};

export default Hero;
