import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Feather, Sparkles } from 'lucide-react';
import { APP_CONFIG, FRIEND_NAME } from '../data/config';
import TactileButton from './TactileButton';

export default function WelcomeIntro({ onEnter }) {
  const {
    eyebrow,
    greeting,
    subtitle,
    noPressureNote,
    enterButton,
    skipButton,
  } = APP_CONFIG.welcome;

  return (
    <motion.section
      key="welcome-intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, filter: 'blur(6px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-12 text-center"
    >
      {/* Botón discreto para saltar */}
      <motion.button
        type="button"
        onClick={onEnter}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.5 }}
        className="absolute right-5 top-5 rounded-full px-3 py-1.5 text-xs tracking-wider text-ivory-300/70 transition-colors hover:text-gold-200"
      >
        {skipButton}
      </motion.button>

      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        {/* Emblema celestial con halo luminoso y órbita delicada */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-7 flex h-20 w-20 items-center justify-center"
        >
          {/* Halo difuso dorado */}
          <span
            className="pointer-events-none absolute inset-0 rounded-full bg-gold-300/20 blur-xl"
            aria-hidden="true"
          />
          {/* Aro orbital giratorio muy sutil */}
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-gold-300/20"
            aria-hidden="true"
          >
            <span className="absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold-200 shadow-[0_0_8px_rgba(247,229,183,0.9)]" />
          </motion.span>
          {/* Medallón central */}
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold-300/35 bg-gradient-to-b from-gold-300/20 to-gold-500/5 shadow-glow">
            <Sparkles className="h-5 w-5 text-gold-200" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.7 }}
          className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold-300/85"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl font-normal leading-tight tracking-tight text-ivory-50 sm:text-4xl"
        >
          <span className="block text-2xl text-ivory-200/90 sm:text-3xl">
            {greeting}
          </span>
          <span className="text-gold-gradient mt-1.5 block text-[2.35rem] italic leading-[1.12] drop-shadow-[0_0_24px_rgba(238,208,137,0.22)] sm:text-5xl">
            {FRIEND_NAME}
          </span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.75 }}
          className="my-6 h-px w-20 bg-gradient-to-r from-transparent via-gold-300/60 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="max-w-xs text-sm leading-relaxed text-ivory-100/90 sm:max-w-sm sm:text-base"
        >
          {subtitle}
        </motion.p>

        {/* Nota serena y clara para que se sienta libre y sin presión */}
        {noPressureNote && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.8 }}
            className="glass-panel mt-6 w-full max-w-sm rounded-2xl px-4 py-3.5 text-left sm:px-5"
          >
            <div className="flex items-start gap-2.5">
              <Feather className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300/80" />
              <p className="text-xs leading-relaxed text-ivory-200/80 sm:text-[13px]">
                {noPressureNote}
              </p>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.96, duration: 0.7 }}
          className="mt-8"
        >
          <TactileButton
            variant="primary"
            onClick={onEnter}
            className="px-7 py-3.5 text-sm shadow-[0_0_36px_-4px_rgba(238,208,137,0.45)]"
          >
            <span>{enterButton}</span>
            <ArrowRight className="h-4 w-4" />
          </TactileButton>
        </motion.div>
      </div>
    </motion.section>
  );
}
