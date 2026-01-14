
import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Home from './views/Home';
import Tools from './views/Tools';
import Maps from './views/Maps';
import LiveAssistant from './components/LiveAssistant';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [showLive, setShowLive] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case View.Home:
        return <Home onStartGuardia={() => setShowLive(true)} />;
      case View.Tools:
        return <Tools />;
      case View.Maps:
        return <Maps />;
      case View.Profile:
        return (
          <div className="p-6 text-center text-slate-400 h-full flex items-center justify-center">
            Configuración de Perfil (Demo)
          </div>
        );
      default:
        return <Home onStartGuardia={() => setShowLive(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-dark flex justify-center selection:bg-primary selection:text-white">
      <div className="w-full max-w-md bg-background-dark shadow-2xl relative flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-1 pb-24">
          {renderView()}
        </main>

        <Navigation currentView={currentView} setView={setCurrentView} />

        {showLive && <LiveAssistant onClose={() => setShowLive(false)} />}
      </div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up { animation: fade-in-up 0.4s ease-out; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .filled { font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        
        /* Safe Area Padding for mobile */
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom);
        }
      `}</style>
    </div>
  );
};

export default App;
