
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-background-dark/90 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/20 text-primary">
          <span className="material-symbols-outlined text-[24px]">local_hospital</span>
        </div>
        <h1 className="text-lg font-bold tracking-tight text-white">DocConnect AI</h1>
      </div>
      <button className="relative group">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-colors">
          <img 
            alt="Profile" 
            className="w-full h-full object-cover" 
            src="https://picsum.photos/seed/doctor/200/200"
          />
        </div>
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background-dark rounded-full"></span>
      </button>
    </header>
  );
};

export default Header;
