import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight } from "lucide-react";

function Hero() {
  return (
   <section
  id="hero"
  className="relative min-h-screen flex items-center justify-center px-6 lg:px-24 overflow-hidden bg-[#050816]"
>

      {/* Background Glow */}

      <div className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] bg-cyan-500/20 blur-[180px] rounded-full" />

      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-purple-600/20 blur-[180px] rounded-full" />

      {/* Grid */}

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff10 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff10 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main Container */}

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full gap-16">

        {/* Left Side */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl"
        >
          <p className="text-cyan-400 text-xl mb-4">
            Hello, I'm
          </p>

          <h1 className="text-6xl md:text-8xl font-bold text-white">
            Abhilesh
          </h1>

          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text">
            Shriniwas
          </h1>

          <div className="mt-6 text-2xl md:text-3xl text-gray-300 h-12">
            <TypeAnimation
              sequence={[
                "AI Engineer",
                2000,
                "Machine Learning Developer",
                2000,
                "Full Stack Developer",
                2000,
                "Data Analyst",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-8 text-gray-400 text-lg leading-8 max-w-2xl">
            Passionate B.Tech CSE (AI & Analytics) student building intelligent
            systems, machine learning applications, and modern web experiences.
          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-5">

            {/* View Projects */}

            <a
              href="#projects"
              className="
                px-8 py-4
                rounded-2xl
                bg-cyan-500
                hover:bg-cyan-400
                hover:scale-105
                transition
                duration-300
                shadow-lg
                shadow-cyan-500/30
                inline-block
              "
            >
              View Projects
            </a>

            {/* Download Resume */}

            <a
              href="/AS%20CV.pdf"
              download
              className="
                px-8 py-4
                rounded-2xl
                border
                border-gray-600
                flex
                items-center
                gap-2
                hover:bg-white/10
                hover:scale-105
                transition
                duration-300
              "
            >
              Download Resume
              <ArrowRight size={18} />
            </a>

          </div>
        </motion.div>

        {/* Right Side */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative w-[400px] h-[400px] lg:w-[550px] lg:h-[550px] flex items-center justify-center"
        >

          {/* Outer Ring */}

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[420px] h-[420px] border border-cyan-500/30 rounded-full"
          />

          {/* Inner Ring */}

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[320px] h-[320px] border border-purple-500/30 rounded-full"
          />

          {/* Glow */}

          <div className="absolute w-[180px] h-[180px] rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 blur-[100px] opacity-70" />

          {/* Center Circle */}

          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="w-[120px] h-[120px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_60px_rgba(34,211,238,0.7)]"
          />

          {/* Glass Card */}

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute bottom-10 right-0 bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl"
          >
            <h3 className="text-white text-lg font-semibold">
  Currently Building
</h3>

            <p className="text-cyan-400 mt-2 font-medium text-lg">
             ⚖️ LegalMind AI
            </p>

            <p className="text-gray-400 text-sm mt-1">
             AI-Powered Indian Legal Intelligence Platform
            </p>

            <div className="mt-4 w-56 h-2 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full w-[40%] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
            </div>

            <p className="text-right mt-2 text-cyan-400 text-sm">
            In Progress
            </p>

            <p className="text-right mt-2 text-cyan-400 text-sm">
              40%
            </p>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;