import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Flame,
  Mail,
  Music,
  Star,
  Heart,
  BookOpen,
} from 'lucide-react';

const DOCK_ICONS = {
  Sparkles,
  Flame,
  Mail,
  Music,
  Star,
  Heart,
  BookOpen,
};

export default function FloatingDock({ modules, activeModuleId, onSelect }) {
  return (
    <nav
      aria-label="Navegación principal"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-safe pt-2"
    >
      <div className="glass-dock pointer-events-auto flex items-center gap-1.5 rounded-full p-1.5">
        {modules.map((mod) => {
          const IconComponent = DOCK_ICONS[mod.icon] || Sparkles;
          const isActive = mod.id === activeModuleId;

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelect(mod.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium tracking-wide transition-colors sm:px-5 sm:text-sm ${
                isActive
                  ? 'text-night-950'
                  : 'text-ivory-200/80 hover:text-ivory-50'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeDockPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-300 via-gold-200 to-gold-300 shadow-glow"
                />
              )}
              <IconComponent className="relative z-10 h-4 w-4 shrink-0" />
              <span className="relative z-10 whitespace-nowrap">
                {mod.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
