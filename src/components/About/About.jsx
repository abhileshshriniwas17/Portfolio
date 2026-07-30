import { GraduationCap, MapPin, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

function About() {
  return (
   <section id="about" className="px-6 lg:px-24 py-20 bg-[#050816]">
      <div>

        {/* About Card */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            rounded-3xl
            p-8
            shadow-2xl
            hover:border-cyan-500/30
            transition-all
            duration-300
          "
        >
          <h2 className="text-4xl font-bold text-white mb-8">
            About Me
          </h2>

          <p className="text-gray-400 leading-8 text-lg">
            I'm a B.Tech CSE (AI & Analytics) student passionate about
            Artificial Intelligence, Machine Learning, Data Analytics,
            and Full-Stack Development. I enjoy building intelligent
            systems and transforming ideas into real-world solutions.
          </p>

          <div className="mt-8 space-y-5">

            <div className="flex items-center gap-4 bg-black/20 p-4 rounded-2xl">
              <MapPin className="text-cyan-400" />
              <span className="text-gray-300">
                Pune, Maharashtra, India
              </span>
            </div>

            <div className="flex items-center gap-4 bg-black/20 p-4 rounded-2xl">
              <GraduationCap className="text-cyan-400" />
              <span className="text-gray-300">
                MIT-ADT University, Pune
              </span>
            </div>

            <div className="flex items-center gap-4 bg-black/20 p-4 rounded-2xl">
              <Briefcase className="text-cyan-400" />
              <span className="text-gray-300">
                Expected Graduation: 2027
              </span>
            </div>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">

            <div className="bg-black/30 rounded-2xl p-5 text-center border border-white/10">
              <h3 className="text-cyan-400 text-3xl font-bold">10+</h3>
              <p className="text-gray-400 text-sm mt-2">Projects</p>
            </div>

            <div className="bg-black/30 rounded-2xl p-5 text-center border border-white/10">
              <h3 className="text-cyan-400 text-3xl font-bold">5+</h3>
              <p className="text-gray-400 text-sm mt-2">Technologies</p>
            </div>

            <div className="bg-black/30 rounded-2xl p-5 text-center border border-white/10">
              <h3 className="text-cyan-400 text-3xl font-bold">3+</h3>
              <p className="text-gray-400 text-sm mt-2">Internships</p>
            </div>

            <div className="bg-black/30 rounded-2xl p-5 text-center border border-white/10">
              <h3 className="text-cyan-400 text-3xl font-bold">8.00/10</h3>
              <p className="text-gray-400 text-sm mt-2">CGPA</p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;