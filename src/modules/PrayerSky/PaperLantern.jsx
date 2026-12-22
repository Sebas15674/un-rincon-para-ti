import React from 'react';
import { motion } from 'framer-motion';

/**
 * Linterna de papel brillante hecha con SVG/CSS y animada con Framer Motion.
 * Sube suavemente desde el punto de toque y queda flotando con un vaivén cálido.
 */
export default function PaperLantern({ lantern, isActive, onFocus }) {
  const {
    id,
    startX,
    startY,
    targetX,
    targetY,
    scale,
    swayAmount,
    swayDuration,
    label,
  } = lantern;

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onFocus?.(lantern);
      }}
      aria-label={`Ver intención: ${label}`}
      initial={{
        left: `${startX}%`,
        top: `${startY}%`,
        x: '-50%',
        y: '-50%',
        scale: 0.35,
        opacity: 0,
      }}
      animate={{
        left: `${targetX}%`,
        top: `${targetY}%`,
        x: '-50%',
        y: '-50%',
        scale,
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.4,
        y: '-90%',
        transition: { duration: 0.45 },
      }}
      transition={{
        left: { duration: 3.4, ease: [0.16, 1, 0.3, 1] },
        top: { duration: 3.6, ease: [0.16, 1, 0.3, 1] },
        scale: { duration: 1.2, ease: 'easeOut' },
        opacity: { duration: 0.7, ease: 'easeOut' },
      }}
      className="group absolute z-10 cursor-pointer p-2 focus:outline-none"
    >
      {/* Flotación continua suave */}
      <motion.div
        animate={{
          y: [0, -9, 3, -5, 0],
          x: [0, swayAmount, -swayAmount * 0.65, swayAmount * 0.35, 0],
          rotate: [-1.5, 2, -1.8, 1.2, -1.5],
        }}
        transition={{
          duration: swayDuration,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex items-center justify-center"
      >
        {/* Halo cálido alrededor de la linterna */}
        <span
          className={`pointer-events-none absolute rounded-full blur-xl transition-opacity duration-500 ${
            isActive ? 'h-24 w-24 opacity-85' : 'h-20 w-20 opacity-55 group-hover:opacity-80'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(255, 206, 115, 0.65) 0%, rgba(235, 146, 52, 0.22) 55%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        {/* Cuerpo SVG de la linterna de papel */}
        <svg
          width="48"
          height="62"
          viewBox="0 0 48 62"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-[0_0_12px_rgba(255,198,107,0.55)]"
        >
          <defs>
            <radialGradient
              id={`lanternCore-${id}`}
              cx="50%"
              cy="68%"
              r="62%"
            >
              <stop offset="0%" stopColor="#FFFBE8" />
              <stop offset="38%" stopColor="#FFDA85" />
              <stop offset="76%" stopColor="#EB9B3C" />
              <stop offset="100%" stopColor="#B85C1C" />
            </radialGradient>
            <linearGradient
              id={`lanternRim-${id}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFE5A8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#9C4312" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Silueta principal de papel translúcido */}
          <path
            d="M11 10C11 6.5 16.8 4 24 4C31.2 4 37 6.5 37 10L41 34C41.5 38.5 38.2 44.5 33 47.5L31.5 50.5C30.8 51.8 27.6 52.8 24 52.8C20.4 52.8 17.2 51.8 16.5 50.5L15 47.5C9.8 44.5 6.5 38.5 7 34L11 10Z"
            fill={`url(#lanternCore-${id})`}
            stroke={`url(#lanternRim-${id})`}
            strokeWidth="1"
          />

          {/* Costillas delicadas de la estructura de papel */}
          <path
            d="M18 5.2C15.8 18 15.5 34 18.8 51"
            stroke="#FFF4D1"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />
          <path
            d="M30 5.2C32.2 18 32.5 34 29.2 51"
            stroke="#FFF4D1"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />

          {/* Aro inferior de madera/alambre */}
          <ellipse
            cx="24"
            cy="51.2"
            rx="7.5"
            ry="2.2"
            fill="#6D2F0D"
            fillOpacity="0.85"
            stroke="#F6C876"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />

          {/* Llama interior cálida y viva */}
          <g className="animate-flicker origin-center">
            <ellipse
              cx="24"
              cy="46.5"
              rx="4.2"
              ry="6"
              fill="#FFFDF2"
              fillOpacity="0.92"
            />
            <ellipse
              cx="24"
              cy="48.2"
              rx="2.2"
              ry="3.2"
              fill="#FFCC66"
            />
          </g>
        </svg>
      </motion.div>
    </motion.button>
  );
}
