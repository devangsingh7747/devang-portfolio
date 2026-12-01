import { useState } from "react";

import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaCode,
  FaDatabase,
  FaRoute,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiMysql,
} from "react-icons/si";

const skills = [
  // Programming Languages
  {
    name: "JavaScript",
    category: "Languages",
    icon: <SiJavascript className="text-yellow-300 text-5xl" />,
  },
  {
    name: "TypeScript",
    category: "Languages",
    icon: <SiTypescript className="text-blue-400 text-5xl" />,
  },
  {
    name: "Java",
    category: "Languages",
    icon: <FaJava className="text-orange-500 text-5xl" />,
  },

  // Mobile Development
  {
    name: "React Native",
    category: "Mobile Development",
    icon: <FaReact className="text-cyan-400 text-5xl" />,
  },
  {
    name: "React Navigation",
    category: "Mobile Development",
    icon: <FaRoute className="text-purple-400 text-5xl" />,
  },

  // Frontend Development
  {
    name: "React.js",
    category: "Frontend",
    icon: <FaReact className="text-cyan-400 text-5xl" />,
  },
  {
    name: "React Hooks",
    category: "Frontend",
    icon: <FaCode className="text-purple-400 text-5xl" />,
  },
  {
    name: "HTML5",
    category: "Frontend",
    icon: <FaHtml5 className="text-orange-500 text-5xl" />,
  },
  {
    name: "CSS3",
    category: "Frontend",
    icon: <FaCss3Alt className="text-blue-500 text-5xl" />,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: <SiTailwindcss className="text-cyan-300 text-5xl" />,
  },

  // APIs
  {
    name: "REST APIs",
    category: "APIs",
    icon: <FaCode className="text-cyan-400 text-5xl" />,
  },
  {
    name: "API Integration",
    category: "APIs",
    icon: <FaCode className="text-green-400 text-5xl" />,
  },

  // State Management
  {
    name: "Redux",
    category: "State Management",
    icon: <SiRedux className="text-purple-400 text-5xl" />,
  },
  {
    name: "Context API",
    category: "State Management",
    icon: <FaCode className="text-blue-300 text-5xl" />,
  },

  // Database
  {
    name: "MySQL",
    category: "Database",
    icon: <SiMysql className="text-blue-400 text-5xl" />,
  },

  // Tools and Core Concepts
  {
    name: "Git",
    category: "Tools & Concepts",
    icon: <FaGitAlt className="text-orange-500 text-5xl" />,
  },
  {
    name: "GitHub",
    category: "Tools & Concepts",
    icon: <FaGithub className="text-white text-5xl" />,
  },
  {
    name: "DSA",
    category: "Tools & Concepts",
    icon: <FaCode className="text-cyan-400 text-5xl" />,
  },
  {
    name: "OOP",
    category: "Tools & Concepts",
    icon: <FaCode className="text-purple-300 text-5xl" />,
  },
  {
    name: "DBMS",
    category: "Tools & Concepts",
    icon: <FaDatabase className="text-blue-300 text-5xl" />,
  },
];

function Skills() {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", ...new Set(skills.map((skill) => skill.category))];

  const filteredSkills =
    activeTab === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 md:px-8 py-20">
      <div className="text-center mb-14">
        <p className="text-cyan-400 tracking-[4px] text-sm mb-3">03. SKILLS</p>

        <h2 className="text-4xl md:text-6xl font-bold">
          My <span className="text-cyan-400">Expertise</span>
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full border cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] ${
              activeTab === tab
                ? "bg-cyan-500 text-black border-cyan-500"
                : "border-cyan-500/20 text-gray-300 hover:text-cyan-300 hover:border-cyan-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="min-h-36 md:min-h-40 bg-white/5 border border-cyan-500/20 rounded-2xl p-5 md:p-7 flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(0,255,255,0.22)]"
          >
            {skill.icon}

            <h3 className="font-semibold text-sm md:text-base text-center">
              {skill.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
