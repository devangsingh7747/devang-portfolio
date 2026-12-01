import { motion } from "framer-motion";

const achievements = [
  {
    title: "Appinventiv Internship",
    description:
      "Successfully completed an internship at Appinventiv Technologies, gaining professional experience and strengthening technical and teamwork skills.",
    certificate: "/certificates/appinventiv-internship.pdf",
  },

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
        <h2 className="text-5xl font-bold text-center mb-16">Achievements</h2>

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

              <p className="text-gray-400 leading-8">{item.description}</p>

              {item.certificate && (
                <a
                  href={item.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    mt-5
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-cyan-400
                    border
                    border-cyan-500/40
                    rounded-lg
                    hover:bg-cyan-500/10
                    hover:shadow-[0_0_15px_rgba(0,255,255,0.25)]
                    transition-all
                  "
                >
                  View Internship Certificate
                  <span>↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Achievements;
