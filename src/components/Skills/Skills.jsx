import { motion } from "framer-motion";

const skills = [
  { name: "Python", icon: "🐍" },
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "JavaScript", icon: "🟨" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Machine Learning", icon: "🤖" },
  { name: "Data Analytics", icon: "📊" },
  { name: "AI", icon: "🧠" },
];

function Skills() {
  return (
    <section id="skills" className="px-6 lg:px-24 py-24 bg-[#050816]">
      <h2 className="text-5xl font-bold text-center text-white mb-16">
        Tech Stack
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.08, y: -10 }}
            className="
              p-8
              rounded-3xl
              bg-white/5
              border border-white/10
              backdrop-blur-xl
              text-center
              shadow-xl
            "
          >
            <div className="text-5xl mb-4">{skill.icon}</div>

            <h3 className="text-xl font-semibold text-white">
              {skill.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;