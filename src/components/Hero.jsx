import { TypeAnimation } from "react-type-animation";
import profile from "../assets/profile.png";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center pt-20 px-8">

        <motion.div
            initial={{
            opacity: 0,
            y: 40,
            }}
            animate={{
            opacity: 1,
            y: 0,
            }}
            transition={{
            duration: 0.8,
            }}
            className="max-w-7xl mx-auto w-full"
        >

            <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* Left Side */}
            <div className="flex justify-center">

                <div
                    className="
                        relative
                        animate-[float_6s_ease-in-out_infinite]
                    "
                >

                <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

                <img
                    src={profile}
                    alt="Devang Singh"
                    className="relative w-60 h-60 md:w-80 md:h-80 object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_40px_rgba(0,255,255,0.4)]"
                />

                </div>

            </div>

            {/* Right Side */}
            <div>

                <p className="text-cyan-400 text-lg mb-2">
                Hello, I'm
                </p>

                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Devang Singh
                </h1>

                <TypeAnimation
                sequence={[
                    "Software Developer",
                    2000,
                    "Java Developer",
                    2000,
                    "Full Stack Developer",
                    2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-2xl md:text-4xl text-gray-300"
                />

                <p className="text-gray-400 mt-8 max-w-xl leading-8">
                Software Developer with strong foundations in Java,
                Spring Boot, React.js, MySQL, REST APIs and Data
                Structures & Algorithms. Passionate about building
                scalable applications and solving real-world problems.
                </p>

                <div className="flex gap-4 mt-10 flex-wrap">

                <a
                    href="#projects"
                    className="
                        bg-cyan-500
                        hover:bg-cyan-400
                        px-6
                        py-3
                        rounded-lg
                        font-semibold
                        text-black
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:scale-105
                        hover:shadow-[0_0_20px_rgba(0,255,255,0.5)]
                    "
                    >
                    View Projects
                </a>

                <a
                    href="/Resume_Devang.pdf"
                    download
                    className="
                        border
                        border-cyan-500
                        hover:bg-cyan-500/10
                        px-6
                        py-3
                        rounded-lg
                        flex
                        items-center
                        gap-2
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:scale-105
                        hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]
                    "
                >
                    <FaDownload />
                    Resume
                </a>

                </div>

                <div className="flex gap-6 mt-8 text-2xl">

                <a
                    href="https://github.com/devangsingh7747"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        transition-all
                        duration-300
                        hover:text-cyan-400
                        hover:-translate-y-1
                        hover:scale-125
                        inline-block
                    "
                >
                    <FaGithub />
                </a>

                <a
                    href="https://www.linkedin.com/in/devangsingh2003/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        transition-all
                        duration-300
                        hover:text-cyan-400
                        hover:-translate-y-1
                        hover:scale-125
                        inline-block
                    "
                >
                    <FaLinkedin />
                </a>

                </div>

            </div>

            </div>

            {/* Stats Section */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">

            <div className="bg-white/5 border border-cyan-500/20 rounded-xl p-6 text-center">
                <h2 className="text-4xl font-bold text-cyan-400">200+</h2>
                <p className="text-gray-400">DSA Problems</p>
            </div>

            <div className="bg-white/5 border border-cyan-500/20 rounded-xl p-6 text-center">
                <h2 className="text-4xl font-bold text-cyan-400">3+</h2>
                <p className="text-gray-400">Projects</p>
            </div>

            <div className="bg-white/5 border border-cyan-500/20 rounded-xl p-6 text-center">
                <h2 className="text-4xl font-bold text-cyan-400">3+</h2>
                <p className="text-gray-400">Certificates</p>
            </div>

            <div className="bg-white/5 border border-cyan-500/20 rounded-xl p-6 text-center">
                <h2 className="text-4xl font-bold text-cyan-400">1</h2>
                <p className="text-gray-400">Research Paper</p>
            </div>

            </div>
        </motion.div>
        </section>
    );
}

export default Hero;