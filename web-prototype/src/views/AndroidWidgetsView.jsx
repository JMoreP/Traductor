import React from 'react';
import { motion } from 'framer-motion';
import { ManchiCharacter } from '../components/ManchiCharacter';
import {
  Flame,
  Camera,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Search,
  MessageCircle,
  Phone,
  Globe,
  Settings
} from 'lucide-react';

export const AndroidWidgetsView = ({
  tokens,
  streak,
  onOpenTranslatorFromWidget
}) => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white select-none">
      
      {/* Fondo de pantalla de inicio de Android (Wallpaper abstracto sutil) */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-purple-600/30 blur-3xl" />
        <div className="absolute bottom-20 right-4 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      {/* Reloj y Fecha grande de pantalla de inicio Android */}
      <div className="relative z-10 pt-4 text-center space-y-0.5">
        <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-sm font-sans">
          09:41
        </h1>
        <p className="text-xs font-semibold text-purple-200/90 tracking-wide">
          Jueves, 26 de Noviembre &bull; Barinas, VE
        </p>
      </div>

      {/* ÁREA DE WIDGETS DE TRADUCTOR LSV */}
      <div className="relative z-10 space-y-4 my-auto">
        
        {/* 1. WIDGET RECTANGULAR (4x2 Estilo Material You / Ahead) */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="relative bg-white/90 backdrop-blur-2xl rounded-3xl p-4 shadow-[0_16px_40px_rgba(0,0,0,0.35)] border border-white/60 text-slate-900 overflow-hidden"
        >
          {/* Mancha de fondo decorativa */}
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-purple-200/40 blur-2xl pointer-events-none -mr-8 -mt-8" />

          <div className="relative z-10 flex items-center justify-between mb-2.5">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse" />
              <span className="text-xs font-black tracking-tight text-slate-800">Traductor LSV &bull; Meta diaria</span>
            </div>
            
            {/* Racha */}
            <div className="flex items-center space-x-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span className="text-[11px] font-black text-amber-700">{streak} días</span>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-3">
            {/* Contenido Izquierdo: Progreso del día */}
            <div className="flex-1 space-y-2">
              <div>
                <p className="text-sm font-black text-slate-900">3 de 5 señas hoy</p>
                <p className="text-[11px] font-semibold text-slate-500">Práctica recomendada: Letra &ldquo;G&rdquo;</p>
              </div>

              {/* Barra de progreso Ahead pastel */}
              <div className="w-full h-2.5 bg-purple-100 rounded-full overflow-hidden p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '60%' }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full"
                />
              </div>

              {/* Botón Rápido "Abrir Traductor" */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenTranslatorFromWidget}
                className="mt-1 w-full py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs flex items-center justify-center space-x-1.5 shadow-sm transition-all"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Abrir Traductor en Vivo</span>
                <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
              </motion.button>
            </div>

            {/* Manchi asomándose en el Widget */}
            <div className="flex-shrink-0 flex items-center justify-center">
              <div className="w-18 h-18 rounded-2xl bg-purple-50/70 border border-purple-100 flex items-center justify-center p-1 shadow-inner">
                <ManchiCharacter variant="guide" size={56} themeColor="#7C3AED" showShadow={false} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. WIDGET CUADRADO (2x2) + ICONOS DEL SISTEMA */}
        <div className="grid grid-cols-2 gap-3 items-center">
          
          {/* Widget Cuadrado 2x2 */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-white/90 backdrop-blur-2xl rounded-3xl p-3.5 shadow-lg border border-white/60 text-slate-900 flex flex-col justify-between h-[150px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
                Racha
              </span>
              <div className="flex items-center space-x-1 text-amber-500 font-black text-xs">
                <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{streak}</span>
              </div>
            </div>

            <div className="flex flex-col items-center my-auto">
              <ManchiCharacter variant="celebrating" size={46} themeColor="#7C3AED" showShadow={false} />
              <p className="text-[11px] font-black text-slate-800 mt-1">¡Manchi te espera!</p>
              <p className="text-[9.5px] font-bold text-emerald-600">+15 min practicados</p>
            </div>

            <div className="text-[9px] font-extrabold text-slate-400 text-center uppercase tracking-wider">
              Toca para entrenar
            </div>
          </motion.div>

          {/* Grid de Iconos de Apps Android acompañantes */}
          <div className="grid grid-cols-2 gap-3 p-1">
            <div className="flex flex-col items-center space-y-1">
              <div className="w-13 h-13 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-md">
                <Phone className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-medium text-white/90">Teléfono</span>
            </div>

            <div className="flex flex-col items-center space-y-1">
              <div className="w-13 h-13 rounded-2xl bg-blue-500 flex items-center justify-center text-white shadow-md">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-medium text-white/90">Mensajes</span>
            </div>

            <div className="flex flex-col items-center space-y-1">
              <div className="w-13 h-13 rounded-2xl bg-amber-500 flex items-center justify-center text-white shadow-md">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-medium text-white/90">Navegador</span>
            </div>

            <div className="flex flex-col items-center space-y-1">
              <div className="w-13 h-13 rounded-2xl bg-slate-700 flex items-center justify-center text-white shadow-md">
                <Settings className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-medium text-white/90">Ajustes</span>
            </div>
          </div>

        </div>

      </div>

      {/* Barra de Búsqueda rápida de Android (Google Pill) */}
      <div className="relative z-10 mb-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2.5 flex items-center justify-between border border-white/20 text-white/80 shadow-sm">
        <div className="flex items-center space-x-2">
          <Search className="w-4 h-4 text-white/70" />
          <span className="text-xs font-medium text-white/80">Buscar en el teléfono...</span>
        </div>
        <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-amber-400 via-rose-400 to-blue-400" />
      </div>

    </div>
  );
};
