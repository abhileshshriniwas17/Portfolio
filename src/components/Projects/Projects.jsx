import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "NextGen AI Interview Simulator",
    description:
      "Next-gen AI interview simulator using NLP, emotion detection, and speech analysis.",

    tech: ["React", "Node.js", "MongoDB", "AI"],

    github:
      "https://github.com/abhileshshriniwas17/Nextgen-ai-interview-system",

    live: "#",
  },

  {
    title: "AIVOA Customer Complaint System",
    description:
      "AI-powered customer complaint management system for the pharmaceutical industry.",

    tech: ["React", "FastAPI", "LangGraph", "Groq", "MySQL"],

    github:
      "https://github.com/abhileshshriniwas17/aivoa-ai-customer-complaint-system",

    live: "#",
  },

  {
    title: "Legamind",
    description:
      "AI-powered legal assistant for summarization and legal insights.",

    tech: ["TypeScript", "React", "AI"],

    github:
      "https://github.com/abhileshshriniwas17/Legamind",

    live: "#",
  },

  {
    title: "WeatherSphere Pro",
    description:
      "Modern weather application with real-time API integration.",

    tech: ["React", "API", "JavaScript"],

    github:
      "https://github.com/abhileshshriniwas17/WeatherSphere-Pro",

    live: "#",
  },

  {
    title: "Energy Optimization System",
    description:
      "AI-based system for monitoring and optimizing energy consumption.",

    tech: ["Python", "Machine Learning"],

    github:
      "https://github.com/abhileshshriniwas17/AI-Based-Energy-Consumption-and-Optimization-System",

    live: "#",
  },

  {
  title: "AI Guardian on Road",
  description:
    "Computer vision system for helmet detection and road safety.",

  tech: ["Python", "OpenCV", "CNN"],

  github:
    "https://github.com/abhileshshriniwas17/Helmet-Mask-Detection-System-and-Alert-System",

   live: "#",
},


];

function Projects() {
  return (
    <section id="projects" className="px-6 lg:px-24 py-24 bg-[#050816]">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold text-white">
          Featured Projects
        </h2>

        <p className="text-gray-400 mt-4 text-lg">
          A collection of AI, analytics, and full-stack projects.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03, y: -10 }}
            transition={{ duration: 0.3 }}
            className="
              relative overflow-hidden rounded-3xl
              border border-white/10
              bg-white/5 backdrop-blur-xl
              p-8 shadow-2xl
              hover:border-cyan-400/40
            "
          >
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/10 blur-[100px]" />

            <h3 className="text-3xl font-bold text-white">
              {project.title}
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              {project.tech.map((item, i) => (
                <span
                  key={i}
                  className="
                    px-4 py-2 rounded-full
                    bg-cyan-500/10
                    border border-cyan-500/20
                    text-cyan-300 text-sm
                  "
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="
                  flex items-center gap-2
                  px-5 py-3 rounded-xl
                  bg-black/40 text-white
                  hover:bg-black/70 transition
                "
              >
                🔗 Source Code
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="
                  flex items-center gap-2
                  px-5 py-3 rounded-xl
                  bg-cyan-500 text-black
                  font-semibold
                  hover:bg-cyan-400 transition
                "
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;