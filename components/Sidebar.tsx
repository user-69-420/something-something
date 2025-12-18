
import React from 'react';

interface SidebarProps {
  activeSection: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection }) => {
  const navItems = [
    { id: 'cover', label: 'Cover' },
    { id: 'summary', label: '01. Executive Summary' },
    { id: 'problem', label: '02. The Disclosure Problem' },
    { id: 'why-now', label: '03. Why Now' },
    { id: 'what-is', label: '04. What is UFO ARMY?' },
    { id: 'ecosystem', label: '05. Ecosystem Overview' },
    { id: 'values', label: '06. Guiding Values' },
    { id: 'token-role', label: '07. Token Role & Utilities' },
    { id: 'missions', label: '08. Utility in Action — Missions' },
    { id: 'specifications', label: '09. Token Specifications' },
    { id: 'philosophy', label: '10. Tokenomics & Design' },
    { id: 'roles', label: '11. Participant Roles' },
    { id: 'governance', label: '12. Governance' },
    { id: 'roadmap', label: '13. Roadmap' },
    { id: 'legal', label: 'Legal Disclosures' },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 40;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="hidden md:flex flex-col w-64 h-screen fixed top-0 left-0 bg-zinc-950 border-r border-zinc-800 p-6 overflow-y-auto z-50">
      <div className="mb-10">
        <h1 className="font-display font-black text-xl leading-none text-white tracking-tighter">
          UFO <span className="text-cyan-400">ARMY</span>
        </h1>
        <p className="font-mono text-[10px] text-zinc-500 mt-2 uppercase tracking-widest">
          Version 2.0 // 2025
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <p className="font-mono text-[10px] text-zinc-600 mb-2 uppercase tracking-widest px-2">Table of Contents</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`text-left px-3 py-2 text-sm transition-all rounded duration-200 border-l-2 ${
              activeSection === item.id 
                ? 'bg-zinc-900 text-cyan-400 border-cyan-400 font-bold' 
                : 'text-zinc-400 border-transparent hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-auto pt-8 border-t border-zinc-900">
        <div className="bg-zinc-900/50 p-3 rounded-lg border border-zinc-800">
          <p className="font-mono text-[10px] text-zinc-500 uppercase">Clearance Level</p>
          <p className="font-display text-xs text-red-500 font-bold mt-1 tracking-widest animate-pulse">
            TOP SECRET // EYES ONLY
          </p>
        </div>
      </div>
    </nav>
  );
};
