import React from 'react';
import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 text-night-950 font-medium shadow-glow hover:brightness-105',
  glass:
    'bg-white/[0.06] hover:bg-white/[0.11] text-ivory-100 border border-gold-300/25 hover:border-gold-300/45 backdrop-blur-md',
  ghost:
    'bg-transparent hover:bg-white/[0.06] text-ivory-300 hover:text-ivory-100',
};

export default function TactileButton({
  children,
  onClick,
  variant = 'glass',
  className = '',
  type = 'button',
  disabled = false,
  ...rest
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.015 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70 disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant] || VARIANTS.glass} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
