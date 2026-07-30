import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Timeline from "./components/Timeline/Timeline";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Contact/Footer";

import CursorGlow from "./components/CursorGlow/CursorGlow";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import Stars from "./components/Stars/Stars";

function App() {
  return (
    <div className="bg-[#050816] text-white min-h-screen overflow-x-hidden">
      {/* Effects */}

      <ScrollProgress />
      <CursorGlow />
      <Stars />

      {/* Navbar */}

      <Navbar />

      {/* Main Sections */}

      <main>
        <Hero />

        <About />

        <Skills />

        <Projects />

        <Timeline />

        <Contact />
      </main>

      {/* Footer */}

      <Footer />
    </div>
  );
}

export default App;