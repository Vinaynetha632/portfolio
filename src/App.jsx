import Navbar from "./components/Navbar";
import Hero from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-page text-ink">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <footer className="border-t border-[var(--line)] px-5 sm:px-8 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-[var(--muted)]">
          <p className="font-display text-[var(--ink)]">Vinay Tiramdasu</p>
          <p>© {new Date().getFullYear()} · Built with care in Hyderabad</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
