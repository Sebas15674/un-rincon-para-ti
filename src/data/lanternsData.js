/**
 * ============================================================================
 * DATOS DEL MÓDULO 2: CIELO DE ORACIONES (LINTERNAS FLOTANTES)
 * ============================================================================
 * Cada elemento en `LANTERN_WISHES` representa una linterna que se encenderá
 * al tocar el cielo. El contador total y el mensaje final de cierre se
 * ajustan automáticamente a la cantidad de deseos que pongas aquí.
 * ============================================================================
 */

export const PRAYER_SKY_COPY = {
  eyebrow: 'Cielo de oraciones',
  title: 'Luces para lo que viene',
  instruction: 'Toca el cielo para encender una intención',
  buttonLabel: 'Encender una luz',
  counterSuffix: 'luces encendidas',
  revealClosingButton: 'Leer mensaje final',
};

export const LANTERN_WISHES = [
  {
    id: 1,
    label: 'Por tu paz',
    text: 'Que nunca te falte esa paz bonita en el corazón, incluso cuando los días se muevan rápido o traigan preguntas nuevas.',
  },
  {
    id: 2,
    label: 'Por tus sueños',
    text: 'Que cada meta que guardas en silencio encuentre puertas abiertas, buenos tiempos y la alegría de verse cumplida.',
  },
  {
    id: 3,
    label: 'Por tu trabajo y proyectos',
    text: 'Que Dios bendiga todo lo que emprendas, que tu esfuerzo sea siempre bien valorado y que nunca pierdas el entusiasmo por crecer.',
  },
  {
    id: 4,
    label: 'Por tu alegría',
    text: 'Que te sobren motivos sencillos para reírte con ganas, rodeada de personas que te sumen y te cuiden el corazón.',
  },
  {
    id: 5,
    label: 'Por tu protección',
    text: 'Que Dios siempre te guarde al salir y al volver, te dé discernimiento en cada decisión y te acompañe en cada paso.',
  },
  {
    id: 6,
    label: 'Por tu fortaleza',
    text: 'Que nunca olvides lo valiosa, capaz y luminosa que eres, ni siquiera en los días en que el cansancio intente decir lo contrario.',
  },
  {
    id: 7,
    label: 'Por tu futuro',
    text: 'Que la etapa que tienes por delante te sorprenda con cosas mejores de las que imaginas, llenas de propósito y gratitud.',
  },
];

/**
 * Mensaje final de clímax al encender todas las linternas.
 * Puedes usar `{name}` dentro del texto para insertar automáticamente `FRIEND_NAME`.
 */
export const PRAYER_SKY_CLOSING = {
  eyebrow: 'El cielo está encendido',
  title: 'Gracias por haber coincidido',
  paragraphs: [
    'No importa cómo se acomoden los tiempos ni hacia dónde vayan los caminos más adelante: haber coincidido contigo siempre va a ser algo bonito de agradecer.',
    'Este detalle no pide nada ni busca comprometerte; solo quería dejarte un lugar tranquilo que te recuerde que mereces paz, risas sinceras, sueños cumplidos y la certeza de que Dios siempre cuida tus pasos, {name}.',
  ],
  signature: 'Siempre te deseo lo mejor',
  resetButton: 'Encender el cielo otra vez',
};
