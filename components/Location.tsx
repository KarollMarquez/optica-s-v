
import React from 'react';
import { IconMap } from './Icons';
import { OPTICA_ADDRESS, WHATSAPP_NUMBER } from '../constants';

const Location: React.FC = () => {
  return (
    <section id="ubicación" className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-blue-600 font-black uppercase tracking-widest mb-4">Visítanos en Barranquilla</h2>
          <h3 className="text-5xl font-black mb-10">Donde la Salud y el Estilo se Encuentran</h3>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-14 h-14 bg-blue-600/20 text-blue-500 rounded-2xl flex items-center justify-center shrink-0">
                <IconMap.mapPin className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Dirección</h4>
                <p className="text-gray-400 text-lg">{OPTICA_ADDRESS}</p>
                <a
                  href="https://maps.google.com/?q=%C3%89xito+Murillo+Barranquilla"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 font-bold hover:underline mt-1 inline-block"
                >
                  Ver en Google Maps
                </a>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 bg-blue-600/20 text-blue-500 rounded-2xl flex items-center justify-center shrink-0">
                <IconMap.clock className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Horarios de Atención</h4>
                <div className="grid grid-cols-2 gap-4 text-gray-400">
                  <p>Lunes - Viernes:</p> <p>9:00 AM - 7:00 PM</p>
                  <p>Sábados y Domingos:</p> <p>9:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 bg-blue-600/20 text-blue-500 rounded-2xl flex items-center justify-center shrink-0">
                <IconMap.phone className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">WhatsApp Directo</h4>
                <p className="text-gray-400 text-lg mb-4">Escríbenos para consultas rápidas o emergencias visuales.</p>
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`}
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
                >
                  Hablar con un Experto
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden h-[600px] shadow-2xl border-8 border-white/5">
          {/* Mockup Map for Éxito Murillo, Barranquilla */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.36442654313!2d-74.8016422!3d10.9357608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef42da1fa9db6cb%3A0x88f28fa9fe32f6b3!2sÉxito%20Murillo!5e0!3m2!1ses!2sco!4v1700000000000!5m2!1ses!2sco"
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
            allowFullScreen 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Location;
