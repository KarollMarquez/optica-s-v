
import React, { useState, useRef } from 'react';
import { IconMap } from './Icons';
import { Frame, GlassesPosition } from '../types';
import { INITIAL_FRAMES, WHATSAPP_NUMBER } from '../constants';
import { processToIDPhoto, detectFaceLandmarks, calculateGlassesPosition } from '../services/imageProcessingService';

const VirtualTryOn: React.FC = () => {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [frames] = useState<Frame[]>(INITIAL_FRAMES);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'warning', text: string } | null>(null);
  const [glassesPosition, setGlassesPosition] = useState<GlassesPosition | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);



  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      setIsProcessing(true);

      reader.onloadend = async () => {
        const originalImage = reader.result as string;

        try {
          // Step 1: Transform to ID-style photo with Gemini AI
          setProcessingStep('Preparando tu foto tipo carnet...');
          await new Promise(resolve => setTimeout(resolve, 800)); // Visible delay

          const idPhoto = await processToIDPhoto(originalImage);

          setUserPhoto(idPhoto);

          // Step 2: Detect face and eye landmarks
          setProcessingStep('Detectando posición de ojos...');
          await new Promise(resolve => setTimeout(resolve, 800)); // Visible delay

          const landmarks = await detectFaceLandmarks(idPhoto);

          if (landmarks) {
            // Step 3: Calculate glasses position
            setProcessingStep('Ajustando gafas automáticamente...');
            await new Promise(resolve => setTimeout(resolve, 600)); // Visible delay

            const position = calculateGlassesPosition(landmarks);
            setGlassesPosition(position);
          } else {
            console.warn('No face detected, using default positioning');
            // Fallback to default positioning if face detection fails
            setGlassesPosition({
              top: '41%',
              left: '50%',
              width: '70%',
              transform: 'translate(-50%, -50%)',
              aspectRatio: 0.75
            });
            if (idPhoto !== originalImage) {
              setStatusMessage({ type: 'warning', text: 'Ojos no detectados - Posición estandar' });
            }
          }
        } catch (error) {
          console.error('Error processing image:', error);
          // Use original image if processing fails
          setUserPhoto(originalImage);
          setStatusMessage({ type: 'warning', text: 'Error procesando imagen - Modo manual' });
          // Use default positioning
          setGlassesPosition({
            top: '41%',
            left: '50%',
            width: '70%',
            transform: 'translate(-50%, -50%)',
            aspectRatio: 0.75
          });
        } finally {
          setIsProcessing(false);
          setProcessingStep('');
        }
      };

      reader.readAsDataURL(file);
    }
  };

  const nextFrame = () => setCurrentFrameIndex((prev) => (prev + 1) % frames.length);
  const prevFrame = () => setCurrentFrameIndex((prev) => (prev - 1 + frames.length) % frames.length);

  const currentFrame = frames[currentFrameIndex];

  const handleWhatsAppShare = () => {
    if (!currentFrame) return;
    const message = `¡Hola Vistamar Óptica! Me encantó el ${currentFrame.name} en el probador virtual de la web. ¿Puedo agendar una cita para ver modelos similares?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="probadoria" className="pt-48 pb-24 bg-white overflow-hidden scroll-mt-28 md:scroll-mt-36">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-black mb-6">
            Probador Virtual <span className="text-blue-600">IA</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-xl mx-auto leading-relaxed">
            Sube tu selfie y nuestro sistema ajustará automáticamente las gafas a tu rostro.
            Foto tipo carnet con fondo blanco y detección inteligente de ojos.
          </p>
        </div>

        <div className="relative">
          <div className="relative bg-white rounded-[3.5rem] shadow-[0_40px_120px_rgba(0,0,0,0.12)] overflow-hidden border border-gray-100 h-[650px] group transition-all duration-700">
            {!userPhoto ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center bg-gray-50/30">
                <div className="w-28 h-28 bg-blue-600 rounded-full flex items-center justify-center mb-10 shadow-2xl shadow-blue-100">
                  <IconMap.upload className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-4xl font-black mb-6">Sube tu Selfie</h3>
                <p className="text-gray-500 mb-10 max-w-sm text-xl leading-relaxed">
                  Para probarte las monturas, sube una foto frontal clara con buena iluminación.
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-black text-white px-12 py-5 rounded-full font-black text-xl hover:bg-blue-600 transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-black/20"
                >
                  SUBIR MI FOTO
                </button>
                <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
              </div>
            ) : (
              <div className="relative h-full w-full bg-white">
                {isProcessing && (
                  <div className="absolute inset-0 z-50 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-black font-bold">{processingStep || 'Procesando imagen...'}</p>
                  </div>
                )}

                {/* Slider Controls */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 px-6 flex justify-between pointer-events-none">
                  <button
                    onClick={prevFrame}
                    className="p-5 bg-white/95 text-black rounded-full shadow-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 pointer-events-auto active:scale-90"
                  >
                    <IconMap.arrow className="w-8 h-8 rotate-180" />
                  </button>
                  <button
                    onClick={nextFrame}
                    className="p-5 bg-white/95 text-black rounded-full shadow-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 pointer-events-auto active:scale-90"
                  >
                    <IconMap.arrow className="w-8 h-8" />
                  </button>
                </div>

                {/* Status Message Badge */}
                {statusMessage && !isProcessing && (
                  <div className={`absolute top-4 right-4 z-50 px-4 py-2 rounded-full backdrop-blur-md text-xs font-bold uppercase tracking-wider shadow-lg animate-fade-in-scale ${statusMessage.type === 'success'
                    ? 'bg-green-500/20 text-green-700 border border-green-500/30'
                    : 'bg-orange-500/20 text-orange-700 border border-orange-500/30'
                    }`}>
                    {statusMessage.text}
                  </div>
                )}

                {/* DEBUG INFO */}
                {glassesPosition?.debug && (
                  <div className="absolute top-16 right-4 z-50 px-2 py-1 bg-black/50 text-white text-[10px] rounded backdrop-blur-sm pointer-events-none">
                    {glassesPosition.debug}
                  </div>
                )}

                {/* Face Background & Glasses Container */}
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="relative max-h-full max-w-full shadow-2xl rounded-2xl overflow-hidden flex">
                    <img
                      src={userPhoto}
                      alt="User Face"
                      className="block w-auto h-auto max-h-[600px] max-w-full object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50 pointer-events-none"></div>

                    {/* Frame Overlay */}
                    {currentFrame && glassesPosition && (
                      <div
                        className="absolute z-20 transition-all duration-500 transform animate-fade-in-scale pointer-events-none"
                        style={{
                          top: glassesPosition.top,
                          left: glassesPosition.left,
                          width: glassesPosition.width,
                          transform: glassesPosition.transform
                        }}
                      >
                        <img
                          key={currentFrame.id}
                          src={currentFrame.imageUrl}
                          alt={currentFrame.name}
                          className="w-full h-auto"
                          style={{ background: 'transparent' }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Frame Info Card */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[90%] md:w-[85%] z-40">
                  <div className="bg-black/85 backdrop-blur-2xl p-6 md:p-8 rounded-[2.5rem] text-white shadow-2xl border border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                      <div className="inline-flex items-center gap-2 bg-blue-600 px-4 py-1.5 rounded-full mb-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Exclusivo IA</span>
                      </div>
                      <h4 className="text-2xl md:text-3xl font-black">{currentFrame?.name}</h4>
                      <p className="text-sm text-gray-400 font-medium">Frontal • Digital Premium</p>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-4">
                      <div className="text-center md:text-right">
                        <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-1">Precio Referencia</p>
                        <p className="text-3xl font-black text-blue-500 leading-none">{currentFrame?.price}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setUserPhoto(null);
                            setGlassesPosition(null);
                            setStatusMessage(null);
                          }}
                          className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all"
                          title="Cambiar foto"
                        >
                          <IconMap.trash className="w-5 h-5" />
                        </button>
                        <button
                          onClick={handleWhatsAppShare}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-sm font-black transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                        >
                          ME ENCANTA <IconMap.phone className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Slider Progress Indicators */}
                <div className="absolute top-10 left-1/2 -translate-x-1/2 flex gap-2 z-40 bg-black/20 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/10">
                  {frames.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentFrameIndex ? 'w-8 bg-blue-600' : 'w-2 bg-white/20'}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in-scale {
          from { opacity: 0; transform: translate(-50%, -55%) scale(0.9); }
          to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default VirtualTryOn;
