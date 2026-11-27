import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Layers,
  Smartphone,
  Play,
  RotateCcw,
  CheckCircle,
  Flame,
  Camera,
  Compass,
  Award,
  BarChart2,
  Trophy,
  User,
  AppWindow,
  Sliders,
  Check
} from 'lucide-react';
import { DESIGN_TOKENS } from '../data/designTokens';

export const ControlPanel = ({
  currentView,
  onViewChange,
  onTriggerSplashReveal,
  onTriggerSignDetection,
  onTriggerCompleteNode,
  onTriggerAnimateBars,
  onTriggerUnlockAchievement,
  onTriggerWidgetTouch,
  onResetState,
  streak
}) => {
  return (
    <div className="w-full lg:w-[420px] bg-slate-900/90 backdrop-blur-2xl border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col space-y-6 text-slate-100 overflow-y-auto max-h-[860px]">
      
      {/* Encabezado del Panel */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div className="space-y-0.5">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse" />
            <h2 className="text-base font-black tracking-tight text-white">Laboratorio de Diseño UI/UX</h2>
          </div>
          <p className="text-xs text-slate-400">Traductor LSV &bull; Manchi Prototype</p>
        </div>
        <div className="px-2.5 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-[11px] font-extrabold text-purple-300">
          Oficial: Pastel Serenity
        </div>
      </div>

      {/* 1. SISTEMA DE DISEÑO UNIFICADO (Variación A - Pastel Serenity) */}
      <div className="bg-gradient-to-br from-purple-950/40 via-slate-800/50 to-slate-900/80 p-4 rounded-2xl border border-purple-500/30 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-1.5">
              <div className="w-4 h-4 rounded-full border border-slate-900 bg-[#FFFFFF]" />
              <div className="w-4 h-4 rounded-full border border-slate-900 bg-[#D8B4F8]" />
              <div className="w-4 h-4 rounded-full border border-slate-900 bg-[#7C3AED]" />
              <div className="w-4 h-4 rounded-full border border-slate-900 bg-[#F59E0B]" />
            </div>
            <span className="text-xs font-black text-white">Variación A (Pastel Serenity)</span>
          </div>
          <span className="text-[10px] font-extrabold bg-purple-500/30 text-purple-300 px-2 py-0.5 rounded-full border border-purple-400/30 flex items-center space-x-1">
            <Check className="w-3 h-3 stroke-[3]" />
            <span>100% Consistente</span>
          </span>
        </div>
        <p className="text-[11px] text-slate-300 font-medium leading-relaxed">
          Estética inspirada en <strong>Ahead</strong>: fondo blanco puro, tarjetas suaves sin bordes grises duros, sombras difusas y protagonismo de Manchi.
        </p>
      </div>

      {/* 2. NAVEGADOR DE PANTALLAS EN EL TELÉFONO */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-slate-400">
          <Smartphone className="w-3.5 h-3.5 text-purple-400" />
          <span>Vistas del Mockup Móvil</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'splash', label: 'Splash + Reveal', icon: Sparkles },
            { id: 'onboarding', label: 'Onboarding', icon: Compass },
            { id: 'home', label: 'Ruta LSV (Home)', icon: Layers },
            { id: 'translator', label: 'Traductor HUD', icon: Camera },
            { id: 'games', label: 'Hub de Juegos', icon: Trophy },
            { id: 'profile', label: 'Estadísticas & Perfil', icon: BarChart2 },
            { id: 'widgets', label: 'Widgets Android', icon: AppWindow, fullSpan: true },
          ].map((item) => {
            const isActive = currentView === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center space-x-2 border transition-all ${
                  item.fullSpan ? 'col-span-2' : ''
                } ${
                  isActive
                    ? 'bg-purple-600 text-white border-purple-500 shadow-md ring-2 ring-purple-400/30'
                    : 'bg-slate-800/40 text-slate-300 border-slate-700/60 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. CONTROLES DE SIMULACIÓN INTERACTIVA (EN VIVO) */}
      <div className="space-y-3 pt-1 border-t border-slate-800/80">
        <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-slate-400">
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          <span>Simulación de Micro-interacciones</span>
        </div>

        <div className="space-y-2">
          {/* Botón 1: Reproducir Splash Reveal */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onTriggerSplashReveal}
            className="w-full py-2.5 px-3.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/40 text-purple-200 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Play className="w-3.5 h-3.5 text-purple-400 fill-current" />
              <span>Reproducir Splash Reveal</span>
            </div>
            <span className="text-[10px] text-purple-400 font-mono">Efecto Iris</span>
          </motion.button>

          {/* Botón 2: Simular Seña Detectada */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onTriggerSignDetection}
            className="w-full py-2.5 px-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-200 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Simular Seña (A &rarr; HOLA)</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-mono">HUD Spring</span>
          </motion.button>

          {/* Botón 3: Completar Nodo / Sumar Racha */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onTriggerCompleteNode}
            className="w-full py-2.5 px-3.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>Completar Nodo / Sumar Racha</span>
            </div>
            <span className="text-[10px] text-amber-400 font-black">+{streak} días</span>
          </motion.button>

          {/* Botón 4: Animar Barras de Progreso Semanal */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onTriggerAnimateBars}
            className="w-full py-2.5 px-3.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-200 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <div className="flex items-center space-x-2">
              <BarChart2 className="w-3.5 h-3.5 text-sky-400" />
              <span>Animar Barras Semanales</span>
            </div>
            <span className="text-[10px] text-sky-400 font-mono">Spring Growth</span>
          </motion.button>

          {/* Botón 5: Desbloquear Logro */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onTriggerUnlockAchievement}
            className="w-full py-2.5 px-3.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/40 text-indigo-200 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Award className="w-3.5 h-3.5 text-indigo-400" />
              <span>Desbloquear Logro Maestro</span>
            </div>
            <span className="text-[10px] text-indigo-400 font-mono">Confetti Pop</span>
          </motion.button>

          {/* Botón 6: Simular Toque en Widget */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onTriggerWidgetTouch}
            className="w-full py-2.5 px-3.5 rounded-xl bg-purple-600/25 hover:bg-purple-600/35 border border-purple-400/50 text-purple-200 font-bold text-xs flex items-center justify-between transition-colors"
          >
            <div className="flex items-center space-x-2">
              <AppWindow className="w-3.5 h-3.5 text-purple-300" />
              <span>Simular Toque en Widget</span>
            </div>
            <span className="text-[10px] text-purple-300 font-mono">&rarr; Cámara</span>
          </motion.button>

          {/* Botón 7: Reiniciar Estado */}
          <button
            onClick={onResetState}
            className="w-full py-2 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-300 font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reiniciar Todo</span>
          </button>
        </div>
      </div>

    </div>
  );
};
