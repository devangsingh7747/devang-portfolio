import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="border-t border-cyan-500/20 mt-20">
        <div className="max-w-7xl mx-auto px-8 py-16">

            <div className="grid md:grid-cols-4 gap-12">

            {/* Brand */}

            <div>
                <h3 className="text-3xl font-bold text-cyan-400 mb-4">
                Devang Singh
                </h3>

                <p className="text-gray-400 mb-6">
                Software Developer passionate about Java,
                Spring Boot, React and Backend Development.
                </p>

                <div className="flex gap-4 text-2xl">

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
                    "
                >
                    <FaLinkedin />
                </a>

                </div>
            </div>

            {/* Quick Links */}

            <div>
                <h4 className="font-bold text-lg mb-4">
                Quick Links
                </h4>

                <ul className="space-y-3 text-gray-400">
                <li>
                    <a
                        href="#about"
                        className="
                        hover:text-cyan-400
                        transition
                        "
                    >
                        About
                    </a>
                </li>
                <li>
                    <a
                        href="#skills"
                        className="
                        hover:text-cyan-400
                        transition
                        "
                    >
                        Skills
                    </a>
                </li>
                <li>
                    <a
                        href="#projects"
                        className="
                        hover:text-cyan-400
                        transition
                        "
                    >
                        Projects
                    </a>
                </li>
                <li>
                    <a
                        href="#contact"
                        className="
                        hover:text-cyan-400
                        transition
                        "
                    >
                        Contact
                    </a>
                </li>
                </ul>
            </div>

            {/* Services */}

            <div>
                <h4 className="font-bold text-lg mb-4">
                Expertise
                </h4>

                <ul className="space-y-3 text-gray-400">
                <li>Java Development</li>
                <li>Spring Boot</li>
                <li>REST APIs</li>
                <li>React.js</li>
                </ul>
            </div>

            {/* Contact */}

            <div>
                <h4 className="font-bold text-lg mb-4">
                Contact
                </h4>

                <div className="space-y-4 text-gray-400">

                <div className="flex gap-3 items-center">
                    <FaEnvelope className="text-cyan-400" />
                    <span>devangsingh621@gmail.com</span>
                </div>

                <div className="flex gap-3 items-center">
                    <FaPhone className="text-cyan-400" />
                    <span>+91 8858116188</span>
                </div>

                <div className="flex gap-3 items-center">
                    <FaMapMarkerAlt className="text-cyan-400" />
                    <span>Noida, Uttar Pradesh</span>
                </div>

                </div>
            </div>

            </div>

            {/* Bottom */}

            <div className="border-t border-cyan-500/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-400">
                © 2026 Devang Singh
            </p>

            <p className="text-gray-400">
                Made with ❤️ by Devang
            </p>

            </div>

        </div>
        </footer>
    );
}

export default Footer;