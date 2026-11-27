import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ManchiCharacter } from '../components/ManchiCharacter';
import { Check, Heart, Sparkles, Star, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const OnboardingView = ({ theme, onNavigateToHome }) => {
  // Estado de compromiso ("Promise yourself")
  const [hasPromised, setHasPromised] = useState(false);
  const [selectedSticker, setSelectedSticker] = useState(null);

  // Lista de stickers flotantes de Manchi inspirados en Ahead (captura 3)
  const stickers = [
    { id: 'winking', label: '¡Hola!', variant: 'winking', x: -65, y: -80, size: 68, rotate: -6 },
    { id: 'nerd', label: 'Aprender', variant: 'nerd', x: 65, y: -90, size: 66, rotate: 8 },
    { id: 'love', label: 'Inclusión', variant: 'love', x: 75, y: 15, size: 64, rotate: -4 },
    { id: 'detective', label: 'Práctica', variant: 'detective', x: -75, y: 10, size: 64, rotate: 10 },
    { id: 'celebrating', label: '¡Éxito!', variant: 'celebrating', x: 0, y: -30, size: 76, rotate: 2 },
  ];

  const handleCommitment = () => {
    setHasPromised(true);
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.65 }
    });
  };

  return (
    <div className={`relative w-full h-full flex flex-col justify-between px-6 pt-12 pb-7 ${theme.tokens.screenBg} overflow-y-auto`}>
      
      {/* Título superior inspirado en Ahead */}
      <div className="text-center space-y-2 mt-2">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold"
          style={{ backgroundColor: theme.tokens.primaryLight, color: theme.tokens.primary }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Primer paso en LSV</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl font-black text-slate-900 tracking-tight leading-snug px-2"
        >
          Aprender señas une mundos. <br />
          <span style={{ color: theme.tokens.primary }}>¿Listo para el reto?</span>
        </motion.h2>
      </div>

      {/* Galería de Stickers Flotantes de Manchi (Inspirada en Captura 3 de Ahead) */}
      <div className="relative w-full h-[220px] flex items-center justify-center my-auto">
        {stickers.map((stk, index) => (
          <motion.div
            key={stk.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              x: stk.x,
              y: stk.y,
              rotate: stk.rotate,
            }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 14,
              delay: 0.15 + index * 0.08
            }}
            whileHover={{ scale: 1.15, rotate: 0, zIndex: 30 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedSticker(stk.label)}
            className="absolute cursor-pointer flex flex-col items-center group"
          >
            {/* Sticker con badge circular blanco suave Ahead */}
            <div className="relative p-1.5 rounded-full bg-white shadow-[0_8px_20px_rgba(0,0,0,0.06)] border border-slate-100 flex items-center justify-center transition-all duration-200 group-hover:shadow-lg">
              <ManchiCharacter
                variant={stk.variant}
                size={stk.size}
                themeColor={theme.tokens.primary}
                showShadow={false}
              />
            </div>
            
            {/* Micro etiqueta */}
            <span className="mt-1 text-[10px] font-extrabold text-slate-500 bg-white/90 px-2 py-0.5 rounded-full border border-slate-200/50 shadow-xs">
              {stk.label}
            </span>
          </motion.div>
        ))}

        {/* Notificación flotante si el usuario toca un sticker */}
        <AnimatePresence>
          {selectedSticker && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute bottom-2 z-40 bg-slate-900 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg"
            >
              Manchi dice: &ldquo;{selectedSticker}&rdquo; en LSV ✨
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tarjeta de Compromiso ("Promise yourself" estilo Ahead capturas 4 y 5) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full bg-slate-50/90 border border-slate-200/70 rounded-2xl p-4 text-center space-y-3"
      >
        <p className="text-xs font-bold text-slate-600">
          Haz tu compromiso diario tocando el botón:
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCommitment}
          className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 transition-all duration-300 border ${
            hasPromised
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 shadow-xs'
          }`}
        >
          <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
            hasPromised ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300'
          }`}>
            {hasPromised && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </div>
          <span>
            {hasPromised ? '¡Compromiso firmado con Manchi! 🐾' : 'Prometo practicar 3 min al día'}
          </span>
        </motion.button>
      </motion.div>

      {/* Botón Principal CTA estilo Ahead ("Yes, totally!") */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-4"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={onNavigateToHome}
          className="w-full py-4 px-6 rounded-2xl font-black text-base flex items-center justify-center space-x-2 transition-all duration-150"
          style={{
            backgroundColor: theme.tokens.primary,
            color: theme.tokens.primaryText,
            boxShadow: `0 6px 0 ${theme.tokens.primaryHover}`
          }}
        >
          <span>¡Sí, totalmente!</span>
          <ArrowRight className="w-5 h-5 ml-1" />
        </motion.button>
      </motion.div>

    </div>
  );
};
