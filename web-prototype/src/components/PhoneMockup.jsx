import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Battery, Signal } from 'lucide-react';

export const PhoneMockup = ({ children, theme, activeTab, onTabChange }) => {
  return (
    <div className="relative mx-auto select-none">
      {/* Contenedor del dispositivo iPhone 16 Pro con sombra premium */}
      <div className="relative w-[380px] h-[812px] bg-slate-900 rounded-[54px] p-[10px] shadow-[0_25px_70px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.12)] border-[3px] border-slate-700/80">
        
        {/* Botones físicos laterales (simulados) */}
        <div className="absolute -left-[5px] top-[115px] w-[3px] h-[26px] bg-slate-700 rounded-l-md" /> {/* Action Button */}
        <div className="absolute -left-[5px] top-[155px] w-[3px] h-[50px] bg-slate-700 rounded-l-md" /> {/* Vol Up */}
        <div className="absolute -left-[5px] top-[215px] w-[3px] h-[50px] bg-slate-700 rounded-l-md" /> {/* Vol Down */}
        <div className="absolute -right-[5px] top-[165px] w-[3px] h-[75px] bg-slate-700 rounded-r-md" /> {/* Power Button */}

        {/* Pantalla interior con bisel exacto */}
        <div className={`relative w-full h-full rounded-[44px] overflow-hidden ${theme.tokens.screenBg} flex flex-col transition-colors duration-500`}>
          
          {/* Barra de Estado (Status Bar iOS) */}
          <div className="relative z-50 flex items-center justify-between px-7 pt-3.5 pb-1 text-slate-800 text-[13px] font-semibold tracking-tight">
            {/* Hora */}
            <span className="font-semibold text-[14px]">9:41</span>

            {/* Dynamic Island interactiva */}
            <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-[110px] h-[30px] bg-black rounded-full flex items-center justify-between px-2.5 shadow-sm transition-all duration-300">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
              <div className="w-2.5 h-2.5 rounded-full bg-blue-950/80 border border-blue-900/50" />
            </div>

            {/* Iconos de conectividad */}
            <div className="flex items-center space-x-1.5 text-slate-800">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4 fill-current" />
            </div>
          </div>

          {/* Área de Contenido Principal de la Pantalla */}
          <div className="relative flex-1 w-full overflow-hidden flex flex-col">
            {children}
          </div>

          {/* Home Indicator Bar (Barra de navegación táctil inferior de iOS) */}
          <div className="relative z-50 flex justify-center pb-2 pt-1">
            <div className="w-32 h-1 bg-slate-400/40 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
