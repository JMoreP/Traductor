import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ManchiCharacter } from '../components/ManchiCharacter';
import { Flame, Gem, Heart, Star, Check, Lock, Gift, Camera, BookOpen, User, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

export const HomeRouteView = ({
  tokens,
  streak,
  onNavigateToTranslator,
  onNavigateToGames,
  onNavigateToProfile,
  onNodeClick,
  activeNodeId = 4
}) => {
  const [chestOpen, setChestOpen] = useState(false);

  // Lista de 7 nodos en curva S
  const nodes = [
    { id: 1, type: 'node', label: 'Letras A-C', status: 'completed', x: 50 },
    { id: 2, type: 'node', label: 'Letras D-F', status: 'completed', x: 22 },
    { id: 3, type: 'chest', label: 'Cofre Secreto', status: 'ready', x: 45 },
    { id: 4, type: 'node', label: 'Letras G-I', status: 'active', x: 75 },
    { id: 5, type: 'node', label: 'Saludos Básicos', status: 'locked', x: 50 },
    { id: 6, type: 'chest', label: 'Cofre Épico', status: 'locked', x: 24 },
    { id: 7, type: 'node', label: 'Examen Unidad 1', status: 'locked', x: 55 },
  ];

  const handleChestClick = () => {
    setChestOpen(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.5 }
    });
  };

  return (
    <div className={`relative w-full h-full flex flex-col justify-between ${tokens.screenBg} overflow-hidden`}>
      
      {/* 1. BARRA SUPERIOR (Stats estilo Duolingo / Apple Minimal) */}
      <div className="z-30 px-5 pt-3 pb-2.5 bg-white/90 backdrop-blur-md border-b border-purple-50 flex items-center justify-between shadow-xs">
        {/* Bandera / Unidad */}
        <div className="flex items-center space-x-1.5 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
          <span className="text-sm">🇻🇪</span>
          <span className="text-xs font-black text-purple-950 tracking-tight">LSV • U1</span>
        </div>

        {/* Contadores: Racha, Gemas, Vidas */}
        <div className="flex items-center space-x-3.5">
          {/* Racha con fuego animado */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            className="flex items-center space-x-1 text-amber-500 font-black text-xs cursor-pointer"
          >
            <motion.div
              animate={{ scale: [1, 1.25, 1], rotate: [-4, 4, -4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
            </motion.div>
            <span>{streak}</span>
          </motion.div>

          {/* Gemas */}
          <div className="flex items-center space-x-1 text-purple-600 font-black text-xs">
            <Gem className="w-3.5 h-3.5 fill-purple-500 text-purple-600" />
            <span>420</span>
          </div>

          {/* Vidas */}
          <div className="flex items-center space-x-1 text-rose-500 font-black text-xs">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            <span>5</span>
          </div>
        </div>
      </div>

      {/* 2. FEED CON CAMINO EN CURVA S (Ruta Gamificada) */}
      <div className="relative flex-1 overflow-y-auto px-4 py-4 space-y-6">
        
        {/* Banner de unidad */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-3xl shadow-sm space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-purple-200">Sección 1</span>
            <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full">3 / 7 lecciones</span>
          </div>
          <h3 className="text-base font-black">Abecedario dactilológico</h3>
          <p className="text-xs text-purple-100 font-medium">Domina las letras A a la I y desbloquea el traductor</p>
        </div>

        {/* Contenedor del camino en S */}
        <div className="relative w-full py-4 min-h-[460px]">
          
          {/* SVG de la línea curva que une los nodos */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 440" fill="none">
            <path
              d="M160 30 C70 60, 70 120, 144 140 C240 160, 240 230, 160 250 C80 270, 80 340, 176 360"
              stroke={tokens.pathStroke}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="4 8"
            />
          </svg>

          {/* Renderizado de los 7 Nodos */}
          <div className="relative z-10 flex flex-col space-y-7">
            {nodes.map((node) => {
              const isCompleted = node.status === 'completed';
              const isActive = node.status === 'active';
              const isLocked = node.status === 'locked';

              return (
                <div
                  key={node.id}
                  className="relative flex items-center"
                  style={{
                    justifyContent: node.x < 35 ? 'flex-start' : node.x > 65 ? 'flex-end' : 'center',
                    paddingLeft: node.x < 35 ? '18px' : '0',
                    paddingRight: node.x > 65 ? '18px' : '0',
                  }}
                >
                  {/* Si es Cofre de tesoro */}
                  {node.type === 'chest' ? (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleChestClick}
                      className="cursor-pointer flex flex-col items-center"
                    >
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md transition-all ${
                        chestOpen
                          ? 'bg-amber-100 border-2 border-amber-300'
                          : 'bg-gradient-to-b from-amber-400 to-amber-500 border-b-4 border-amber-600'
                      }`}>
                        <Gift className={`w-7 h-7 ${chestOpen ? 'text-amber-600' : 'text-white'}`} />
                      </div>
                      <span className="text-[10px] font-extrabold text-slate-500 mt-1">
                        {chestOpen ? '¡Reclamado!' : node.label}
                      </span>
                    </motion.div>
                  ) : (
                    // Nodo circular 3D táctil
                    <div className="relative flex flex-col items-center group">
                      
                      {/* Manchi parado al lado del nodo ACTIVO animándote */}
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="absolute -left-20 -top-4 pointer-events-none z-20 flex flex-col items-center"
                        >
                          <div className="bg-white px-2 py-0.5 rounded-full shadow-xs border border-purple-200 text-[9px] font-black text-purple-700 whitespace-nowrap mb-0.5 animate-bounce">
                            ¡Tú puedes! 🐾
                          </div>
                          <ManchiCharacter variant="guide" size={54} themeColor={tokens.primary} showShadow={false} />
                        </motion.div>
                      )}

                      {/* Botón del Nodo 3D */}
                      <motion.button
                        whileHover={{ scale: isLocked ? 1 : 1.08 }}
                        whileTap={{ scale: isLocked ? 1 : 0.92 }}
                        onClick={() => !isLocked && onNodeClick && onNodeClick(node.id)}
                        disabled={isLocked}
                        className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                          isActive
                            ? 'ring-4 ring-purple-300/60 ring-offset-2'
                            : ''
                        }`}
                        style={{
                          backgroundColor: isActive
                            ? tokens.nodeActive
                            : isCompleted
                            ? tokens.nodeCompleted
                            : tokens.nodeLocked,
                          boxShadow: isActive
                            ? tokens.nodeActiveShadow
                            : isCompleted
                            ? tokens.nodeCompletedShadow
                            : tokens.nodeLockedShadow,
                          color: '#FFFFFF'
                        }}
                      >
                        {isCompleted ? (
                          <Check className="w-8 h-8 stroke-[3]" />
                        ) : isActive ? (
                          <Star className="w-8 h-8 fill-white stroke-[2.5]" />
                        ) : (
                          <Lock className="w-6 h-6 text-slate-400 stroke-[2.5]" />
                        )}
                      </motion.button>

                      {/* Etiqueta del nodo */}
                      <span className={`text-[11px] font-extrabold mt-2 ${
                        isActive ? 'text-slate-900 font-black' : isCompleted ? 'text-slate-700' : 'text-slate-400'
                      }`}>
                        {node.label}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. BARRA DE NAVEGACIÓN INFERIOR (Cápsula Flotante) */}
      <div className="z-30 px-6 pb-2 pt-1 bg-white/95 backdrop-blur-lg border-t border-purple-50 flex items-center justify-around shadow-sm">
        
        {/* Tab Inicio (Activo) */}
        <button className="flex flex-col items-center py-1 text-purple-600">
          <BookOpen className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[10px] font-black mt-0.5">Ruta</span>
        </button>

        {/* Tab Traductor */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={onNavigateToTranslator}
          className="relative -top-3 w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform bg-purple-600 shadow-purple-500/30"
        >
          <Camera className="w-6 h-6" />
        </motion.button>

        {/* Tab Juegos */}
        <button
          onClick={onNavigateToGames}
          className="flex flex-col items-center py-1 text-slate-400 hover:text-purple-600 transition-colors"
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-0.5">Juegos</span>
        </button>

        {/* Tab Perfil */}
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
