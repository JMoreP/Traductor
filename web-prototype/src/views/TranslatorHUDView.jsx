import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ManchiCharacter } from '../components/ManchiCharacter';
import { Camera, Volume2, RotateCcw, Sparkles, CheckCircle2, Hand, ChevronLeft, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

export const TranslatorHUDView = ({
  theme,
  onBackToHome,
  detectedSign, // 'A', 'HOLA', o null
  onTriggerSign
}) => {
  // Frase acumulada
  const [accumulatedText, setAccumulatedText] = useState('HOLA');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Cada vez que se detecta una nueva seña, la añadimos a la frase
  useEffect(() => {
    if (detectedSign) {
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.25 }
      });
    }
  }, [detectedSign]);

  const handleSpeak = () => {
    setIsPlayingAudio(true);
    setTimeout(() => setIsPlayingAudio(false), 1200);
  };

  const handleClear = () => {
    setAccumulatedText('');
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden bg-slate-950">
      
      {/* 1. VISOR DE CÁMARA SIMULADO CON LANDMARKS DE VISIÓN ARTIFICIAL */}
      <div className="absolute inset-0 z-0">
        {/* Fondo con degradado y textura simulando cámara activa */}
        <div className="w-full h-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 flex items-center justify-center">
          
          {/* Silueta de mano con landmarks 3D conectados (MediaPipe) */}
          <div className="relative w-64 h-80 opacity-90">
            
            {/* SVG con los 21 landmarks de la mano */}
            <svg className="w-full h-full" viewBox="0 0 200 240" fill="none">
              {/* Conexiones de esqueleto de mano */}
              <motion.g
                animate={{
                  scale: detectedSign ? [1, 1.04, 1] : [1, 0.98, 1],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Huesos de la mano */}
                <path d="M100 210 L70 170 L50 140 L40 120 L30 110" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                <path d="M100 210 L80 150 L75 110 L70 80 L68 60" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                <path d="M100 210 L100 145 L100 100 L100 70 L100 50" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                <path d="M100 210 L120 150 L125 110 L128 85 L130 65" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                <path d="M100 210 L140 165 L150 135 L155 115 L160 100" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                
                {/* Palma conectada */}
                <path d="M70 170 L80 150 L100 145 L120 150 L140 165 Z" fill="#38BDF8" fillOpacity="0.1" stroke="#38BDF8" strokeWidth="1.5" />

                {/* 21 Puntos clave (Landmarks) */}
                {[
                  [100, 210], // Muñeca
                  [70, 170], [50, 140], [40, 120], [30, 110], // Pulgar
                  [80, 150], [75, 110], [70, 80], [68, 60], // Índice
                  [100, 145], [100, 100], [100, 70], [100, 50], // Medio
                  [120, 150], [125, 110], [128, 85], [130, 65], // Anular
                  [140, 165], [150, 135], [155, 115], [160, 100], // Meñique
                ].map(([x, y], idx) => (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r={idx === 0 ? "5" : "3.5"}
                    fill={detectedSign ? "#10B981" : "#38BDF8"}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    className="animate-pulse"
                  />
                ))}
              </motion.g>
            </svg>

            {/* Retícula sutil de encuadre biométrico */}
            <div className="absolute inset-4 border border-white/20 rounded-3xl pointer-events-none">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-emerald-400 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-emerald-400 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-emerald-400 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-emerald-400 rounded-br-lg" />
            </div>

          </div>
        </div>
      </div>

      {/* 2. CÁPSULA FLOTANTE DINÁMICA (Dynamic Island HUD - Sin bloques blancos pesados) */}
      <div className="relative z-30 px-4 pt-3 flex flex-col items-center">
        
        {/* Barra superior con botón volver */}
        <div className="w-full flex items-center justify-between mb-3 text-white">
          <button
            onClick={onBackToHome}
            className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-black/60 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
          </button>

          <span className="text-xs font-bold bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
            MediaPipe • 30 FPS
          </span>

          <div className="w-9 h-9" /> {/* Spacer */}
        </div>

        {/* Píldora HUD Inteligente (Glassmorphism + Dynamic Island) */}
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className={`relative overflow-hidden rounded-full backdrop-blur-xl border transition-all duration-300 shadow-xl ${
            detectedSign
              ? 'bg-emerald-950/85 border-emerald-400/40 text-white px-5 py-2.5'
              : 'bg-black/60 border-white/15 text-slate-200 px-4 py-2'
          }`}
        >
          <div className="flex items-center space-x-3">
            
            {/* Icono de estado */}
            <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
              detectedSign ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-300'
            }`}>
              {detectedSign ? (
                <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
              ) : (
                <Hand className="w-3.5 h-3.5 animate-pulse" />
              )}
            </div>

            {/* Texto de resultado o guía */}
            <div className="flex items-center space-x-2">
              {detectedSign ? (
                <>
                  <span className="text-lg font-black tracking-wider text-emerald-300">
                    &ldquo;{detectedSign}&rdquo;
                  </span>
                  <span className="text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-400/30">
                    99.4%
                  </span>
                </>
              ) : (
                <span className="text-xs font-semibold text-slate-300">
                  Enfoca tu mano frente a la cámara...
                </span>
              )}
            </div>

            {/* Manchi asomando su cabecita en la píldora al detectar */}
            {detectedSign && (
              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                className="pl-1"
              >
                <ManchiCharacter variant="celebrating" size={26} themeColor="#10B981" showShadow={false} />
              </motion.div>
            )}

          </div>
        </motion.div>
      </div>

      {/* 3. BARRA INFERIOR DE TRANSCRIPCIÓN Y ACCIONES (Glassmorphism HUD) */}
      <div className="relative z-30 p-4 space-y-2.5 bg-gradient-to-t from-black via-black/80 to-transparent">
        
        {/* Contenedor de la frase traducida */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3.5 flex items-center justify-between text-white shadow-lg">
          <div className="space-y-0.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Traducción continua</span>
            <div className="text-xl font-black tracking-wide text-white flex items-center space-x-1">
              <span>{accumulatedText || 'Esperando señas...'}</span>
              <span className="inline-block w-2 h-5 bg-emerald-400 rounded-full animate-pulse ml-1" />
            </div>
          </div>

          {/* Botones de audio y reinicio */}
          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleSpeak}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                isPlayingAudio ? 'bg-purple-600 text-white' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <Volume2 className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleClear}
              className="w-10 h-10 rounded-xl bg-white/15 text-slate-300 hover:text-white hover:bg-white/25 flex items-center justify-center"
            >
              <RotateCcw className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Micro-botón para simular detección rápida desde la propia pantalla */}
        <button
          onClick={() => onTriggerSign && onTriggerSign('HOLA')}
          className="w-full py-2 bg-white/5 hover:bg-white/10 text-slate-300 text-[11px] font-semibold rounded-xl border border-white/10 flex items-center justify-center space-x-1.5 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Toca aquí o usa el panel derecho para simular seña</span>
        </button>

      </div>

    </div>
  );
};
