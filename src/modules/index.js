import MoodSelector from './MoodSelector';
import PrayerSky from './PrayerSky';

/**
 * ============================================================================
 * REGISTRO CENTRAL DE MÓDULOS
 * ============================================================================
 * Cada clave debe coincidir con el `id` definido en `MODULES_CONFIG`
 * dentro de `src/data/config.js`.
 *
 * Para agregar un nuevo módulo en el futuro:
 * 1. Crea tu componente en `src/modules/NuevoModulo/index.jsx`
 * 2. Impórtalo aquí y añádelo al objeto `MODULE_REGISTRY`
 * 3. Registra su pestaña en `MODULES_CONFIG` (`src/data/config.js`)
 * ============================================================================
 */
export const MODULE_REGISTRY = {
  'mood-selector': MoodSelector,
  'prayer-sky': PrayerSky,
};
