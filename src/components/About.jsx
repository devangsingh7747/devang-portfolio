import { motion } from "framer-motion";
import {
    FaCode,
    FaGraduationCap,
    FaMapMarkerAlt,
    FaLaptopCode,
} from "react-icons/fa";

function About() {
    return (
        <section
        id="about"
        className="max-w-7xl mx-auto px-8 py-20"
        >
        {/* Heading */}

        <div className="text-center mb-16">
            <p className="text-cyan-400 tracking-[4px] text-sm mb-3">
            01. ABOUT
            </p>

            <h2 className="text-5xl md:text-6xl font-bold">
            Who I <span className="text-cyan-400">Am</span>
            </h2>
        </div>

        <div className="grid md:grid-cols-[350px_1fr] gap-16 items-start">

            {/* Left Card */}

            <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
                bg-white/5
                border
                border-cyan-500/20
                rounded-3xl
                p-10
                backdrop-blur-sm
                max-w-md
                mx-auto
                "
            >

            <div className="h-full flex flex-col justify-center items-center text-center gap-10">

                <div>
                <h3 className="text-5xl font-bold text-cyan-400">
                    200+
                </h3>

                <p className="text-gray-300">
                    LeetCode Problems
                </p>
                </div>

                <div>
                <h3 className="text-5xl font-bold text-cyan-400">
                    10+
                </h3>

                <p className="text-gray-300">
                    GitHub Repositories
                </p>
                </div>

                <div>
                <h3 className="text-5xl font-bold text-cyan-400">
                    3+
                </h3>

                <p className="text-gray-300">
                    Projects
                </p>
                </div>

                <div>
                <h3 className="text-5xl font-bold text-cyan-400">
                    1
                </h3>

                <p className="text-gray-300">
                    Research Paper
                </p>
                </div>

            </div>

            </motion.div>

            {/* Right Side */}

            <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            >

            <h3 className="text-3xl font-bold mb-8">
                Software Developer & Problem Solver
            </h3>

            <p className="text-gray-400 leading-8 mb-6">
                I'm a passionate Software Developer specializing in
                Java, Spring Boot, React.js and MySQL. I enjoy
                building scalable applications and solving
                real-world problems through clean and efficient code.
            </p>

            <p className="text-gray-400 leading-8 mb-10">
                Along with Full Stack Development, I actively
                practice Data Structures & Algorithms and have
                solved 200+ problems on LeetCode while continuously
                improving my problem-solving skills.
            </p>

            {/* Info Grid */}

            <div className="grid sm:grid-cols-2 gap-6 mb-12">

                <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-cyan-400" />
                <span>Noida, Uttar Pradesh</span>
                </div>

                <div className="flex items-center gap-3">
                <FaLaptopCode className="text-cyan-400" />
                <span>Open To Work</span>
                </div>

                <div className="flex items-center gap-3">
                <FaGraduationCap className="text-cyan-400" />
                <span>B.Tech CSE</span>
                </div>

                <div className="flex items-center gap-3">
                <FaCode className="text-cyan-400" />
                <span>Java Developer</span>
                </div>

            </div>

            {/* Education */}

            <h4 className="text-2xl font-bold mb-6">
                Education
            </h4>

            <div className="space-y-8">

                <div className="border-l-2 border-cyan-500 pl-6">
                <p className="text-cyan-400">
                    2022 - 2026
                </p>

                <h5 className="font-semibold text-lg">
                    B.Tech Computer Science & Engineering
                </h5>

                <p className="text-gray-400">
                    Galgotias University
                </p>
                </div>

                <div className="border-l-2 border-cyan-500 pl-6">
                <p className="text-cyan-400">
                    2021
                </p>

                <h5 className="font-semibold text-lg">
                    Class 12 (CBSE)
                </h5>

                <p className="text-gray-400">
                    S.J.S. Public School
                </p>
                </div>

            </div>

            </motion.div>

        </div>
        </section>
    );
}

export default About;