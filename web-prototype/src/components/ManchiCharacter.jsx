import React from 'react';
import { motion } from 'framer-motion';

/**
 * ManchiCharacter: Mascota oficial del Traductor LSV (Perrito Dálmata amigable)
 * Diseñado con estética Ahead/Apple: formas suaves, ojos expresivos, manchitas dálmata y accesorios.
 */
export const ManchiCharacter = ({
  variant = 'normal', // 'eyes-only', 'floating', 'celebrating', 'winking', 'nerd', 'love', 'detective', 'sleeping', 'guide'
  size = 120,
  className = '',
  themeColor = '#7C3AED',
  showShadow = true
}) => {
  // Animación de ojos pestañeando
  const blinkTransition = {
    duration: 3.5,
    repeat: Infinity,
    repeatDelay: 2,
    times: [0, 0.96, 0.98, 1],
    ease: "easeInOut"
  };

  // 1. VARIANTE: EYES ONLY (Para la fase 1 del Splash, idéntico a Ahead)
  if (variant === 'eyes-only') {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <svg
          width={size * 1.5}
          height={size * 0.8}
          viewBox="0 0 160 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ojo izquierdo: anillo blanco + pupila oscura */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1] }}
            transition={blinkTransition}
            style={{ transformOrigin: "48px 36px" }}
          >
            <circle cx="48" cy="36" r="22" fill="#FFFFFF" />
            <circle cx="48" cy="36" r="14" fill="#2E1065" />
            <circle cx="44" cy="32" r="4.5" fill="#FFFFFF" />
          </motion.g>

          {/* Ojo derecho: anillo blanco + pupila oscura */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1] }}
            transition={blinkTransition}
            style={{ transformOrigin: "112px 36px" }}
          >
            <circle cx="112" cy="36" r="22" fill="#FFFFFF" />
            <circle cx="112" cy="36" r="14" fill="#2E1065" />
            <circle cx="108" cy="32" r="4.5" fill="#FFFFFF" />
          </motion.g>

          {/* Naricita y tierna sonrisa de perrito */}
          <ellipse cx="80" cy="46" rx="4.5" ry="3.5" fill="#2E1065" />
          <path
            d="M72 55 C76 60, 80 58, 80 54 C80 58, 84 60, 88 55"
            stroke="#2E1065"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // 2. VARIANTES COMPLETAS DE MANCHI (Cuerpo completo dálmata)
  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      {/* Manchi Avatar flotando */}
      <motion.div
        animate={
          variant === 'floating'
            ? { y: [-6, 6, -6] }
            : variant === 'celebrating'
            ? { y: [-8, 0, -8], rotate: [-2, 2, -2] }
            : { y: [-3, 3, -3] }
        }
        transition={{
          duration: variant === 'celebrating' ? 1.4 : 2.6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative z-10"
      >
        <svg
          width={size}
          height={size * 1.05}
          viewBox="0 0 120 126"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.08" />
            </filter>
            <linearGradient id="bodyGrad" x1="60" y1="12" x2="60" y2="114" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#F8FAFC" />
            </linearGradient>
            <linearGradient id="earGrad" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#334155" />
              <stop offset="1" stopColor="#1E293B" />
            </linearGradient>
          </defs>

          {/* Oreja Izquierda caída (Dálmata con manchitas) */}
          <motion.path
            d="M34 32 C20 30, 8 46, 12 70 C14 80, 26 84, 32 72 C36 64, 38 48, 34 32 Z"
            fill="url(#earGrad)"
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "32px 34px" }}
          />
          {/* Mancha interna en oreja */}
          <circle cx="20" cy="58" r="4" fill="#0F172A" opacity="0.6" />

          {/* Oreja Derecha caída */}
          <motion.path
            d="M86 32 C100 30, 112 46, 108 70 C106 80, 94 84, 88 72 C84 64, 82 48, 86 32 Z"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="2"
            animate={{ rotate: [2, -2, 2] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "88px 34px" }}
          />
          {/* Manchas en oreja derecha */}
          <circle cx="100" cy="52" r="5" fill="#334155" />
          <circle cx="95" cy="68" r="3.5" fill="#334155" />

          {/* Cuerpo principal de Manchi (curvas Ahead redondeadas) */}
          <path
            d="M60 16 C34 16, 22 36, 22 66 C22 92, 36 112, 60 112 C84 112, 98 92, 98 66 C98 36, 86 16, 60 16 Z"
            fill="url(#bodyGrad)"
            stroke="#F1F5F9"
            strokeWidth="2.5"
            filter="url(#softGlow)"
          />

          {/* Manchas dálmata icónicas */}
          <circle cx="34" cy="48" r="6" fill="#334155" />
          <circle cx="40" cy="88" r="7" fill="#334155" />
          <circle cx="82" cy="78" r="5.5" fill="#334155" />
          <circle cx="76" cy="38" r="4" fill="#475569" />
          <ellipse cx="30" cy="70" rx="3.5" ry="5" fill="#475569" />

          {/* Mejillas sonrosadas suaves */}
          <circle cx="38" cy="68" r="6" fill="#F43F5E" opacity="0.18" />
          <circle cx="82" cy="68" r="6" fill="#F43F5E" opacity="0.18" />

          {/* Expresión de Ojos según variante */}
          {variant === 'sleeping' ? (
            // Ojos cerrados durmiendo
            <g stroke="#1E293B" strokeWidth="3" strokeLinecap="round">
              <path d="M42 56 Q47 62 52 56" fill="none" />
              <path d="M68 56 Q73 62 78 56" fill="none" />
            </g>
          ) : variant === 'winking' ? (
            // Ojo izquierdo guiñando, ojo derecho abierto
            <g>
              <path d="M40 56 Q46 62 52 56" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              <motion.g
                animate={{ scaleY: [1, 1, 0.1, 1] }}
                transition={blinkTransition}
                style={{ transformOrigin: "73px 56px" }}
              >
                <circle cx="73" cy="56" r="9" fill="#1E293B" />
                <circle cx="70" cy="53" r="3" fill="#FFFFFF" />
              </motion.g>
            </g>
          ) : (
            // Ojos estándar grandes y tiernos
            <g>
              <motion.g
                animate={{ scaleY: [1, 1, 0.1, 1] }}
                transition={blinkTransition}
                style={{ transformOrigin: "47px 56px" }}
              >
                <circle cx="47" cy="56" r="8.5" fill="#1E293B" />
                <circle cx="44.5" cy="53.5" r="2.8" fill="#FFFFFF" />
              </motion.g>

              <motion.g
                animate={{ scaleY: [1, 1, 0.1, 1] }}
                transition={blinkTransition}
                style={{ transformOrigin: "73px 56px" }}
              >
                <circle cx="73" cy="56" r="8.5" fill="#1E293B" />
                <circle cx="70.5" cy="53.5" r="2.8" fill="#FFFFFF" />
              </motion.g>
            </g>
          )}

          {/* Gafas para variante 'nerd' */}
          {variant === 'nerd' && (
            <g stroke="#475569" strokeWidth="2.5" fill="none">
              <circle cx="47" cy="56" r="13" />
              <circle cx="73" cy="56" r="13" />
              <path d="M60 56 L60 54" strokeWidth="3" />
              <path d="M34 54 L24 50" />
              <path d="M86 54 L96 50" />
            </g>
          )}

          {/* Nariz tierna de perrito */}
          <ellipse cx="60" cy="64" rx="4.5" ry="3.2" fill="#1E293B" />

          {/* Sonrisa amistosa */}
          <path
            d="M54 69 C57 73, 60 72, 60 69 C60 72, 63 73, 66 69"
            stroke="#1E293B"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Collar con dije de corazón o tema */}
          <path d="M40 98 Q60 106 80 98" stroke={themeColor} strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="103" r="4.5" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />

          {/* Accesorio: Audífonos de aprendizaje para 'guide' */}
          {variant === 'guide' && (
            <g>
              <path d="M26 48 C24 20, 96 20, 94 48" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" fill="none" />
              <rect x="18" y="44" width="10" height="18" rx="5" fill="#0284C7" />
              <rect x="92" y="44" width="10" height="18" rx="5" fill="#0284C7" />
            </g>
          )}

          {/* Accesorio: Lupa para 'detective' */}
          {variant === 'detective' && (
            <g>
              <circle cx="88" cy="74" r="10" stroke="#0284C7" strokeWidth="3" fill="#E0F2FE" fillOpacity="0.4" />
              <path d="M96 82 L106 92" stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}

          {/* Accesorio: Corazón flotante para 'love' */}
          {variant === 'love' && (
            <motion.path
              d="M92 36 C92 30, 98 26, 102 30 C106 26, 112 30, 112 36 C112 44, 102 48, 102 52 C102 48, 92 44, 92 36 Z"
              fill="#F43F5E"
              animate={{ scale: [1, 1.2, 1], y: [-2, -6, -2] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {/* Manito haciendo seña de victoria / amor en LSV para 'celebrating' o 'winking' */}
          {(variant === 'celebrating' || variant === 'winking') && (
            <g transform="translate(14, 68)">
              {/* Patita blanca con mancha haciendo signo de V */}
              <rect x="0" y="0" width="16" height="18" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <circle cx="8" cy="8" r="3" fill="#334155" />
            </g>
          )}
        </svg>
      </motion.div>

      {/* Sombra elíptica suave debajo de Manchi */}
      {showShadow && (
        <motion.div
          animate={
            variant === 'floating' || variant === 'celebrating'
              ? { scale: [1, 0.8, 1], opacity: [0.25, 0.12, 0.25] }
              : { scale: [1, 0.9, 1], opacity: [0.22, 0.16, 0.22] }
          }
          transition={{
            duration: variant === 'celebrating' ? 1.4 : 2.6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-16 h-3 bg-slate-400 rounded-full blur-[2px] mt-1"
        />
      )}
    </div>
  );
};
