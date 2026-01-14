
import React from 'react';

interface HomeProps {
  onStartGuardia: () => void;
}

const Home: React.FC<HomeProps> = ({ onStartGuardia }) => {
  return (
    <div className="flex flex-col gap-6 pt-6 animate-fade-in-up">
      {/* Greeting */}
      <section className="px-4">
        <h2 className="text-3xl font-extrabold leading-tight text-white">
          Hola, Martín. <br/>
          <span className="text-slate-400 font-medium text-2xl">¿Cómo te sentís hoy?</span>
        </h2>
      </section>

      {/* Hero Card */}
      <section className="px-4">
        <div className="relative overflow-hidden rounded-2xl bg-surface-dark border border-white/5 h-[280px]">
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
          <img 
            className="absolute inset-0 w-full h-full object-cover"
            src="https://picsum.photos/seed/doc-hero/800/600"
            alt="Doctor Hero"
          />
          <div className="absolute inset-0 z-20 flex flex-col justify-end p-5">
            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/20 backdrop-blur-sm border border-green-500/30 text-green-300 text-xs font-semibold mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Guardia Activa
              </span>
              <h3 className="text-white text-xl font-bold leading-tight mb-1">Consultá con un médico ahora</h3>
              <p className="text-gray-200 text-sm font-medium">Tiempo de espera estimado: &lt; 5 min</p>
            </div>
            <button 
              onClick={onStartGuardia}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 active:scale-[0.98] transition-all text-background-dark font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-primary/25"
            >
              <span className="material-symbols-outlined">videocam</span>
              <span>Iniciar Guardia IA</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="px-4">
        <div className="flex items-center justify-between p-4 rounded-xl bg-surface-dark border border-white/5">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500/10 text-blue-400">
              <span className="material-symbols-outlined">medical_services</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white">Médicos en línea</span>
              <span className="text-xs text-slate-400">Listos para atenderte</span>
            </div>
          </div>
          <div className="text-right">
            <span className="block text-xl font-bold text-white tabular-nums">42</span>
            <span className="text-xs font-medium text-green-400">● Activos</span>
          </div>
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Especialidades</h3>
          <button className="text-sm font-semibold text-primary">Ver todas</button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: 'Clínica Médica', desc: 'Gripe, Alergias, etc.', icon: 'stethoscope', color: 'orange' },
            { name: 'Pediatría', desc: 'Fiebre, Control, etc.', icon: 'child_care', color: 'blue' },
            { name: 'Nutrición', desc: 'Dietas, Control de peso', icon: 'nutrition', color: 'green' },
            { name: 'Salud Mental', desc: 'Ansiedad, Estrés', icon: 'psychology', color: 'purple' },
          ].map((item, idx) => (
            <button key={idx} className="group flex flex-col p-4 rounded-2xl bg-surface-dark border border-white/5 hover:border-primary/50 transition-colors text-left">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform bg-${item.color}-900/30 text-${item.color}-400`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <span className="font-bold text-white">{item.name}</span>
              <span className="text-xs text-slate-400 mt-1">{item.desc}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-4 pb-6">
        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 flex items-start gap-4">
          <span className="material-symbols-outlined text-primary pt-1">verified_user</span>
          <div>
            <h4 className="text-sm font-bold text-white mb-1">Profesionales Verificados</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Todos nuestros médicos cuentan con matrícula habilitante validada por el Ministerio de Salud.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Appointment */}
      <section className="px-4 mb-8">
        <h3 className="text-lg font-bold text-white mb-3">Próximo Turno</h3>
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-dark border border-white/5">
          <div className="w-12 h-12 rounded-full bg-slate-700 overflow-hidden shrink-0">
            <img src="https://picsum.photos/seed/doctor2/200/200" alt="Dr" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">Dra. Clara M.</p>
            <p className="text-xs text-slate-400">Cardiología • Jueves 24, 15:00hs</p>
          </div>
          <button className="shrink-0 p-2 text-primary hover:bg-primary/10 rounded-full">
            <span className="material-symbols-outlined">videocam</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
