import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ManchiCharacter } from '../components/ManchiCharacter';
import { Sparkles, ArrowRight } from 'lucide-react';

export const SplashScreenView = ({ theme, onNavigateToOnboarding, triggerRevealKey }) => {
  // Estado de la animación: 'eyes' -> 'revealing' -> 'complete'
  const [stage, setStage] = useState('eyes');

  useEffect(() => {
    // Al montar o cambiar triggerRevealKey, reiniciamos la animación
    setStage('eyes');
    const timer1 = setTimeout(() => {
      setStage('revealing');
    }, 1500);

    const timer2 = setTimeout(() => {
      setStage('complete');
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [triggerRevealKey, theme.id]);

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-between overflow-hidden"
      style={{ backgroundColor: theme.tokens.splashSolidBg }}
    >
      {/* 1. FASE DE OJOS Y SONRISA (Pantalla sólida tipo Ahead) */}
      <AnimatePresence>
        {stage === 'eyes' && (
          <motion.div
            key="eyes-stage"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-10"
          >
            <ManchiCharacter variant="eyes-only" size={120} />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.8, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 text-sm font-bold tracking-wider uppercase"
              style={{ color: theme.tokens.splashSolidText }}
            >
              Manchi te da la bienvenida
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. CÍRCULO BLANCO EXPANDIBLE (Efecto Iris / Reveal estilo Ahead) */}
      <motion.div
        initial={false}
        animate={{
          scale: stage === 'eyes' ? 0 : 3.4,
          opacity: stage === 'eyes' ? 0 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 85,
          damping: 20,
          mass: 1.2
        }}
        className="absolute w-[280px] h-[280px] rounded-full bg-white z-20 pointer-events-none shadow-2xl"
        style={{
          top: "42%",
          left: "50%",
          transformOrigin: "center center",
          marginTop: "-140px",
          marginLeft: "-140px",
        }}
      />

      {/* 3. FASE REVELADA: Manchi Flotando + Contenido del Splash */}
      <div className={`relative z-30 w-full h-full flex flex-col items-center justify-between px-6 pt-16 pb-8 transition-opacity duration-700 ${
        stage === 'complete' || stage === 'revealing' ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        
        {/* Cabecera sutil */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={stage === 'complete' ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center space-x-2 bg-slate-100/80 px-3 py-1.5 rounded-full border border-slate-200/50"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span className="text-[12px] font-bold text-slate-700 tracking-wide">Lengua de Señas Venezolana</span>
        </motion.div>

        {/* Manchi Flotando con sombra elástica */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0, y: 30 }}
          animate={stage === 'complete' || stage === 'revealing' ? { scale: 1, opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.15 }}
          className="my-auto flex flex-col items-center"
        >
          <ManchiCharacter
            variant="floating"
            size={160}
            themeColor={theme.tokens.primary}
            showShadow={true}
          />
        </motion.div>

        {/* Textos y Botón CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={stage === 'complete' ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="w-full text-center space-y-4"
        >
          <div className="space-y-1.5">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Traductor <span style={{ color: theme.tokens.primary }}>LSV</span>
            </h1>
            <p className="text-sm font-medium text-slate-500 max-w-[260px] mx-auto leading-relaxed">
              Aprende, practica y traduce la lengua de señas junto a Manchi.
            </p>
          </div>

          {/* Botón táctil con sombra sólida */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNavigateToOnboarding}
            className="w-full py-4 px-6 rounded-2xl font-black text-base flex items-center justify-center space-x-2 transition-all duration-150"
            style={{
              backgroundColor: theme.tokens.primary,
              color: theme.tokens.primaryText,
              boxShadow: `0 6px 0 ${theme.tokens.primaryHover}`
            }}
          >
            <span>Comenzar Aventura</span>
            <ArrowRight className="w-5 h-5 ml-1" />
          </motion.button>
        </motion.div>

      </div>
    </div>
  );
};
