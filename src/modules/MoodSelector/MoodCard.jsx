import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw, Sparkles } from 'lucide-react';
import TactileButton from '../../components/TactileButton';
import { MOOD_SELECTOR_COPY } from '../../data/moodsData';

export default function MoodCard({
  mood,
  message,
  messageKey,
  onNextMessage,
  icon: MoodIcon,
}) {
  if (!mood || !message) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel flex min-h-[170px] flex-col items-center justify-center rounded-3xl px-6 py-8 text-center"
      >
        <Sparkles className="mb-3 h-5 w-5 text-gold-300/60" />
        <p className="max-w-xs text-sm leading-relaxed text-ivory-300/80">
          {MOOD_SELECTOR_COPY.emptyPrompt}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8"
    >
      {/* Brillo ambiental superior según la categoría */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b ${mood.accentClasses.cardAccent}`}
        aria-hidden="true"
      />

      {/* Cabecera de la tarjeta */}
      <div className="relative z-10 mb-5 flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wider uppercase ${mood.accentClasses.badge}`}
        >
          {MoodIcon && <MoodIcon className="h-3.5 w-3.5" />}
          {mood.title}
        </span>
        <span className="text-[11px] tracking-widest text-ivory-300/60 uppercase">
          {mood.shortTag}
        </span>
      </div>

      {/* Cuerpo editorial del mensaje con transición fluida */}
      <div className="relative z-10 min-h-[128px] py-2 sm:min-h-[118px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={messageKey}
            initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <p className="font-serif text-xl leading-relaxed font-normal text-ivory-50 sm:text-2xl sm:leading-relaxed">
              {message.text}
            </p>

            {message.reference && (
              <p className="mt-4 flex items-center gap-2 text-xs tracking-wider text-sky-200/80 italic">
                <span className="inline-block h-px w-5 bg-sky-200/40" />
                {message.reference}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pie con acción "Otro mensaje" */}
      <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
        <span className="text-xs text-ivory-300/65">{mood.subtitle}</span>
        <TactileButton
          variant="glass"
          onClick={onNextMessage}
          className="px-4 py-2 text-xs sm:text-sm"
        >
          <RefreshCw className="h-3.5 w-3.5 text-gold-200" />
          <span>{MOOD_SELECTOR_COPY.nextMessageButton}</span>
        </TactileButton>
      </div>
    </motion.div>
  );
}
