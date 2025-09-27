// src/components/TechStack.tsx
import React from "react";
import { FaReact, FaNodeJs, FaJava, FaAndroid } from "react-icons/fa";
import {
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiFlutter,
  SiAngular,
  SiPython,
} from "react-icons/si";

type Tech = {
  name: string;
  icon: React.ReactNode;
};

const techs: Tech[] = [
  { name: "React", icon: <FaReact /> },
  { name: "Angular", icon: <SiAngular /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Python", icon: <SiPython /> },
  { name: "Android", icon: <FaAndroid /> },
  { name: "Flutter", icon: <SiFlutter /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
];

const TechStack: React.FC = () => {
  return (
    <section className="w-full bg-[#0a0f1c] flex justify-center py-12">
      <div className="w-[90%] md:w-[80%] bg-white rounded-full px-6 py-4 flex items-center justify-between shadow-md">
        {/* Heading */}
        <span className="text-gray-800 font-medium">Technology Stack</span>

        {/* Tech Icons */}
        <div className="flex items-center space-x-6 text-purple-600 text-2xl">
          {techs.map((tech) => (
            <span
              key={tech.name}
              title={tech.name}
              className="hover:scale-110 transition-transform cursor-pointer"
            >
              {tech.icon}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
