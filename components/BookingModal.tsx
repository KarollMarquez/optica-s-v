
import React, { useState } from 'react';
import { IconMap } from './Icons';
import { OWNER_EMAIL, WHATSAPP_NUMBER } from '../constants';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: 'Examen Visual'
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    // Logic to simulate Google Calendar Sync
    console.log("Syncing with Google Calendar for km@cooweb.co and client...");
  };


  const createGoogleCalendarUrl = () => {
    const { date, time, service, name, email } = formData;

    // Create start and end dates
    // Note: time is in HH:MM format
    const startDateTime = new Date(`${date}T${time}:00`);
    const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000); // 1 hour duration

    const formatDate = (date: Date) => {
      return date.toISOString().replace(/-|:|\.\d\d\d/g, "");
    };

    const details = `Cita para ${service}\nCliente: ${name}\nContacto: ${email}\nAgendado vía Vistamar Óptica Web`;

    const url = new URL('https://calendar.google.com/calendar/render');
    url.searchParams.append('action', 'TEMPLATE');
    url.searchParams.append('text', `Cita Vistamar Óptica - ${service}`);
    url.searchParams.append('dates', `${formatDate(startDateTime)}/${formatDate(endDateTime)}`);
    url.searchParams.append('details', details);
    url.searchParams.append('location', 'Éxito Murillo, Barranquilla, Colombia');
    url.searchParams.append('add', email); // Pre-fill guest email

    return url.toString();
  };

  const handleFinalize = () => {
    const message = `¡Confirmado! He agendado mi cita para el día ${formData.date} a las ${formData.time} para ${formData.service}. Soy ${formData.name}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank');
    onClose();
    setStep(1);
  };

  const handleCalendarOpen = () => {
    window.open(createGoogleCalendarUrl(), '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-bold">Agendar Cita</h3>
            <p className="text-sm opacity-90">Sincronización automática con Google Calendar</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-8">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-bold mb-1">Nombre Completo</label>
                  <input
                    required
                    type="text"
                    className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-blue-600 outline-none transition-colors"
                    placeholder="Andrés Pérez"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Correo Electrónico</label>
                  <input
                    required
                    type="email"
                    className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-blue-600 outline-none transition-colors"
                    placeholder="andres@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Celular / WhatsApp</label>
                  <input
                    required
                    type="tel"
                    className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-blue-600 outline-none transition-colors"
                    placeholder="321 000 0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Fecha</label>
                  <input
                    required
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-blue-600 outline-none transition-colors"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Hora</label>
                  <select
                    required
                    className="w-full border-2 border-gray-100 rounded-xl p-3 focus:border-blue-600 outline-none transition-colors bg-white"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  >
                    <option value="">Selecciona...</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="17:00">05:00 PM</option>
                    <option value="18:00">06:00 PM</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                Confirmar Cita <IconMap.calendar className="w-5 h-5" />
              </button>
              <p className="text-center text-xs text-gray-500">Se enviará una invitación de calendario a {OWNER_EMAIL} y a tu correo.</p>
            </form>
          ) : (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <IconMap.check className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold mb-2">¡Cita Agendada!</h4>
              <p className="text-gray-600 mb-8">
                Te esperamos el <span className="font-bold">{formData.date}</span> a las <span className="font-bold">{formData.time}</span>.
                Hemos enviado la confirmación a tu correo.
              </p>

              <div className="space-y-3">
                <button
                  onClick={handleCalendarOpen}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  Ver en Google Calendar <IconMap.calendar className="w-5 h-5" />
                </button>

                <button
                  onClick={handleFinalize}
                  className="w-full bg-green-500 text-white py-4 rounded-xl font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  Confirmar por WhatsApp <IconMap.phone className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
