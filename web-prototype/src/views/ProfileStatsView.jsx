import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ManchiCharacter } from '../components/ManchiCharacter';
import {
  Flame,
  Gem,
  Heart,
  Award,
  Sparkles,
  BarChart2,
  CheckCircle,
  Clock,
  Target,
  BookOpen,
  Camera,
  Trophy,
  User,
  ShieldCheck,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ProfileStatsView = ({
  tokens,
  onNavigateToHome,
  onNavigateToTranslator,
  onNavigateToGames,
  streak,
  animateBarsKey = 0,
  unlockAchievementKey = 0
}) => {
  // Datos de la semana (Lunes a Domingo con minutos o señas practicadas)
  const weeklyData = [
    { day: 'Lun', value: 85, active: true },
    { day: 'Mar', value: 60, active: true },
    { day: 'Mié', value: 95, active: true },
    { day: 'Jue', value: 70, active: true },
    { day: 'Vie', value: 100, active: true },
    { day: 'Sáb', value: 45, active: true },
    { day: 'Dom', value: 90, active: true, today: true },
  ];

  // Logros iniciales
  const [achievements, setAchievements] = useState([
    {
      id: 1,
      title: 'Primera Seña',
      desc: 'Completaste tu primera letra en LSV con éxito.',
      unlocked: true,
      icon: '✌️',
      color: '#7C3AED'
    },
    {
      id: 2,
      title: 'Racha de Fuego',
      desc: 'Practicaste 7 días consecutivos sin descanso.',
      unlocked: true,
      icon: '🔥',
      color: '#F59E0B'
    },
    {
      id: 3,
      title: 'Maestro Dactilológico',
      desc: 'Dominaste las 27 letras del abecedario.',
      unlocked: false,
      icon: '👑',
      color: '#A855F7'
    },
    {
      id: 4,
      title: 'Héroe Comunitario',
      desc: 'Aprendiste todas las señas de emergencia.',
      unlocked: false,
      icon: '🛡️',
      color: '#10B981'
    }
  ]);

  // Cuando se presiona "Desbloquear logro" desde el panel de control
  useEffect(() => {
    if (unlockAchievementKey > 0) {
      setAchievements((prev) =>
        prev.map((ach) =>
          ach.id === 3 ? { ...ach, unlocked: true } : ach
        )
      );
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.7 }
      });
    }
  }, [unlockAchievementKey]);

  return (
    <div className={`relative w-full h-full flex flex-col justify-between ${tokens.screenBg} overflow-hidden`}>
      
      {/* 1. BARRA SUPERIOR (Stats) */}
      <div className="z-30 px-5 pt-3 pb-2.5 bg-white/90 backdrop-blur-md border-b border-purple-50 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-1.5 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
          <User className="w-3.5 h-3.5 text-purple-600" />
          <span className="text-xs font-black text-purple-900 tracking-tight">Mi Progreso</span>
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

      {/* 2. ÁREA DE PERFIL Y ESTADÍSTICAS */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        
        {/* Cabecera de Perfil con Manchi */}
        <div className="flex items-center space-x-4 p-4 rounded-3xl bg-gradient-to-r from-purple-50 via-white to-purple-50 border border-purple-100/70 shadow-xs">
          <div className="w-18 h-18 rounded-2xl bg-white border border-purple-100 flex items-center justify-center p-1 shadow-sm">
            <ManchiCharacter variant="celebrating" size={62} themeColor="#7C3AED" showShadow={false} />
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-1.5">
              <span className="text-base font-black text-slate-900">Juan Moreno</span>
              <ShieldCheck className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-xs font-bold text-purple-700 bg-purple-100/80 px-2.5 py-0.5 rounded-full inline-block">
              Nivel 4 &bull; Comunicador LSV
            </p>
            <p className="text-[11px] text-slate-400 font-medium">
              Escuela Dr. Rafael Vega Sánchez
            </p>
          </div>
        </div>

        {/* 4 Métricas Clave en Grid 2x2 */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-white p-3.5 rounded-2xl border border-purple-100/60 shadow-xs flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
              <Flame className="w-5 h-5 fill-amber-500" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-slate-400">Racha Actual</p>
              <p className="text-base font-black text-slate-900">{streak} días</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-purple-100/60 shadow-xs flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-slate-400">Precisión Media</p>
              <p className="text-base font-black text-slate-900">96.8%</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-purple-100/60 shadow-xs flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Zap className="w-5 h-5 fill-purple-600" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-slate-400">Señas Dominadas</p>
              <p className="text-base font-black text-slate-900">48 señas</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-purple-100/60 shadow-xs flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-slate-400">Tiempo de Práctica</p>
              <p className="text-base font-black text-slate-900">142 min</p>
            </div>
          </div>
        </div>

        {/* Gráfica Semanal Interactiva (Barras Animadas con Física Spring) */}
        <div className="bg-white p-4 rounded-3xl border border-purple-100/70 shadow-[0_8px_25px_rgba(124,58,237,0.04)] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-purple-600" />
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Actividad de la Semana</h3>
            </div>
            <span className="text-[11px] font-black text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
              Meta cumplida 🎯
            </span>
          </div>

          {/* Contenedor de las 7 barras */}
          <div className="h-28 flex items-end justify-between px-2 pt-2">
            {weeklyData.map((d, index) => (
              <div key={d.day} className="flex flex-col items-center space-y-1.5 flex-1">
                {/* Barra animada */}
                <div className="w-full max-w-[22px] h-20 bg-slate-100 rounded-full flex items-end p-0.5 overflow-hidden">
                  <motion.div
                    key={`${d.day}-${animateBarsKey}`}
                    initial={{ height: 0 }}
                    animate={{ height: `${d.value}%` }}
                    transition={{
                      type: "spring",
                      stiffness: 90,
                      damping: 15,
                      delay: 0.05 * index
                    }}
                    className={`w-full rounded-full ${
                      d.today
                        ? 'bg-gradient-to-t from-purple-700 to-purple-500 shadow-xs'
                        : 'bg-purple-300'
                    }`}
                  />
                </div>
                {/* Etiqueta del día */}
                <span className={`text-[10px] font-extrabold ${d.today ? 'text-purple-700 font-black' : 'text-slate-400'}`}>
                  {d.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Vitrina de Logros Limpios (Inspirada en Ahead) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-purple-600" />
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Vitrina de Logros</h3>
            </div>
            <span className="text-[11px] font-bold text-slate-400">
              {achievements.filter((a) => a.unlocked).length} de {achievements.length}
            </span>
          </div>

          <div className="space-y-2">
            {achievements.map((ach) => (
              <motion.div
                key={ach.id}
                layout
                className={`p-3.5 rounded-2xl border flex items-center space-x-3.5 transition-all ${
                  ach.unlocked
                    ? 'bg-white border-purple-100 shadow-[0_4px_18px_rgba(124,58,237,0.05)]'
                    : 'bg-slate-50/70 border-slate-200/60 opacity-60'
                }`}
              >
                {/* Icono de medalla */}
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 shadow-xs"
                  style={{
                    backgroundColor: ach.unlocked ? `${ach.color}15` : '#F1F5F9',
                    border: `1.5px solid ${ach.unlocked ? `${ach.color}40` : '#E2E8F0'}`
                  }}
                >
                  {ach.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black text-slate-900">{ach.title}</h4>
                    {ach.unlocked ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />
                    ) : (
                      <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">Bloqueado</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                    {ach.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. BARRA DE NAVEGACIÓN INFERIOR (Cápsula Flotante) */}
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

        <button
          onClick={onNavigateToGames}
          className="flex flex-col items-center py-1 text-slate-400 hover:text-purple-600 transition-colors"
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Juegos</span>
        </button>

        {/* Pestaña Perfil Activa */}
        <button className="flex flex-col items-center py-1 text-purple-600">
          <User className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[10px] font-black mt-0.5">Perfil</span>
        </button>
      </div>

    </div>
  );
};
