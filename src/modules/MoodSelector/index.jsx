import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Flame, MoonStar, Sunrise, Sparkles } from 'lucide-react';
import { FRIEND_NAME } from '../../data/config';
import { MOODS_DATA, MOOD_SELECTOR_COPY } from '../../data/moodsData';
import MoodCard from './MoodCard';

const MOOD_ICONS = {
  Flame,
  MoonStar,
  Sunrise,
  Crown,
  Sparkles,
};

function pickNonRepeatingIndex(length, previousIndex) {
  if (length <= 1) return 0;
  let nextIndex = Math.floor(Math.random() * length);
  while (nextIndex === previousIndex) {
    nextIndex = Math.floor(Math.random() * length);
  }
  return nextIndex;
}

export default function MoodSelector({ onAtmosphereChange }) {
  const [selectedMoodId, setSelectedMoodId] = useState(null);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [messageChangeCount, setMessageChangeCount] = useState(0);

  // Guarda el último índice mostrado por categoría para no repetir el inmediato anterior
  const lastIndexByMoodRef = useRef({});
  const cardSectionRef = useRef(null);

  const selectedMood =
    MOODS_DATA.find((item) => item.id === selectedMoodId) || null;

  useEffect(() => {
    if (!onAtmosphereChange) return;
    onAtmosphereChange(selectedMood ? selectedMood.atmosphere : 'default');
  }, [selectedMood, onAtmosphereChange]);

  const handleSelectMood = useCallback((mood) => {
    const prevIdx = lastIndexByMoodRef.current[mood.id] ?? -1;
    const nextIdx = pickNonRepeatingIndex(mood.messages.length, prevIdx);
    lastIndexByMoodRef.current[mood.id] = nextIdx;

    setSelectedMoodId(mood.id);
    setCurrentMessageIndex(nextIdx);
    setMessageChangeCount((c) => c + 1);

    // En pantallas pequeñas, asegura que la tarjeta sea visible cómodamente
    requestAnimationFrame(() => {
      cardSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  }, []);

  const handleNextMessage = useCallback(() => {
    if (!selectedMood) return;
    const prevIdx = currentMessageIndex;
    const nextIdx = pickNonRepeatingIndex(selectedMood.messages.length, prevIdx);
    lastIndexByMoodRef.current[selectedMood.id] = nextIdx;

    setCurrentMessageIndex(nextIdx);
    setMessageChangeCount((c) => c + 1);
  }, [selectedMood, currentMessageIndex]);

  const activeMessage = selectedMood
    ? selectedMood.messages[currentMessageIndex]
    : null;
  const ActiveIcon = selectedMood
    ? MOOD_ICONS[selectedMood.icon] || Sparkles
    : null;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col px-5 pt-4 pb-32 sm:pt-8">
      {/* Encabezado editorial */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-7 text-center"
      >
        <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.26em] text-gold-300/80">
          {MOOD_SELECTOR_COPY.eyebrow}
        </p>
        <h1 className="font-serif text-2xl leading-tight font-normal text-ivory-50 sm:text-4xl">
          <span className="block">{MOOD_SELECTOR_COPY.questionPrefix}</span>
          <span className="mt-1 block text-3xl sm:text-4xl">
            <span className="text-gold-gradient italic">{FRIEND_NAME}</span>
            {MOOD_SELECTOR_COPY.questionSuffix}
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-ivory-300/80 sm:max-w-sm sm:text-sm">
          {MOOD_SELECTOR_COPY.helperText}
        </p>
      </motion.header>

      {/* Grid 2x2 Mobile-First de modos */}
      <div
        role="radiogroup"
        aria-label="Selector de modo del día"
        className="mb-6 grid grid-cols-2 gap-3 sm:gap-3.5"
      >
        {MOODS_DATA.map((mood, idx) => {
          const IconComponent = MOOD_ICONS[mood.icon] || Sparkles;
          const isSelected = mood.id === selectedMoodId;

          return (
            <motion.button
              key={mood.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelectMood(mood)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.08 * idx,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className={`group relative flex flex-col items-start overflow-hidden rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/70 ${
                isSelected
                  ? `${mood.accentClasses.activeBorder} bg-white/[0.1] shadow-glow-soft`
                  : `${mood.accentClasses.border} bg-white/[0.04] hover:bg-white/[0.07]`
              }`}
            >
              {/* Resplandor interior del botón */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br transition-opacity duration-300 ${mood.accentClasses.glow} ${
                  isSelected ? 'opacity-100' : 'opacity-40 group-hover:opacity-75'
                }`}
                aria-hidden="true"
              />

              <div className="relative z-10 flex w-full items-center justify-between">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${mood.accentClasses.iconBg}`}
                >
                  <IconComponent className="h-4 w-4" />
                </span>

                {isSelected && (
                  <motion.span
                    layoutId="activeMoodDot"
                    className="h-2 w-2 rounded-full bg-gold-200 shadow-[0_0_10px_rgba(247,229,183,0.9)]"
                  />
                )}
              </div>

              <div className="relative z-10 mt-3.5">
                <h2 className="font-serif text-base font-medium leading-snug text-ivory-50 sm:text-lg">
                  {mood.title}
                </h2>
                <p className="mt-0.5 text-[11px] leading-snug text-ivory-300/80 sm:text-xs">
                  {mood.subtitle}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Tarjeta editorial del mensaje seleccionado */}
      <div ref={cardSectionRef}>
        <MoodCard
          mood={selectedMood}
          message={activeMessage}
          messageKey={`${selectedMoodId || 'none'}-${messageChangeCount}`}
          onNextMessage={handleNextMessage}
          icon={ActiveIcon}
        />
      </div>
    </div>
  );
}
