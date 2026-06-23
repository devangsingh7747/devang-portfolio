import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

import banking from "../assets/project-images/banking.png";
import expense from "../assets/project-images/expense-tracker.png";
import chatbot from "../assets/project-images/ai-chatbot.png";

const projects = [
    {
        title: "Banking Management System",
        image: banking,
        tech: ["Java", "Swing", "MySQL", "JDBC"],
        description:
        "Desktop banking application with authentication, deposits, withdrawals, balance enquiry and transaction tracking.",
        github: "https://github.com/devangsingh7747/banking-management-system",
        demo: "#",
    },

    {
        title: "Expense Tracker Dashboard",
        image: expense,
        tech: ["React", "Tailwind", "Recharts"],
        description:
        "Responsive expense tracking dashboard with charts, transaction management and local storage persistence.",
        github: "https://github.com/devangsingh7747/expense-tracker",
        demo: "#",
    },

    {
        title: "AI Chatbot",
        image: chatbot,
        tech: ["Java", "Spring Boot", "React", "MySQL"],
        description:
        "Full-stack chatbot with persistent chat history, REST APIs and conversation management.",
        github: "https://github.com/devangsingh7747/ai-chatbot",
        demo: "#",
    },
];

function Projects() {
    return (
        <section
            id="projects"
            className="max-w-7xl mx-auto px-8 min-h-screen pt-24"
            >
            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >

                <h2 className="text-5xl font-bold text-center mb-16">
                Projects
                </h2>

                <div className="grid md:grid-cols-3 gap-10">

            {projects.map((project, index) => (
            <motion.div
                key={index}
                initial={{
                opacity: 0,
                y: 50,
                }}

                whileInView={{
                opacity: 1,
                y: 0,
                }}

                viewport={{ once: true }}

                transition={{
                delay: index * 0.15,
                }}

                whileHover={{
                y: -12,
                }}
                className="
                bg-white/5
                border
                border-cyan-500/20
                rounded-3xl
                overflow-hidden
                hover:shadow-[0_0_40px_rgba(0,255,255,0.45)]
                hover:scale-[1.03]
                transition-all
                "
            >

                <img
                src={project.image}
                alt={project.title}
                className="w-full h-52 object-cover"
                />

                <div className="p-6">

                <h3 className="text-2xl font-bold mb-4">
                    {project.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-4">

                    {project.tech.map((tech, i) => (
                    <span
                        key={i}
                        className="
                        px-3
                        py-1
                        text-sm
                        rounded-full
                        bg-cyan-500/10
                        border
                        border-cyan-500/20
                        text-cyan-300
                        "
                    >
                        {tech}
                    </span>
                    ))}

                </div>

                <p className="text-gray-400 mb-6">
                    {project.description}
                </p>

                <div className="flex gap-4">

                    <a
                    href={project.github}
                    target="_blank"
                    className="
                        flex-1
                        text-center
                        py-2
                        rounded-lg
                        border
                        border-cyan-500
                        hover:bg-cyan-500/10
                    "
                    >
                    GitHub
                    </a>

                    <a
                    href={project.demo}
                    target="_blank"
                    className="
                        flex-1
                        text-center
                        py-2
                        rounded-lg
                        bg-cyan-500
                        text-black
                        font-semibold
                    "
                    >
                    Live Demo
                    </a>

                </div>

                </div>

            </motion.div>
            ))}

            </div>

        </motion.div>

        </section>
    );
}

export default Projects;