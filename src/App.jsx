import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import './index.css';

function SectionSep() {
  return (
    <div className="px-6">
      <div className="section-sep max-w-6xl mx-auto" />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#09090B' }}>
      <Navbar />
      <main>
        <Hero />
        <SectionSep />
        <Experience />
        <SectionSep />
        <Skills />
        <SectionSep />
        <Projects />
        <SectionSep />
        <Education />
        <SectionSep />
        <Contact />
      </main>

      <footer
        className="relative z-10 py-12 text-center"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <p
          className="text-xs tracking-widest uppercase"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: 'rgba(85,85,88,0.6)' }}
        >
          Mohsin Khan Shaik &middot; AI Infrastructure &middot; SRE &middot; Platform Engineering
        </p>
        <p
          className="text-[10px] mt-2"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: 'rgba(85,85,88,0.3)' }}
        >
          Michigan, USA &middot; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
