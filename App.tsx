
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { WhitepaperContent } from './components/WhitepaperContent';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('cover');

  // Handle scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = 'cover';
      
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).offsetHeight;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id') || 'cover';
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex bg-black min-h-screen">
      <Sidebar activeSection={activeSection} />
      
      <main className="flex-1 ml-0 md:ml-64 px-6 py-12 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <WhitepaperContent />
        </div>
        
        <footer className="mt-24 border-t border-zinc-800 pt-12 pb-24 text-zinc-600 font-mono text-xs uppercase tracking-widest text-center">
          UFO ARMY // THE COUNTER-STRUCTURE // MISSION CRITICAL // NO DISCLOSURE WITHOUT STRUCTURE
        </footer>
      </main>
    </div>
  );
};

export default App;
