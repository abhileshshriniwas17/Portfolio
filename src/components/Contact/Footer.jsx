import { motion } from "framer-motion";
import {
  Mail,
  Heart,
  ExternalLink,
  Download,
} from "lucide-react";

function Footer() {
  return (
    <footer className="relative bg-[#050816] border-t border-white/10 py-10 overflow-hidden">
      {/* Background Glow */}

      <div className="absolute left-0 top-0 w-72 h-72 bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-72 h-72 bg-purple-500/10 blur-[140px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-24"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold text-white">
              Abhilesh{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
                Shriniwas
              </span>
            </h2>

            <p className="text-gray-400 mt-3">
              AI Engineer • Full Stack Developer • Data Analyst
            </p>
          </div>

          <div className="flex gap-5">
            {/* GitHub */}

            <a
              href="https://github.com/abhileshshriniwas17"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-cyan-500 hover:scale-110 transition"
            >
              <ExternalLink size={22} />
            </a>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/abhilesh-shriniwas-569254347/"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-blue-500 hover:scale-110 transition"
            >
              <span className="font-bold text-lg">in</span>
            </a>

            {/* Email */}

            <a
              href="mailto:abhileshshriniwas17@gmail.com"
              className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-purple-500 hover:scale-110 transition"
            >
              <Mail size={22} />
            </a>

            {/* Resume */}

            <a
              href="/resume.pdf"
              className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-green-500 hover:scale-110 transition"
            >
              <Download size={22} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Abhilesh Shriniwas. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-gray-500 text-sm">
            Made with <Heart size={16} className="text-red-500" /> using React
            & Tailwind CSS
          </p>
        </div>
      </motion.div>
    </footer>
  );
}

export default Footer;