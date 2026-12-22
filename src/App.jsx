import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { APP_CONFIG, FRIEND_NAME, MODULES_CONFIG } from './data/config';
import { MODULE_REGISTRY } from './modules';
import StarfieldBackground from './components/StarfieldBackground';
import WelcomeIntro from './components/WelcomeIntro';
import FloatingDock from './components/FloatingDock';

function hasSeenWelcome() {
  try {
    return (
      window.sessionStorage.getItem(APP_CONFIG.welcome.sessionStorageKey) ===
      'true'
    );
  } catch {
    return false;
  }
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(() => !hasSeenWelcome());
  const [activeModuleId, setActiveModuleId] = useState(
    () => MODULES_CONFIG[0]?.id || 'mood-selector'
  );
  const [atmosphere, setAtmosphere] = useState('default');

  useEffect(() => {
    document.title = `Para ${FRIEND_NAME}`;
  }, []);

  const handleEnterApp = useCallback(() => {
    try {
      window.sessionStorage.setItem(
        APP_CONFIG.welcome.sessionStorageKey,
        'true'
      );
    } catch {
      // Ignora si el navegador restringe sessionStorage
    }
    setShowWelcome(false);
  }, []);

  const handleSelectModule = useCallback((moduleId) => {
    setActiveModuleId(moduleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const ActiveModuleComponent =
    MODULE_REGISTRY[activeModuleId] || MODULE_REGISTRY['mood-selector'];

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden text-ivory-100">
      {/* Fondo animado de estrellas y atmósfera reactiva */}
      <StarfieldBackground atmosphere={showWelcome ? 'default' : atmosphere} />

      <AnimatePresence mode="wait">
        {showWelcome ? (
          <WelcomeIntro key="welcome" onEnter={handleEnterApp} />
        ) : (
          <motion.div
            key="main-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex min-h-[100dvh] flex-col"
          >
            {/* Cabecera mínima y discreta */}
            <header className="mx-auto flex w-full max-w-2xl items-center justify-between gap-2 px-5 pt-4 pb-1">
              <div className="flex min-w-0 items-center gap-2 text-xs text-ivory-300/75">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold-300/80" />
                <span className="truncate font-serif italic text-ivory-100/90">
                  {FRIEND_NAME}
                </span>
              </div>
              <span className="shrink-0 text-[10px] tracking-[0.2em] text-ivory-300/55 uppercase">
                {APP_CONFIG.header.subtitle}
              </span>
            </header>

            {/* Contenedor del módulo activo */}
            <main className="flex flex-1 flex-col">
              <motion.section
                key={activeModuleId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col"
              >
                {ActiveModuleComponent && (
                  <ActiveModuleComponent
                    onAtmosphereChange={setAtmosphere}
                  />
                )}
              </motion.section>
            </main>

            {/* Dock flotante inferior */}
            <FloatingDock
              modules={MODULES_CONFIG}
              activeModuleId={activeModuleId}
              onSelect={handleSelectModule}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
