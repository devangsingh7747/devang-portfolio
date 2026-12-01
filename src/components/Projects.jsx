import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

import banking from "../assets/project-images/banking.png";
import expense from "../assets/project-images/expense-tracker.png";
import cwc from "../assets/project-images/cwc.png";
import shouldIBuy from "../assets/project-images/should-i-buy-it.png";
import mediConnect from "../assets/project-images/mediconnect.png";

const projects = [
  {
    title: "CWC",
    image: cwc,
    tech: ["React Native", "TypeScript", "Redux", "API Integration"],
    description:
      "Contributed to a real-world React Native mobile application, developing cross-platform features and reusable functional components. Implemented Redux for state management and React Navigation for seamless navigation.",
    github: "https://github.com/devangs1ngh8/CWC.git",
  },

  {
    title: "Should I Buy It?",
    image: shouldIBuy,
    tech: ["React Native", "TypeScript", "React Hooks"],
    description:
      "A cross-platform React Native app for iOS and Android to calculate the work time needed to afford products. Includes product search, multi-currency support, hourly-rate slider, purchase history and wishlist features.",
    github: "https://github.com/devangsingh7747/should-i-buy-it",
  },

  {
    title: "MediConnect",
    image: mediConnect,
    tech: ["Java", "React.js", "MySQL", "Spring Security"],
    description:
      "Healthcare management system for patients, doctors and appointments. Built secure REST APIs with Java and implemented authentication using Spring Security, integrated with a responsive React.js frontend.",
    github: "https://github.com/devangsingh7747/MediConnect",
  },

  {
    title: "Expense Tracker Dashboard",
    image: expense,
    tech: ["React.js", "Tailwind CSS", "Recharts", "Context API"],
    description:
      "Responsive expense dashboard with interactive charts and real-time balance calculations. Implemented transaction management using React Context API and LocalStorage persistence.",
    github: "https://github.com/devangsingh7747/expense-tracker",
  },

  {
    title: "Banking Management System",
    image: banking,
    tech: ["Java", "Swing", "MySQL", "JDBC"],
    description:
      "Java Swing banking application with authentication, account management, deposits, withdrawals and transaction tracking. Integrated MySQL using JDBC with modular architecture.",
    github: "https://github.com/devangsingh7747/banking-management-system",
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
        <h2 className="text-5xl font-bold text-center mb-16">Projects</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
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
                delay: (index % 3) * 0.15,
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
                                flex
                                flex-col
                                h-full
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

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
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

                <p className="text-gray-400 mb-6 flex-1">
                  {project.description}
                </p>

                <div className="mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                                            block
                                            w-full
                                            text-center
                                            py-3
                                            rounded-lg
                                            border
                                            border-cyan-500
                                            hover:bg-cyan-500/10
                                            transition-all
                                            duration-300
                                        "
                  >
                    GitHub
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
