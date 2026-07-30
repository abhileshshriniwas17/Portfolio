import { Home, User, FolderGit2, Mail } from "lucide-react";

function Navbar() {
  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50">
      <div
        className="
          flex items-center gap-8
          px-8 py-4
          rounded-full
          bg-white/5
          backdrop-blur-xl
          border border-white/10
        "
      >
        <a href="#hero" className="text-white hover:text-cyan-400 transition">
          <Home size={24} />
        </a>

        <a href="#about" className="text-white hover:text-cyan-400 transition">
          <User size={24} />
        </a>

        <a
          href="#projects"
          className="text-white hover:text-cyan-400 transition"
        >
          <FolderGit2 size={24} />
        </a>

        <a
          href="#contact"
          className="text-white hover:text-cyan-400 transition"
        >
          <Mail size={24} />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;