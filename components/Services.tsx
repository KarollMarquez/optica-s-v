
import React from 'react';
import { IconMap } from './Icons';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-black uppercase tracking-widest mb-4">Nuestros Servicios</h2>
            <h3 className="text-5xl font-black text-black leading-tight">Expertos en Salud Visual y Estética Facial</h3>
          </div>
          <p className="text-gray-500 text-lg max-w-sm">
            Combinamos tecnología de punta con la calidez humana que nos caracteriza desde hace dos décadas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const Icon = IconMap[service.icon];
            return (
              <div key={service.id} className="group p-10 rounded-3xl border-2 border-gray-50 hover:border-blue-600/30 hover:shadow-2xl transition-all duration-500 bg-white">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black mb-4 group-hover:text-blue-600 transition-colors">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed text-lg">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
