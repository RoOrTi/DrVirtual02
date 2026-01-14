
import React, { useState } from 'react';
import * as gemini from '../services/geminiService';

const Tools: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [resultText, setResultText] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, action: 'analyze' | 'edit' | 'animate') => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(',')[1];
      try {
        if (action === 'analyze') {
          const res = await gemini.analyzeHealthImage(base64, "Describe cualquier anomalía visible en esta imagen médica o síntoma visible en la piel. Sé profesional.");
          setResultText(res || 'No se pudo analizar');
        } else if (action === 'edit') {
          const res = await gemini.editMedicalImage(base64, "Add a professional medical annotations overlay highlighting important areas.");
          setResultImage(res);
        } else if (action === 'animate') {
          const res = await gemini.generateHealthVisualization(base64, "Animate the biological process shown in this image to better understand how it works.");
          setVideoUrl(res);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="px-4 py-6 flex flex-col gap-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-white">IA Health Tools</h2>
      <p className="text-slate-400 -mt-4">Herramientas avanzadas para tu bienestar.</p>

      <div className="grid grid-cols-1 gap-4">
        {/* Analysis */}
        <div className="p-4 rounded-2xl bg-surface-dark border border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-primary">document_scanner</span>
            <h3 className="font-bold text-white">Analizar Síntoma/Estudio</h3>
          </div>
          <label className="block w-full cursor-pointer bg-white/5 border border-white/10 border-dashed rounded-xl py-8 text-center hover:bg-white/10 transition-colors">
            <span className="text-slate-400 text-sm">Subir foto para análisis</span>
            <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'analyze')} />
          </label>
        </div>

        {/* Video Visualization */}
        <div className="p-4 rounded-2xl bg-surface-dark border border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-primary">movie</span>
            <h3 className="font-bold text-white">Animar Anatomía (Veo)</h3>
          </div>
          <label className="block w-full cursor-pointer bg-white/5 border border-white/10 border-dashed rounded-xl py-8 text-center hover:bg-white/10 transition-colors">
            <span className="text-slate-400 text-sm">Convertir imagen médica en video educativo</span>
            <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'animate')} />
          </label>
        </div>
      </div>

      {loading && (
        <div className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-white font-bold">Procesando con IA...</p>
          <p className="text-slate-400 text-sm">Esto puede tardar unos segundos</p>
        </div>
      )}

      {/* Results Modal-like Overlay */}
      {(resultText || resultImage || videoUrl) && (
        <div className="fixed inset-0 z-[70] bg-black/80 flex items-center justify-center p-4">
          <div className="bg-surface-dark rounded-3xl w-full max-w-sm overflow-hidden border border-white/10">
            <div className="p-4 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-bold text-white">Resultado IA</h3>
              <button 
                onClick={() => { setResultText(null); setResultImage(null); setVideoUrl(null); }}
                className="p-1 hover:bg-white/5 rounded-full"
              >
                <span className="material-symbols-outlined text-white">close</span>
              </button>
            </div>
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {resultText && <p className="text-slate-200 leading-relaxed">{resultText}</p>}
              {resultImage && <img src={resultImage} alt="Result" className="w-full rounded-xl" />}
              {videoUrl && (
                <video controls autoPlay loop className="w-full rounded-xl">
                  <source src={videoUrl} type="video/mp4" />
                </video>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tools;
