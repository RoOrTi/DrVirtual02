
import React from 'react';
import { View } from '../types';

interface NavigationProps {
  currentView: View;
  setView: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: View.Home, icon: 'home', label: 'Inicio' },
    { id: View.Tools, icon: 'magic_button', label: 'IA Tools' },
    { id: View.Maps, icon: 'map', label: 'Centros' },
    { id: View.Profile, icon: 'person', label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#1a140c]/90 backdrop-blur-lg border-t border-white/5 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-colors ${
              currentView === item.id ? 'text-primary' : 'text-slate-400'
            }`}
          >
            <span className={`material-symbols-outlined ${currentView === item.id ? 'filled' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
