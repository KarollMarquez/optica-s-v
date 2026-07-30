
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import VirtualTryOn from './components/VirtualTryOn';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import BookingModal from './components/BookingModal';
import { IconMap } from './components/Icons';
import { WHATSAPP_NUMBER } from './constants';

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white selection:bg-blue-600 selection:text-white">
      <Header />
      
      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        
        {/* Differential Section */}
        <section className="bg-blue-600 py-12">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            <div className="space-y-1">
              <h4 className="text-3xl md:text-4xl font-black">20+</h4>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Años Experiencia</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-3xl md:text-4xl font-black">10k+</h4>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Pacientes Felices</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-3xl md:text-4xl font-black">100%</h4>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Adaptación</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-3xl md:text-4xl font-black">IA</h4>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Tech Probador</p>
            </div>
          </div>
        </section>

        <Services />
        
        <VirtualTryOn />
        
        <Testimonials />
        
        <Location />
      </main>

      <footer className="bg-zinc-950 text-white py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 pb-12 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                <IconMap.eye className="w-7 h-7" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-black tracking-tighter">VISTAMAR ÓPTICA</span>
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-600">Estilo & Salud Visual</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-10 text-xs font-black uppercase tracking-widest text-gray-500">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacidad</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Términos</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Garantía</a>
              <a href="#inicio" className="hover:text-blue-600 transition-colors">Volver Arriba</a>
            </div>
          </div>
          <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-[10px] font-bold uppercase tracking-widest">
            <p>© 2026 Vistamar Óptica. Hecho con precisión en Barranquilla.</p>
            <div className="flex gap-4">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                title="WhatsApp"
              >
                <IconMap.phone className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/vistamar_optica/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                title="Instagram"
              >
                <IconMap.instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/VISTAMAROPTICA1/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                title="Facebook"
              >
                <IconMap.facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white p-4 rounded-full shadow-2xl shadow-blue-600/30 hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
      >
        <IconMap.phone className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 font-bold whitespace-nowrap">¿Necesitas ayuda?</span>
      </a>

      {/* Modals */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </div>
  );
};

export default App;
