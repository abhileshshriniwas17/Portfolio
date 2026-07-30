import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Award,
  Code,
} from "lucide-react";

const timelineData = [
  {
    year: "2021",
    title: "Started Diploma in Computer Engineering",
    company: "Jaihind Polytechnic, Pune",
    description:
      "Began my journey in programming, databases, networking, and software development.",
    icon: GraduationCap,
  },

  {
    year: "2024",
    title: "Completed Diploma (83.13%)",
    company: "Jaihind Polytechnic, Pune",
    description:
      "Successfully completed my diploma and strengthened my technical foundation.",
    icon: Award,
  },

  {
    year: "2024",
    title: "Started B.Tech CSE (AI & Analytics)",
    company: "MIT-ADT University, Pune",
    description:
      "Focused on Artificial Intelligence, Machine Learning, Data Science, and analytics.",
    icon: GraduationCap,
  },

  {
    year: "2025",
    title: "MERN Stack Internship",
    company: "Omegasoft Technologies",
    description:
      "Worked with React, Node.js, Express, and MongoDB to build modern web applications.",
    icon: Briefcase,
  },

  {
    year: "2026",
    title: "Built AI Projects",
    company: "Personal Projects",
    description:
      "Developed Legal AI, WeatherSphere, AI Interview Simulator, Sentinel AI, and more.",
    icon: Code,
  },

  {
    year: "2027",
    title: "B.Tech Graduation",
    company: "MIT-ADT University, Pune",
    description:
      "Expected graduation with specialization in AI and Analytics.",
    icon: GraduationCap,
  },
];

function Timeline() {
  return (
    <section className="relative px-6 lg:px-24 py-24 bg-[#050816] overflow-hidden">

      {/* Heading */}

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl font-bold text-white">
          My Journey
        </h2>

        <p className="text-gray-400 mt-4 text-lg">
          Education, internships, and projects that shaped my career.
        </p>
      </motion.div>

      {/* Vertical line */}

      <div className="absolute left-1/2 top-56 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500 to-purple-600 hidden lg:block" />

      <div className="space-y-16">

        {timelineData.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`flex items-center ${
                index % 2 === 0
                  ? "lg:flex-row"
                  : "lg:flex-row-reverse"
              } flex-col gap-8`}
            >
              {/* Card */}

              <div className="w-full lg:w-[45%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl hover:border-cyan-400/40 transition">

                <span className="text-cyan-400 font-bold text-xl">
                  {item.year}
                </span>

                <h3 className="text-2xl text-white font-bold mt-3">
                  {item.title}
                </h3>

                <h4 className="text-purple-300 mt-2">
                  {item.company}
                </h4>

                <p className="text-gray-400 mt-4 leading-7">
                  {item.description}
                </p>

              </div>

              {/* Center icon */}

              <div className="z-10 w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.5)]">
                <Icon size={28} className="text-white" />
              </div>

              {/* Empty space */}

              <div className="hidden lg:block w-[45%]" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Timeline;