
import React from 'react';
import { IconMap } from './Icons';

interface HeroProps {
  onOpenBooking: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="inicio" className="relative h-[90vh] min-h-[650px] flex items-center overflow-hidden bg-zinc-950">
      {/* High-quality aspirational background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=2070&auto=format&fit=crop" 
          alt="Modern Eye Care" 
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent h-1/3 bottom-0"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28 pb-12 md:pt-36">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-blue-600/10 text-blue-500 px-4 py-1.5 rounded-full border border-blue-600/30 backdrop-blur-md">
            <IconMap.check className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-widest">Excelencia Clínica & Estilo Personal</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight">
            Tu Estilo Define <br />
            <span className="text-blue-600">Tu Mirada.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed opacity-90">
            En Vistamar Óptica transformamos la salud visual en una experiencia de diseño. Te acompañamos con precisión, estilo y elegancia en Barranquilla.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={onOpenBooking}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl text-base font-black hover:bg-white hover:text-black transition-all shadow-xl shadow-blue-600/20 active:scale-95"
            >
              Agendar Cita en Línea
            </button>
            <a 
              href="#probadoria"
              className="bg-white/5 backdrop-blur-xl text-white border-2 border-white/10 px-8 py-4 rounded-xl text-base font-black hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              Probar Monturas IA <IconMap.arrow className="w-4 h-4" />
            </a>
          </div>
          
          <div className="flex items-center gap-6 pt-10 border-t border-white/5">
            <div className="flex -space-x-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-zinc-900 overflow-hidden bg-zinc-800">
                  <img src={`https://i.pravatar.cc/150?u=${i + 40}`} className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full bg-blue-600 border-2 border-zinc-900 flex items-center justify-center text-[10px] font-black text-white">+10k</div>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-sm uppercase tracking-tighter">Confianza Local</span>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Éxito Murillo, Barranquilla</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
