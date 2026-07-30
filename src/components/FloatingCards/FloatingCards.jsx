import { motion } from "framer-motion";

const tech = [
  "React",
  "Python",
  "AI",
  "Node.js",
  "ML",
];

function FloatingCards() {
  return (
    <>
      {tech.map((item, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 3 + index,
            repeat: Infinity,
          }}
          style={{
  right: `${40 + index * 100}px`,
  top: `${120 + index * 80}px`,
}}
        >
          {item}
        </motion.div>
      ))}
    </>
  );
}

export default FloatingCards;