import { useState } from "react";

import {
    FaJava,
    FaPython,
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaBootstrap,
    FaGitAlt,
    FaGithub,
} from "react-icons/fa";

import {
    SiJavascript,
    SiTailwindcss,
    SiSpringboot,
    SiMysql,
    SiPostman,
} from "react-icons/si";

const skills = [
    {
        name: "Java",
        category: "Languages",
        icon: <FaJava className="text-orange-500 text-5xl" />,
    },
    {
        name: "Python",
        category: "Languages",
        icon: <FaPython className="text-yellow-400 text-5xl" />,
    },
    {
        name: "JavaScript",
        category: "Languages",
        icon: <SiJavascript className="text-yellow-300 text-5xl" />,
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
        name: "React",
        category: "Frontend",
        icon: <FaReact className="text-cyan-400 text-5xl" />,
    },
    {
        name: "Tailwind CSS",
        category: "Frontend",
        icon: <SiTailwindcss className="text-cyan-300 text-5xl" />,
    },
    {
        name: "Bootstrap",
        category: "Frontend",
        icon: <FaBootstrap className="text-purple-500 text-5xl" />,
    },

    {
        name: "Spring Boot",
        category: "Backend",
        icon: <SiSpringboot className="text-green-500 text-5xl" />,
    },
    {
        name: "REST APIs",
        category: "Backend",
        icon: <SiSpringboot className="text-cyan-400 text-5xl" />,
    },
    {
        name: "JDBC",
        category: "Backend",
        icon: <FaJava className="text-orange-500 text-5xl" />,
    },

    {
        name: "MySQL",
        category: "Database",
        icon: <SiMysql className="text-blue-400 text-5xl" />,
    },

    {
        name: "Git",
        category: "Tools",
        icon: <FaGitAlt className="text-orange-500 text-5xl" />,
    },
    {
        name: "GitHub",
        category: "Tools",
        icon: <FaGithub className="text-white text-5xl" />,
    },
    {
        name: "VS Code",
        category: "Tools",
        icon: <FaGithub className="text-blue-500 text-5xl" />,
    },
    {
        name: "Postman",
        category: "Tools",
        icon: <SiPostman className="text-orange-400 text-5xl" />,
    },
];

function Skills() {
    const [activeTab, setActiveTab] = useState("All");

    const tabs = [
        "All",
        "Languages",
        "Frontend",
        "Backend",
        "Database",
        "Tools",
    ];

    const filteredSkills =
        activeTab === "All"
        ? skills
        : skills.filter(
            (skill) => skill.category === activeTab
            );

    return (
        <section
        id="skills"
        className="max-w-7xl mx-auto px-8 py-20"
        >
        <div className="text-center mb-16">
            <p className="text-cyan-400 tracking-[4px] text-sm mb-3">
            02. SKILLS
            </p>

            <h2 className="text-5xl md:text-6xl font-bold">
            My{" "}
            <span className="text-cyan-400">
                Expertise
            </span>
            </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
            {tabs.map((tab) => (
            <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                    px-6
                    py-2
                    rounded-full
                    border
                    cursor-pointer
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:scale-105
                    hover:shadow-[0_0_15px_rgba(0,255,255,0.4)]
                ${
                activeTab === tab
                    ? "bg-cyan-500 text-black border-cyan-500"
                    : "border-cyan-500/10 text-gray-300 hover:border-cyan-400"
                }`}
            >
                {tab}
            </button>
            ))}
        </div>

        <div className="grid md:grid-cols-4 gap-10">
            {filteredSkills.map((skill, index) => (
            <div
                key={index}
                className="
                    bg-white/5
                    border
                    border-cyan-500/20
                    rounded-3xl
                    p-8
                    flex
                    flex-col
                    items-center
                    justify-center
                    gap-4
                    hover:-translate-y-3
                    hover:scale-105
                    hover:shadow-[0_0_25px_rgba(0,255,255,0.25)]
                    transition-all
                    "
            >
                {skill.icon}

                <h3 className="font-semibold text-lg">
                {skill.name}
                </h3>
            </div>
            ))}
        </div>
        </section>
    );
}

export default Skills;