import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

function Contact() {
    return (
        <section
        id="contact"
        className="max-w-7xl mx-auto px-8 py-20"
        >
        {/* Heading */}

        <div className="text-center mb-16">
            <p className="text-cyan-400 tracking-[4px] text-sm mb-3">
            04. CONTACT
            </p>

            <h2 className="text-5xl md:text-6xl font-bold">
            Get In{" "}
            <span className="text-cyan-400">
                Touch
            </span>
            </h2>

            <p className="text-gray-400 mt-6">
            Let's connect and build something amazing.
            </p>
        </div>

        {/* Contact Card */}

        <div
            className="
            max-w-4xl
            mx-auto
            bg-white/5
            border
            border-cyan-500/20
            rounded-3xl
            p-10
            "
        >
            <h3 className="text-3xl font-bold mb-10">
            Let's Talk
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

            <div className="flex items-center gap-4 bg-cyan-500/5 border border-cyan-500/20 p-4 rounded-xl">
                <FaEnvelope className="text-cyan-400 text-xl" />
                <span>
                    devangsingh621@gmail.com
                </span>
            </div>

            <div className="flex items-center gap-4 bg-cyan-500/5 border border-cyan-500/20 p-4 rounded-xl">
                <FaPhone className="text-cyan-400 text-xl" />
                <span>
                    +91 8858116188
                </span>
            </div>

            <div className="flex items-center gap-4 bg-cyan-500/5 border border-cyan-500/20 p-4 rounded-xl">
                <FaMapMarkerAlt className="text-cyan-400 text-xl" />
                <span>
                    Noida, Uttar Pradesh
                </span>
            </div>

            </div>

            {/* Social Links */}

            <div className="flex gap-6 mt-12 text-3xl">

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
        </section>
    );
}

export default Contact;