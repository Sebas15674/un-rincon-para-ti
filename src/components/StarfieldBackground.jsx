import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Paletas de atmósfera que responden suavemente al módulo o estado de ánimo activo.
 */
const ATMOSPHERES = {
  default: {
    topGlow: 'rgba(30, 58, 118, 0.34)',
    bottomGlow: 'rgba(201, 152, 62, 0.14)',
    accentGlow: 'rgba(67, 56, 128, 0.16)',
  },
  serene: {
    // Tono sereno especial para "Necesito Paz"
    topGlow: 'rgba(28, 96, 130, 0.38)',
    bottomGlow: 'rgba(45, 160, 175, 0.18)',
    accentGlow: 'rgba(125, 185, 224, 0.14)',
  },
  rose: {
    topGlow: 'rgba(92, 42, 76, 0.34)',
    bottomGlow: 'rgba(227, 150, 120, 0.14)',
    accentGlow: 'rgba(201, 152, 62, 0.12)',
  },
  warm: {
    topGlow: 'rgba(72, 48, 36, 0.36)',
    bottomGlow: 'rgba(227, 165, 80, 0.18)',
    accentGlow: 'rgba(130, 82, 42, 0.14)',
  },
  radiant: {
    topGlow: 'rgba(56, 48, 92, 0.34)',
    bottomGlow: 'rgba(238, 208, 137, 0.22)',
    accentGlow: 'rgba(227, 185, 95, 0.16)',
  },
  sky: {
    topGlow: 'rgba(16, 36, 86, 0.44)',
    bottomGlow: 'rgba(227, 170, 82, 0.18)',
    accentGlow: 'rgba(48, 72, 135, 0.2)',
  },
};

// Generador determinista ligero para evitar parpadeos al re-renderizar
function createStars(count = 56) {
  const stars = [];
  for (let i = 0; i < count; i += 1) {
    const seed = (i * 9301 + 49297) % 233280;
    const rand1 = seed / 233280;
    const seed2 = (seed * 9301 + 49297) % 233280;
    const rand2 = seed2 / 233280;
    const seed3 = (seed2 * 9301 + 49297) % 233280;
    const rand3 = seed3 / 233280;

    const isGolden = i % 7 === 0;
    const size = isGolden ? 2 + rand3 * 1.4 : 1 + rand3 * 1.3;

    stars.push({
      id: i,
      left: `${(rand1 * 96 + 2).toFixed(2)}%`,
      top: `${(rand2 * 92 + 2).toFixed(2)}%`,
      size,
      duration: `${(3.2 + rand3 * 4.5).toFixed(2)}s`,
      delay: `${(rand1 * 5).toFixed(2)}s`,
      isGolden,
    });
  }
  return stars;
}

export default function StarfieldBackground({ atmosphere = 'default' }) {
  const stars = useMemo(() => createStars(58), []);
  const palette = ATMOSPHERES[atmosphere] || ATMOSPHERES.default;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night-950"
      aria-hidden="true"
    >
      {/* Degradado nocturno base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, #0E1835 0%, #070C1D 52%, #040711 100%)',
        }}
      />

      {/* Nebulosa superior reactiva */}
      <motion.div
        className="absolute -top-24 left-1/2 h-[30rem] w-[34rem] -translate-x-1/2 rounded-full blur-[95px]"
        animate={{ backgroundColor: palette.topGlow }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />

      {/* Resplandor lateral sutil */}
      <motion.div
        className="absolute right-[-10%] top-[36%] h-[22rem] w-[22rem] rounded-full blur-[110px]"
        animate={{ backgroundColor: palette.accentGlow }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />

      {/* Calidez dorada suave desde abajo */}
      <motion.div
        className="absolute -bottom-28 left-1/2 h-[24rem] w-[30rem] -translate-x-1/2 rounded-full blur-[100px]"
        animate={{ backgroundColor: palette.bottomGlow }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />

      {/* Campo de estrellas sutiles */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <span
            key={star.id}
            className="animate-twinkle absolute rounded-full"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--twinkle-duration': star.duration,
              animationDelay: star.delay,
              backgroundColor: star.isGolden ? '#F3D999' : '#E8EEF9',
              boxShadow: star.isGolden
                ? '0 0 8px rgba(243, 217, 153, 0.7)'
                : '0 0 4px rgba(232, 238, 249, 0.45)',
            }}
          />
        ))}
      </div>

      {/* Estrellas fugaces muy sutiles y ocasionales */}
      <motion.span
        className="absolute left-[12%] top-[16%] h-px w-24 origin-left rotate-[22deg] bg-gradient-to-r from-transparent via-gold-200/80 to-white"
        initial={{ opacity: 0, x: -40, y: -16 }}
        animate={{
          opacity: [0, 0.85, 0],
          x: [-40, 220],
          y: [-16, 90],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatDelay: 9.5,
          delay: 2.2,
          ease: 'easeOut',
        }}
      />
      <motion.span
        className="absolute right-[18%] top-[10%] h-px w-20 origin-left rotate-[152deg] bg-gradient-to-r from-transparent via-ivory-100/70 to-gold-200"
        initial={{ opacity: 0, x: 30, y: -10 }}
        animate={{
          opacity: [0, 0.7, 0],
          x: [30, -190],
          y: [-10, 95],
        }}
        transition={{
          duration: 1.35,
          repeat: Infinity,
          repeatDelay: 13,
          delay: 6.8,
          ease: 'easeOut',
        }}
      />

      {/* Grano editorial muy sutil para textura cálida */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.6) 0.5px, transparent 0.5px)',
          backgroundSize: '24px 24px',
        }}
      />
    </div>
  );
}
