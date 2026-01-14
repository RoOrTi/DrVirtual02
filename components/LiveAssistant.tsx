
import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const LiveAssistant: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [transcription, setTranscription] = useState('');
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<{ input: AudioContext; output: AudioContext } | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef(new Set<AudioBufferSourceNode>());

  const startSession = async () => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    const inputAudioContext = new AudioContext({ sampleRate: 16000 });
    const outputAudioContext = new AudioContext({ sampleRate: 24000 });
    audioContextRef.current = { input: inputAudioContext, output: outputAudioContext };

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          setIsActive(true);
          const source = inputAudioContext.createMediaStreamSource(stream);
          const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
          scriptProcessor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const int16 = new Int16Array(inputData.length);
            for (let i = 0; i < inputData.length; i++) {
              int16[i] = inputData[i] * 32768;
            }
            const pcmBlob = {
              data: encode(new Uint8Array(int16.buffer)),
              mimeType: 'audio/pcm;rate=16000',
            };
            sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
          };
          source.connect(scriptProcessor);
          scriptProcessor.connect(inputAudioContext.destination);
        },
        onmessage: async (message) => {
          if (message.serverContent?.outputTranscription) {
            setTranscription(prev => prev + ' ' + message.serverContent.outputTranscription.text);
          }
          
          const audioBase64 = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
          if (audioBase64) {
            const ctx = audioContextRef.current!.output;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            const buffer = await decodeAudioData(decode(audioBase64), ctx, 24000, 1);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            sourcesRef.current.add(source);
            source.onended = () => sourcesRef.current.delete(source);
          }

          if (message.serverContent?.interrupted) {
            sourcesRef.current.forEach(s => s.stop());
            sourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
        },
        onclose: () => setIsActive(false),
        onerror: (e) => console.error('Live error:', e)
      },
      config: {
        responseModalities: [Modality.AUDIO],
        outputAudioTranscription: {},
        systemInstruction: "Eres un asistente médico virtual empático y profesional. Ayudas a los pacientes con sus síntomas y les recomiendas si deben ir a una guardia presencial."
      }
    });

    sessionRef.current = await sessionPromise;
  };

  useEffect(() => {
    startSession();
    return () => {
      sessionRef.current?.close();
      audioContextRef.current?.input.close();
      audioContextRef.current?.output.close();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[60] bg-background-dark flex flex-col items-center justify-center p-6">
      <div className="absolute top-6 right-6">
        <button onClick={onClose} className="p-2 bg-white/10 rounded-full text-white">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="relative mb-12">
        <div className={`w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center ${isActive ? 'animate-pulse' : ''}`}>
          <div className={`w-24 h-24 rounded-full bg-primary/40 flex items-center justify-center ${isActive ? 'animate-ping' : ''}`}>
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/50">
              <span className="material-symbols-outlined text-white text-3xl">mic</span>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-2">Asistente en vivo</h2>
      <p className="text-slate-400 text-center mb-8 max-w-xs">
        Habla con naturalidad. Estoy aquí para escucharte y ayudarte con tus dudas de salud.
      </p>

      <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[150px] max-h-[300px] overflow-y-auto">
        <p className="text-primary font-bold text-xs uppercase tracking-widest mb-2">Transcripción</p>
        <p className="text-slate-200 leading-relaxed italic">
          {transcription || "Escuchando..."}
        </p>
      </div>

      <button 
        onClick={onClose}
        className="mt-12 w-full max-w-xs py-4 rounded-xl bg-red-500/10 text-red-500 font-bold border border-red-500/20"
      >
        Finalizar Consulta
      </button>
    </div>
  );
};

export default LiveAssistant;
