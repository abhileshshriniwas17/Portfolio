import { motion } from "framer-motion";

function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      {/* Gradient */}

      <div className="absolute inset-0 bg-[#050816]" />

      {/* Blue Orb */}

      <motion.div
        animate={{
          x: [0, 200, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="
          absolute
          top-[-200px]
          left-[-200px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-cyan-500/20
          blur-[180px]
        "
      />

      {/* Purple Orb */}

      <motion.div
        animate={{
          x: [0, -150, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-[-250px]
          right-[-250px]
          w-[600px]
          h-[600px]
          rounded-full
          bg-purple-500/20
          blur-[180px]
        "
      />
    </div>
  );
}

export default Background;