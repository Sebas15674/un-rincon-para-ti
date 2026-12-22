/**
 * ============================================================================
 * CONFIGURACIÓN GENERAL DE LA APLICACIÓN
 * ============================================================================
 * 1. Cambia `FRIEND_NAME` por el nombre real de tu amiga. Se actualizará
 *    automáticamente en la bienvenida, los títulos y los mensajes.
 * 2. Para agregar nuevos módulos en el futuro (ej. Cartas por fecha, Playlist):
 *    - Crea tu carpeta en `src/modules/NombreModulo/index.jsx`
 *    - Regístralo en `src/modules/index.js`
 *    - Añade su entrada en el arreglo `MODULES_CONFIG` de abajo para que
 *      aparezca automáticamente en la barra flotante inferior.
 * ============================================================================
 */

export const FRIEND_NAME = 'Laura de los Ángeles';

export const APP_CONFIG = {
  // Configuración de la pantalla de bienvenida
  welcome: {
    eyebrow: 'Un pequeño rincón para ti',
    greeting: 'Hola,',
    subtitle:
      'Hice este pequeño espacio sin prisa, solo para acompañarte cuando quieras una sonrisa, un respiro o un buen recordatorio.',
    noPressureNote:
      'No conlleva ningún compromiso ni espera nada a cambio: es simplemente un detalle sincero de alguien que te aprecia y siempre te desea lo mejor.',
    enterButton: 'Abrir este rincón',
    skipButton: 'Entrar directo',
    // Clave en sessionStorage para no repetir la intro si recarga la página
    sessionStorageKey: 'para_laura_welcome_seen_v2',
  },

  // Encabezado discreto superior
  header: {
    subtitle: 'Con cariño sincero',
  },
};

/**
 * Módulos disponibles en el dock flotante inferior.
 * El primer módulo será la vista inicial después de la bienvenida.
 *
 * Íconos soportados en FloatingDock (Lucide):
 * 'Sparkles' | 'Flame' | 'Mail' | 'Music' | 'Star' | 'Heart' | 'BookOpen'
 */
export const MODULES_CONFIG = [
  {
    id: 'mood-selector',
    label: 'Modo del día',
    shortLabel: 'Tu modo',
    icon: 'Sparkles',
    description: 'Elige cómo te sientes hoy',
  },
  {
    id: 'prayer-sky',
    label: 'Cielo de oraciones',
    shortLabel: 'El cielo',
    icon: 'Star',
    description: 'Enciende intenciones en el cielo',
  },
  /*
   * EJEMPLO PARA FUTUROS MÓDULOS:
   * {
   *   id: 'timed-letters',
   *   label: 'Cartas',
   *   shortLabel: 'Cartas',
   *   icon: 'Mail',
   *   description: 'Cartas desbloqueables por fecha',
   * },
   */
];
