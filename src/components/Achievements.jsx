import { motion } from "framer-motion";

const achievements = [
    {
        title: "200+ DSA Problems",
        description:
        "Solved 200+ Data Structures & Algorithms problems on LeetCode and GeeksforGeeks.",
    },

    {
        title: "Research Paper",
        description:
        "Co-authored a research paper on Skeleton-Based Human Activity Recognition accepted at ICSCIS 2026.",
    },

    {
        title: "Google AI-ML Internship",
        description:
        "Completed Google AI-ML Virtual Internship and worked on AI/ML concepts and applications.",
    },

    {
        title: "OCI Generative AI",
        description:
        "Earned Oracle Cloud Infrastructure Generative AI certification.",
    },
];

function Achievements() {
    return (
        <section
        id="achievements"
        className="max-w-7xl mx-auto px-8 min-h-screen pt-24"
        >
        <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
        >
            <h2 className="text-5xl font-bold text-center mb-16">
            Achievements
            </h2>

            <div className="grid md:grid-cols-2 gap-8">

            {achievements.map((item, index) => (
                <div
                key={index}
                className="
                    bg-white/5
                    border
                    border-cyan-500/20
                    rounded-3xl
                    p-8
                    hover:shadow-[0_0_25px_rgba(0,255,255,0.3)]
                    transition-all
                "
                >
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                    {item.title}
                </h3>

                <p className="text-gray-400 leading-8">
                    {item.description}
                </p>
                </div>
            ))}

            </div>
        </motion.div>
        </section>
    );
}

export default Achievements;