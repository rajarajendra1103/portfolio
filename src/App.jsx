import React from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen text-white selection:bg-neon-blue selection:text-black">
      <Background />
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12 space-y-14 sm:space-y-24">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="text-center py-6 text-gray-500 glass mt-12">
        <p>© 2025 Raja Rajendra Prasad. Vibe Coding.</p>
      </footer>
    </div>
  );
}

export default App;
