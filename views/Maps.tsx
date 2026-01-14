
import React, { useState, useEffect } from 'react';
import * as gemini from '../services/geminiService';

const Maps: React.FC = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [results, setResults] = useState<{ text: string; links: any[] } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLocation({ lat: -34.6037, lng: -58.3816 }) // Default to BA
    );
  }, []);

  const searchClinics = async () => {
    if (!location) return;
    setLoading(true);
    try {
      const res = await gemini.findNearbyClinics(location.lat, location.lng, "Hospitales y clínicas de guardia abiertas ahora cerca de mi");
      setResults(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6 flex flex-col gap-6 h-full">
      <h2 className="text-2xl font-bold text-white">Centros de Atención</h2>
      <p className="text-slate-400 -mt-4">Encuentra ayuda presencial inmediata.</p>

      <button 
        onClick={searchClinics}
        disabled={loading}
        className="w-full py-4 rounded-xl bg-primary text-background-dark font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
      >
        <span className="material-symbols-outlined">near_me</span>
        {loading ? 'Buscando...' : 'Buscar Centros Cercanos'}
      </button>

      {results && (
        <div className="flex flex-col gap-4 animate-fade-in">
          <div className="p-4 rounded-2xl bg-surface-dark border border-white/5">
            <p className="text-slate-200 text-sm leading-relaxed mb-4">{results.text}</p>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-bold text-primary uppercase">Fuentes de Google Maps</p>
              {results.links.map((chunk: any, i: number) => (
                <a 
                  key={i} 
                  href={chunk.maps?.uri || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <span className="text-xs text-white font-medium truncate pr-4">{chunk.maps?.title || 'Ver en el mapa'}</span>
                  <span className="material-symbols-outlined text-sm text-primary">open_in_new</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Map Placeholder */}
      <div className="flex-1 min-h-[250px] bg-surface-dark rounded-2xl overflow-hidden border border-white/5 flex items-center justify-center relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/map/800/800')] bg-cover bg-center"></div>
        <div className="z-10 text-center p-6">
          <span className="material-symbols-outlined text-slate-500 text-5xl mb-2">map</span>
          <p className="text-slate-400 text-sm italic">Mapa interactivo limitado en esta demo</p>
        </div>
      </div>
    </div>
  );
};

export default Maps;
