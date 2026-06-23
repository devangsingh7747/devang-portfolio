import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
    const [activeSection, setActiveSection] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "achievements",
        "contact",
        ];

        const handleScroll = () => {
        const scrollPosition = window.scrollY + 150;

        sections.forEach((section) => {
            const element = document.getElementById(section);

            if (
            element &&
            scrollPosition >= element.offsetTop &&
            scrollPosition < element.offsetTop + element.offsetHeight
            ) {
            setActiveSection(section);
            }
        });
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
        window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const linkClass = (section) =>
        `
        transition-all
        duration-50
        relative
        hover:text-cyan-400
        hover:-translate-y-0
        hover:scale-120
        hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]
        inline-block
        ${
            activeSection === section
            ? "text-cyan-400"
            : "text-gray-300"
        }
        `;

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

            <a
            href="#home"
            className={`text-2xl font-bold ${
                activeSection === "home"
                ? "text-cyan-400"
                : "text-white"
            }`}
            >
            Devang Singh
            </a>

            <div className="hidden md:flex gap-8">

                <a href="#about" className={linkClass("about")}>
                    About
                </a>

                <a href="#skills" className={linkClass("skills")}>
                    Skills
                </a>

                <a href="#projects" className={linkClass("projects")}>
                    Projects
                </a>

                <a href="#achievements" className={linkClass("achievements")}>
                    Achievements
                </a>

                <a href="#contact" className={linkClass("contact")}>
                    Contact
                </a>

            </div>

            <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden text-2xl text-cyan-400"
                >
                {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

        </div>

        {menuOpen && (
            <div
            className="
                md:hidden
                bg-[#050816]
                border-t
                border-cyan-500/20
            "
            >
            <div className="flex flex-col items-center py-6 gap-6">

                <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                >
                About
                </a>

                <a
                href="#skills"
                onClick={() => setMenuOpen(false)}
                >
                Skills
                </a>

                <a
                href="#projects"
                onClick={() => setMenuOpen(false)}
                >
                Projects
                </a>

                <a
                href="#achievements"
                onClick={() => setMenuOpen(false)}
                >
                Achievements
                </a>

                <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                >
                Contact
                </a>

            </div>
            </div>
        )}

        </nav>
    );
}

export default Navbar;