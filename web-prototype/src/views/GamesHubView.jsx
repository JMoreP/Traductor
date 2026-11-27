import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ManchiCharacter } from '../components/ManchiCharacter';
import {
  Trophy,
  Flame,
  Gem,
  Heart,
  Sparkles,
  Zap,
  HelpCircle,
  Brain,
  Timer,
  ArrowRight,
  BookOpen,
  Camera,
  User,
  Star,
  Lock,
  Play
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const GamesHubView = ({
  tokens,
  onNavigateToHome,
  onNavigateToTranslator,
  onNavigateToProfile,
  streak
}) => {
  const [activeFeedback, setActiveFeedback] = useState(null);

  // 4 Cartuchos Arcade en Cuadrícula 2x2
  const arcadeGames = [
    {
      id: 'guess',
      title: 'Adivina la Seña',
      tagline: 'Elige la seña correcta',
      level: 'Nv. 3',
      stars: 2,
      maxStars: 3,
      manchiVariant: 'winking',
      bgCard: 'bg-[#F8F2FF]',
      border3d: 'border-b-4 border-[#E2CEFC]',
      accentColor: '#7C3AED',
      badgeBg: 'bg-purple-100 text-purple-700',
      locked: false,
    },
    {
      id: 'memory',
      title: 'Memoria Visual',
      tagline: 'Encuentra las parejas',
      level: 'Nv. MAX',
      stars: 3,
      maxStars: 3,
      manchiVariant: 'nerd',
      bgCard: 'bg-[#ECFDF5]',
      border3d: 'border-b-4 border-[#A7F3D0]',
      accentColor: '#059669',
      badgeBg: 'bg-emerald-100 text-emerald-800',
      locked: false,
    },
    {
      id: 'speed',
      title: 'Contrarreloj',
      tagline: 'Récord en 30 seg',
      level: 'Récord: 18',
      stars: 1,
      maxStars: 3,
      manchiVariant: 'celebrating',
      bgCard: 'bg-[#FFFBEB]',
      border3d: 'border-b-4 border-[#FDE68A]',
      accentColor: '#D97706',
      badgeBg: 'bg-amber-100 text-amber-800',
      locked: false,
    },
    {
      id: 'expert',
      title: 'Modo Experto',
      tagline: 'Desbloquea en Nivel 5',
      level: 'Bloqueado',
      stars: 0,
      maxStars: 3,
      manchiVariant: 'detective',
      bgCard: 'bg-[#F1F5F9]',
      border3d: 'border-b-4 border-[#CBD5E1]',
      accentColor: '#64748B',
      badgeBg: 'bg-slate-200 text-slate-600',
      locked: true,
    }
  ];

  const handleLaunchGame = (game) => {
    if (game.locked) return;
    setActiveFeedback(game.title);
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.55 }
    });
    setTimeout(() => {
      setActiveFeedback(null);
    }, 2200);
  };

  const handleLaunchDailyChallenge = () => {
    setActiveFeedback('Reto Diario: Duelo de Alfabeto');
    confetti({
      particleCount: 65,
      spread: 80,
      origin: { y: 0.35 }
    });
    setTimeout(() => {
      setActiveFeedback(null);
    }, 2200);
  };

  return (
    <div className={`relative w-full h-full flex flex-col justify-between ${tokens.screenBg} overflow-hidden select-none`}>
      
      {/* 1. BARRA SUPERIOR (Stats consistentes) */}
      <div className="z-30 px-5 pt-3 pb-2.5 bg-white/90 backdrop-blur-md border-b border-purple-50 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-1.5 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
          <Trophy className="w-3.5 h-3.5 text-purple-600" />
          <span className="text-xs font-black text-purple-950 tracking-tight">Arena de Juegos</span>
        </div>

        <div className="flex items-center space-x-3.5">
          <div className="flex items-center space-x-1 text-amber-500 font-black text-xs">
            <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>{streak}</span>
          </div>
          <div className="flex items-center space-x-1 text-purple-600 font-black text-xs">
            <Gem className="w-3.5 h-3.5 fill-purple-500 text-purple-600" />
            <span>420</span>
          </div>
          <div className="flex items-center space-x-1 text-rose-500 font-black text-xs">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            <span>5</span>
          </div>
        </div>
      </div>

      {/* 2. CONTENIDO TIPO ARCADE MÓVIL: HERO + GRID 2x2 */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3.5">
        
        {/* TÍTULO LIMPIO (Sin badges largos ni subtítulos de blog) */}
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-black text-slate-900 tracking-tight">
            Minijuegos Arcade
          </h2>
          <span className="text-[11px] font-extrabold text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full">
            Temporada 1
          </span>
        </div>

        {/* TARJETA HERO: RETO DEL DÍA (Grande, animada y táctil) */}
        <motion.div
          whileHover={{ scale: 1.015 }}
          className="relative rounded-3xl p-4 bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-700 text-white shadow-[0_12px_28px_rgba(124,58,237,0.22)] border-b-4 border-purple-900/40 overflow-hidden"
        >
          {/* Destellos de fondo sutiles */}
          <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none -mr-12 -mt-12" />
          
          <div className="relative z-10 flex items-center justify-between gap-2">
            
            {/* Contenido izquierdo */}
            <div className="flex-1 space-y-2">
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center space-x-1 text-[10px] font-black uppercase tracking-wider bg-white/20 text-white px-2 py-0.5 rounded-full backdrop-blur-xs">
                  <Zap className="w-3 h-3 text-amber-300 fill-amber-300" />
                  <span>Reto del Día</span>
                </span>
                <span className="text-[10px] font-bold text-amber-200 bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-300/30">
                  +50 XP
                </span>
              </div>

              <div>
                <h3 className="text-base font-black leading-tight text-white drop-shadow-xs">
                  Duelo de Alfabeto
                </h3>
                <p className="text-xs font-semibold text-purple-100/90 mt-0.5">
                  Haz 10 aciertos a tiempo
                </p>
              </div>

              {/* Botón 3D táctil con hundimiento mecánico */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ y: 3, scale: 0.97 }}
                onClick={handleLaunchDailyChallenge}
                className="mt-1 py-2 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center space-x-1.5 shadow-[0_4px_0_#D97706] active:shadow-none transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>¡JUGAR RETO!</span>
              </motion.button>
            </div>

            {/* Manchi grande flotando con sombra elíptica */}
            <div className="flex-shrink-0 relative flex flex-col items-center">
              <ManchiCharacter
                variant="floating"
                size={78}
                themeColor="#FFFFFF"
                showShadow={true}
              />
            </div>

          </div>
        </motion.div>

        {/* SUBTÍTULO ONDA SELECCIÓN DE JUEGO */}
        <div className="flex items-center justify-between px-1 pt-1">
          <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
            Elige tu modalidad
          </span>
          <span className="text-[11px] font-black text-slate-500">
            3 desbloqueados
          </span>
        </div>

        {/* CUADRÍCULA 2x2 DE CARTUCHOS ARCADE */}
        <div className="grid grid-cols-2 gap-3">
          {arcadeGames.map((g) => {
            return (
              <motion.div
                key={g.id}
                whileHover={{ scale: g.locked ? 1 : 1.03, y: g.locked ? 0 : -2 }}
                whileTap={{ scale: g.locked ? 1 : 0.95, y: g.locked ? 0 : 2 }}
                onClick={() => handleLaunchGame(g)}
                className={`relative rounded-[26px] p-3.5 flex flex-col justify-between cursor-pointer transition-all ${g.bgCard} ${g.border3d} ${
                  g.locked ? 'opacity-70 cursor-not-allowed' : 'shadow-xs hover:shadow-md'
                }`}
                style={{ height: '175px' }}
              >
                {/* Cabecera del cartucho: Badge de nivel/estado y estrellas */}
                <div className="flex items-center justify-between">
                  <span className={`text-[9.5px] font-black px-2 py-0.5 rounded-full ${g.badgeBg}`}>
                    {g.level}
                  </span>

                  {/* Estrellas de dominio */}
                  <div className="flex items-center space-x-0.5">
                    {[1, 2, 3].map((star) => (
                      <Star
                        key={star}
                        className={`w-3 h-3 ${
                          star <= g.stars
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Centro: Mascota Manchi protagonista o Candado en grande */}
                <div className="relative flex-1 flex items-center justify-center my-1">
                  {g.locked ? (
                    <div className="relative flex flex-col items-center justify-center">
                      <div className="w-12 h-12 rounded-2xl bg-slate-200/90 border border-slate-300 flex items-center justify-center text-slate-500 shadow-inner">
                        <Lock className="w-6 h-6 stroke-[2.5]" />
                      </div>
                    </div>
                  ) : (
                    <motion.div
                      whileHover={{ rotate: [-4, 4, -4] }}
                      transition={{ duration: 0.6 }}
                      className="relative"
                    >
                      <ManchiCharacter
                        variant={g.manchiVariant}
                        size={56}
                        themeColor={g.accentColor}
                        showShadow={false}
                      />
                    </motion.div>
                  )}
                </div>

                {/* Pie del cartucho: Título y micro-tagline (3 a 5 palabras) */}
                <div className="text-center space-y-0.5">
                  <h4 className="text-xs font-black text-slate-900 leading-tight">
                    {g.title}
                  </h4>
                  <p className="text-[10px] font-bold text-slate-500 leading-none">
                    {g.tagline}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Feedback interactivo al tocar cualquier juego */}
        <AnimatePresence>
          {activeFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-3 bg-purple-950 text-white rounded-2xl shadow-xl flex items-center justify-between text-xs font-black"
            >
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                <span>Cargando {activeFeedback}...</span>
              </div>
              <span className="text-[10px] text-purple-300 uppercase font-mono">¡Listo!</span>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* 3. BARRA DE NAVEGACIÓN INFERIOR (Intacta) */}
      <div className="z-30 px-6 pb-2 pt-1 bg-white/95 backdrop-blur-lg border-t border-purple-50 flex items-center justify-around shadow-sm">
        <button
          onClick={onNavigateToHome}
          className="flex flex-col items-center py-1 text-slate-400 hover:text-purple-600 transition-colors"
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Ruta</span>
        </button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={onNavigateToTranslator}
          className="relative -top-3 w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform bg-purple-600 shadow-purple-500/30"
        >
          <Camera className="w-6 h-6" />
        </motion.button>

        {/* Pestaña Juegos Activa */}
        <button className="flex flex-col items-center py-1 text-purple-600">
          <Trophy className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[10px] font-black mt-0.5">Juegos</span>
        </button>

        <button
          onClick={onNavigateToProfile}
          className="flex flex-col items-center py-1 text-slate-400 hover:text-purple-600 transition-colors"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Perfil</span>
        </button>
      </div>

    </div>
  );
};
