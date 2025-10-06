import React from 'react';
import Header from './components/Header';
import LeftSidebar from './components/LeftSidebar';
import Hero from './components/sections/Hero';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';

const App: React.FC = () => {
  return (
    <div className="bg-[#0A101E] leading-relaxed text-slate-300 antialiased selection:bg-pink-300 selection:text-pink-900">
      <Header />
      <LeftSidebar />
      
      <main className="relative z-10">
        <Hero />
        <div className="max-w-5xl mx-auto px-6 md:px-10 lg:px-8">
          <Experience />
          <Projects />
          <Skills />
          <Education />
        </div>
        <footer className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-12 text-center text-sm text-slate-500">

        </footer>
      </main>
    </div>
  );
};

export default App;