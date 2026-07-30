
import React, { useState, useEffect } from 'react';
import { WHATSAPP_NUMBER } from '../constants';
import { IconMap } from './Icons';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Refined Logo */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform shadow-md border border-gray-200 overflow-hidden">
              <img src="/images/logo_vistamar.png" alt="Vistamar Óptica" className="w-full h-full object-contain p-1" />
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className={`text-xl font-black tracking-tighter ${isScrolled ? 'text-black' : 'text-white'}`}>VISTAMAR ÓPTICA</span>
            <span className={`text-[8px] font-bold tracking-[0.3em] uppercase ${isScrolled ? 'text-blue-600' : 'text-blue-400'}`}>Estilo & Salud Visual</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-bold uppercase tracking-wider">
          {['Inicio', 'Servicios', 'Probador IA', 'Testimonios', 'Ubicación'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase().replace(' ', '')}`}
              className={`hover:text-blue-600 transition-colors ${isScrolled ? 'text-gray-800' : 'text-white/90'}`}
            >
              {item}
            </a>
          ))}
          <a
            href="https://www.instagram.com/vistamar_optica/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hover:text-blue-600 transition-colors flex items-center justify-center p-2 rounded-full ${isScrolled ? 'text-gray-800' : 'text-white/90'}`}
            title="Instagram"
          >
            <IconMap.instagram className="w-5 h-5" />
          </a>
          <a
            href="https://www.facebook.com/VISTAMAROPTICA1/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hover:text-blue-600 transition-colors flex items-center justify-center p-2 rounded-full ${isScrolled ? 'text-gray-800' : 'text-white/90'}`}
            title="Facebook"
          >
            <IconMap.facebook className="w-5 h-5" />
          </a>
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-black transition-all shadow-md shadow-blue-600/10 active:scale-95"
          >
            WhatsApp
          </a>
        </div>

        <button className={`${isScrolled ? 'text-black' : 'text-white'} md:hidden`}>
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
        </button>
      </div>
    </nav>
  );
};

export default Header;
