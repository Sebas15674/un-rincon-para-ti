import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, RotateCcw, Sparkles, Star } from 'lucide-react';
import { FRIEND_NAME } from '../../data/config';
import {
  LANTERN_WISHES,
  PRAYER_SKY_CLOSING,
  PRAYER_SKY_COPY,
} from '../../data/lanternsData';
import TactileButton from '../../components/TactileButton';
import PaperLantern from './PaperLantern';

// Posiciones armoniosas en la zona superior del cielo para que las linternas no se encimen
const SKY_SLOTS = [
  { x: 24, y: 26, scale: 0.94 },
  { x: 76, y: 23, scale: 0.88 },
  { x: 50, y: 19, scale: 1.02 },
  { x: 16, y: 39, scale: 0.82 },
  { x: 84, y: 37, scale: 0.9 },
  { x: 37, y: 33, scale: 0.96 },
  { x: 64, y: 32, scale: 0.86 },
];

function getSlotForIndex(index) {
  if (index < SKY_SLOTS.length) {
    return SKY_SLOTS[index];
  }
  // Si en el futuro agregas más de 7 deseos, calcula posiciones distribuidas automáticamente
  const x = 16 + ((index * 29) % 68);
  const y = 18 + ((index * 13) % 28);
  const scale = 0.8 + ((index * 7) % 22) / 100;
  return { x, y, scale };
}

function interpolateName(text) {
  return text.replaceAll('{name}', FRIEND_NAME);
}

export default function PrayerSky({ onAtmosphereChange }) {
  const [litLanterns, setLitLanterns] = useState([]);
  const [activeLanternId, setActiveLanternId] = useState(null);
  const [showClosing, setShowClosing] = useState(false);
  const [ripples, setRipples] = useState([]);

  const skyRef = useRef(null);
  const closingTimerRef = useRef(null);

  const totalLanterns = LANTERN_WISHES.length;
  const litCount = litLanterns.length;
  const allLit = litCount >= totalLanterns;

  useEffect(() => {
    onAtmosphereChange?.('sky');
  }, [onAtmosphereChange]);

  useEffect(() => {
    return () => {
      if (closingTimerRef.current) {
        clearTimeout(closingTimerRef.current);
      }
    };
  }, []);

  const spawnRipple = useCallback((xPercent, yPercent) => {
    const rippleId = `${Date.now()}-${Math.random()}`;
    setRipples((prev) => [...prev, { id: rippleId, x: xPercent, y: yPercent }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((item) => item.id !== rippleId));
    }, 900);
  }, []);

  const lightNextLantern = useCallback(
    (tapXPercent = 50, tapYPercent = 66) => {
      if (showClosing) return;

      // Si ya encendió todas y vuelve a tocar el cielo, muestra el mensaje final de inmediato
      if (allLit) {
        if (closingTimerRef.current) clearTimeout(closingTimerRef.current);
        setShowClosing(true);
        return;
      }

      const nextIndex = litLanterns.length;
      const wish = LANTERN_WISHES[nextIndex];
      if (!wish) return;

      const slot = getSlotForIndex(nextIndex);
      const clampedStartX = Math.min(88, Math.max(12, tapXPercent));
      const clampedStartY = Math.min(78, Math.max(26, tapYPercent));

      const newLantern = {
        ...wish,
        startX: clampedStartX,
        startY: clampedStartY,
        targetX: slot.x,
        targetY: slot.y,
        scale: slot.scale,
        swayAmount: 5 + (nextIndex % 4) * 2.2,
        swayDuration: 6.2 + (nextIndex % 3) * 1.3,
      };

      spawnRipple(clampedStartX, clampedStartY);
      setLitLanterns((prev) => [...prev, newLantern]);
      setActiveLanternId(newLantern.id);

      // Si esta fue la última linterna, revela el cierre suavemente después de darle tiempo a leer
      if (nextIndex + 1 >= totalLanterns) {
        if (closingTimerRef.current) clearTimeout(closingTimerRef.current);
        closingTimerRef.current = setTimeout(() => {
          setShowClosing(true);
        }, 4200);
      }
    },
    [allLit, litLanterns.length, showClosing, spawnRipple, totalLanterns]
  );

  const handleSkyClick = useCallback(
    (event) => {
      if (!skyRef.current || showClosing) return;
      const rect = skyRef.current.getBoundingClientRect();
      const xPercent = ((event.clientX - rect.left) / rect.width) * 100;
      const yPercent = ((event.clientY - rect.top) / rect.height) * 100;
      lightNextLantern(xPercent, yPercent);
    },
    [lightNextLantern, showClosing]
  );

  const handleFocusLantern = useCallback((lantern) => {
    setActiveLanternId(lantern.id);
    setShowClosing(false);
  }, []);

  const handleRevealClosingNow = useCallback((event) => {
    event.stopPropagation();
    if (closingTimerRef.current) clearTimeout(closingTimerRef.current);
    setShowClosing(true);
  }, []);

  const handleResetSky = useCallback((event) => {
    event.stopPropagation();
    if (closingTimerRef.current) clearTimeout(closingTimerRef.current);
    setShowClosing(false);
    setLitLanterns([]);
    setActiveLanternId(null);
  }, []);

  const activeLantern =
    litLanterns.find((item) => item.id === activeLanternId) ||
    litLanterns[litLanterns.length - 1] ||
    null;

  return (
    <div
      ref={skyRef}
      onClick={handleSkyClick}
      className="relative flex w-full flex-1 cursor-pointer select-none flex-col overflow-hidden"
    >
      {/* Ondas luminosas al tocar el cielo */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              initial={{ opacity: 0.7, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              style={{ left: `${ripple.x}%`, top: `${ripple.y}%` }}
              className="absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-300/60 bg-gold-300/10"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Lienzo de linternas flotantes */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        <AnimatePresence>
          {litLanterns.map((lantern) => (
            <PaperLantern
              key={lantern.id}
              lantern={lantern}
              isActive={activeLantern?.id === lantern.id && !showClosing}
              onFocus={handleFocusLantern}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Contenido centrado sobre el cielo */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pt-4 pb-28 sm:pt-6">
        {/* Cabecera superior + contador discreto */}
        <div className="pointer-events-none flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-300/80">
              {PRAYER_SKY_COPY.eyebrow}
            </p>
            <h1 className="mt-1 font-serif text-2xl font-normal text-ivory-50 sm:text-3xl">
              {PRAYER_SKY_COPY.title}
            </h1>
          </div>

          {/* Contador discreto de linternas */}
          <div className="glass-panel flex flex-col items-end rounded-2xl px-3.5 py-2">
            <div className="flex items-center gap-1.5 text-xs font-medium text-gold-200">
              <Star className="h-3.5 w-3.5 fill-gold-300/60 text-gold-300" />
              <span>
                {litCount} / {totalLanterns}
              </span>
            </div>
            <span className="text-[10px] tracking-wider text-ivory-300/75">
              {PRAYER_SKY_COPY.counterSuffix}
            </span>
          </div>
        </div>

        {/* Zona central/inferior interactiva: centrada al inicio y abajo cuando hay linternas */}
        <div
          className={`flex flex-1 flex-col items-center ${
            litCount === 0
              ? 'justify-center py-8'
              : 'justify-end pt-36 sm:pt-40'
          }`}
        >
          {showClosing ? (
            /* Mensaje final de cierre (Clímax) */
            <motion.div
              key="sky-closing"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel relative w-full max-w-md cursor-default overflow-hidden rounded-3xl p-6 text-center sm:p-7"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-gold-300/20 via-gold-400/5 to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/35 bg-gold-400/15 shadow-glow">
                  <Sparkles className="h-5 w-5 text-gold-200" />
                </div>

                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold-300/85">
                  {PRAYER_SKY_CLOSING.eyebrow}
                </p>

                <h2 className="mt-2 font-serif text-2xl font-normal text-ivory-50 sm:text-3xl">
                  {PRAYER_SKY_CLOSING.title}
                </h2>

                <div className="mx-auto my-4 h-px w-14 bg-gradient-to-r from-transparent via-gold-300/55 to-transparent" />

                <div className="space-y-3 text-sm leading-relaxed text-ivory-200/90 sm:text-[15px]">
                  {PRAYER_SKY_CLOSING.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{interpolateName(paragraph)}</p>
                  ))}
                </div>

                <p className="mt-4 font-serif text-sm italic text-gold-200/90">
                  — {PRAYER_SKY_CLOSING.signature}
                </p>

                <div className="mt-5 flex justify-center">
                  <TactileButton
                    variant="glass"
                    onClick={handleResetSky}
                    className="px-5 py-2.5 text-xs sm:text-sm"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-gold-200" />
                    <span>{PRAYER_SKY_CLOSING.resetButton}</span>
                  </TactileButton>
                </div>
              </div>
            </motion.div>
          ) : litCount === 0 ? (
            /* Estado inicial antes de encender la primera linterna */
            <motion.div
              key="sky-empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="glass-panel flex w-full max-w-sm flex-col items-center rounded-3xl px-6 py-8 text-center"
            >
              <div className="mb-4 flex h-12 w-12 animate-pulse items-center justify-center rounded-full border border-gold-300/40 bg-gold-400/15 shadow-glow">
                <Flame className="h-5 w-5 text-gold-200" />
              </div>

              <p className="max-w-xs font-serif text-lg italic text-ivory-100 sm:text-xl">
                {PRAYER_SKY_COPY.instruction}
              </p>

              <div className="mt-6">
                <TactileButton
                  variant="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    lightNextLantern(50, 62);
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{PRAYER_SKY_COPY.buttonLabel}</span>
                </TactileButton>
              </div>
            </motion.div>
          ) : (
            /* Tarjeta del deseo / oración de la linterna encendida */
            <motion.div
              key={`wish-${activeLantern?.id}`}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel w-full max-w-md cursor-default rounded-3xl p-5 text-center sm:p-6"
            >
              <div className="mb-2 flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-300/85">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-300 shadow-[0_0_8px_rgba(238,208,137,0.9)]" />
                {activeLantern?.label}
              </div>

              <p className="font-serif text-lg leading-relaxed text-ivory-50 sm:text-xl">
                {activeLantern?.text}
              </p>

              {/* Indicador de progreso y botón de acción rápida */}
              <div className="mt-4 flex flex-col items-center gap-3 border-t border-white/[0.08] pt-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {LANTERN_WISHES.map((wish, idx) => (
                    <span
                      key={wish.id}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        idx < litCount
                          ? 'w-4 bg-gold-300 shadow-[0_0_8px_rgba(238,208,137,0.75)]'
                          : 'w-1.5 bg-white/20'
                      }`}
                    />
                  ))}
                </div>

                {allLit ? (
                  <TactileButton
                    variant="primary"
                    onClick={handleRevealClosingNow}
                    className="px-5 py-2 text-xs sm:text-sm"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{PRAYER_SKY_COPY.revealClosingButton}</span>
                  </TactileButton>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="text-[11px] text-ivory-300/75">
                      {PRAYER_SKY_COPY.instruction}
                    </span>
                    <TactileButton
                      variant="glass"
                      onClick={(e) => {
                        e.stopPropagation();
                        lightNextLantern(28 + ((litCount * 23) % 46), 64);
                      }}
                      className="px-4 py-1.5 text-xs"
                    >
                      <Flame className="h-3.5 w-3.5 text-gold-200" />
                      <span>{PRAYER_SKY_COPY.buttonLabel}</span>
                    </TactileButton>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
