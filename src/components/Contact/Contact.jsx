import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Send,
  ExternalLink,
} from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="relative px-6 lg:px-24 py-24 bg-[#050816] overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[180px] rounded-full"></div>

      {/* Heading */}

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white">
          Get In{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
            Touch
          </span>
        </h2>

        <p className="text-gray-400 mt-5 text-lg">
          Let's build something amazing together 🚀
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-10 relative z-10">
        {/* Left Card */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <h3 className="text-3xl font-bold text-white mb-8">
            Contact Information
          </h3>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="text-cyan-400" />

              <span className="text-gray-300">
                abhileshshriniwas17@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-cyan-400" />

              <span className="text-gray-300">
                +91 9322590649
              </span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-cyan-400" />

              <span className="text-gray-300">
                Pune, Maharashtra, India
              </span>
            </div>
          </div>

          {/* Social Links */}

          <div className="flex gap-5 mt-10">
            {/* GitHub */}

            <a
              href="https://github.com/abhileshshriniwas17"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-cyan-500 hover:scale-110 transition"
            >
              <ExternalLink />
            </a>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/abhilesh-shriniwas-569254347/"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-blue-500 hover:scale-110 transition text-white text-xl"
            >
              in
            </a>

            {/* Resume */}

            <a
              href="/resume.pdf"
              className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-purple-500 hover:scale-110 transition"
            >
              <Download />
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}

        <motion.form
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-6"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-2xl bg-black/30 border border-white/10 text-white outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-2xl bg-black/30 border border-white/10 text-white outline-none"
          />

          <textarea
            rows={6}
            placeholder="Your Message"
            className="w-full p-4 rounded-2xl bg-black/30 border border-white/10 text-white outline-none resize-none"
          />

          <button
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center gap-3 hover:scale-105 transition text-white font-semibold"
          >
            <Send size={18} />
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;