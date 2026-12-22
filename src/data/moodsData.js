/**
 * ============================================================================
 * DATOS DEL MÓDULO 1: SELECTOR DE "MODO DEL DÍA"
 * ============================================================================
 * Aquí puedes editar, quitar o agregar tantos mensajes como quieras en cada
 * categoría. Solo añade un nuevo objeto `{ text: '...' }` (y opcionalmente
 * `reference: '...'` para versículos o citas) dentro del arreglo `messages`.
 * ============================================================================
 */

export const MOOD_SELECTOR_COPY = {
  eyebrow: 'Modo del día',
  questionPrefix: '¿En qué modo estás hoy,',
  questionSuffix: '?',
  helperText: 'Elige cómo va tu día y abre un mensaje hecho para este momento.',
  nextMessageButton: 'Otro mensaje',
  emptyPrompt: 'Toca cualquiera de las tarjetas para leer algo pensado para ti.',
};

export const MOODS_DATA = [
  {
    id: 'caprichosa',
    title: 'Modo Caprichosa',
    shortTag: 'Con carácter',
    subtitle: 'Hoy no cedo tan fácil',
    icon: 'Flame',
    // Atmósfera visual del fondo ('default' | 'serene' | 'warm' | 'radiant' | 'rose')
    atmosphere: 'rose',
    accentClasses: {
      border: 'border-rose-300/25 hover:border-rose-300/45',
      activeBorder: 'border-rose-300/60',
      glow: 'from-rose-400/20 via-amber-300/10 to-transparent',
      badge: 'bg-rose-400/15 text-rose-200 border-rose-300/25',
      iconBg: 'bg-rose-400/15 text-rose-200',
      cardAccent: 'from-rose-400/15 via-gold-400/5 to-transparent',
    },
    messages: [
      {
        text: 'Oficialmente tienes razón hoy. Bueno… en un 65%. El otro 35% lo negociamos después con algo rico de comer.',
      },
      {
        text: 'Ese carácter tuyo que a veces parece complicado en realidad tiene su encanto. No cualquiera sostiene un capricho con tanta elegancia.',
      },
      {
        text: 'Hoy te concedo inmunidad diplomática: puedes llevar la contraria un rato y fingir que no te sacó una sonrisa leer esto.',
      },
      {
        text: 'Seamos honestos: si fueras demasiado fácil de convencer, sería muchísimo menos interesante conocerte.',
      },
      {
        text: 'Tienes ese talento especial de ponerte exigente justo cuando sabes que igual te van a dar la razón. Y lo curioso es que te funciona.',
      },
      {
        text: 'Respiración profunda… y sí, puedes quedarte con la última palabra hoy. Pero solo porque hoy el reglamento juega a tu favor.',
      },
      {
        text: 'Me da risa que hasta cuando estás en modo difícil se te nota el corazón bonito debajo de la armadura.',
      },
      {
        text: 'Alerta de nivel alto: hoy no se discute contigo, hoy se te consiente un poco y se sonríe. Trato hecho.',
      },
    ],
  },
  {
    id: 'paz',
    title: 'Necesito Paz',
    shortTag: 'Fe y calma',
    subtitle: 'Bajar el ruido un momento',
    icon: 'MoonStar',
    // Al elegir este modo, el cielo cambia suavemente a tonos serenos
    atmosphere: 'serene',
    accentClasses: {
      border: 'border-sky-300/25 hover:border-sky-300/45',
      activeBorder: 'border-sky-300/60',
      glow: 'from-sky-400/20 via-teal-300/10 to-transparent',
      badge: 'bg-sky-400/15 text-sky-200 border-sky-300/25',
      iconBg: 'bg-sky-400/15 text-sky-200',
      cardAccent: 'from-sky-400/15 via-teal-300/5 to-transparent',
    },
    messages: [
      {
        text: '«Quédense quietos, reconozcan que yo soy Dios.» No tienes que resolver todo esta noche; suelta lo que hoy no está en tus manos.',
        reference: 'Salmos 46:10',
      },
      {
        text: '«No temas, porque yo estoy contigo; no te angusties, porque yo soy tu Dios. Te fortaleceré y te ayudaré.»',
        reference: 'Isaías 41:10',
      },
      {
        text: 'Oración breve para hoy: Señor, aquieta los pensamientos que pesan, ordena lo que parece confuso y llena su corazón de esa paz que no depende de las circunstancias.',
        reference: 'Una pausa en fe',
      },
      {
        text: '«Y la paz de Dios, que sobrepasa todo entendimiento, cuidará sus corazones y sus pensamientos.» Respira hondo; estás sostenida.',
        reference: 'Filipenses 4:7',
      },
      {
        text: 'No todo lo que tarda está perdido, ni todo silencio significa ausencia. Dios sigue trabajando incluso en los detalles que hoy no alcanzas a ver.',
        reference: 'Confianza',
      },
      {
        text: '«Encomienda al Señor tu camino; confía en él, y él actuará.» Hoy puedes descansar un poco de intentar controlarlo todo.',
        reference: 'Salmos 37:5',
      },
      {
        text: 'Que esta noche el descanso llegue sin prisa, que tu mente encuentre claridad y que mañana amanezcas con fuerzas nuevas.',
        reference: 'Oración por tu descanso',
      },
      {
        text: '«El Señor es mi pastor, nada me faltará; en verdes pastos me hace descansar.» Detente un minuto; mereces ese respiro.',
        reference: 'Salmos 23:1-2',
      },
    ],
  },
  {
    id: 'pesado',
    title: 'Día Pesado',
    shortTag: 'Ánimo real',
    subtitle: 'Cuando el día exige de más',
    icon: 'Sunrise',
    atmosphere: 'warm',
    accentClasses: {
      border: 'border-amber-300/25 hover:border-amber-300/45',
      activeBorder: 'border-amber-300/60',
      glow: 'from-amber-400/20 via-orange-300/10 to-transparent',
      badge: 'bg-amber-400/15 text-amber-200 border-amber-300/25',
      iconBg: 'bg-amber-400/15 text-amber-200',
      cardAccent: 'from-amber-400/15 via-orange-300/5 to-transparent',
    },
    messages: [
      {
        text: 'Un día pesado no borra todo lo bien que lo vienes haciendo. Hoy ya diste bastante; permítete soltar el peso un rato.',
      },
      {
        text: 'Has salido adelante de días más complicados que este, incluso cuando dudaste de tus fuerzas. Tienes más temple del que a veces te reconoces.',
      },
      {
        text: 'No hace falta que hoy todo salga perfecto. A veces ganar el día es simplemente llegar al final manteniendo tu esencia intacta.',
      },
      {
        text: 'Ojalá pudieras verte con la misma admiración con la que te vemos quienes conocemos tu esfuerzo. Lo estás haciendo mejor de lo que crees.',
      },
      {
        text: 'Está completamente bien sentirse cansada. Descansar no es rendirse; es cuidar la fuerza que vas a necesitar para lo bueno que viene.',
      },
      {
        text: 'Aunque hoy todo se haya sentido cuesta arriba, sigues siendo una mujer capaz, inteligente y valiente. Mañana es página nueva.',
      },
      {
        text: 'Los días grises pasan, pero la constancia y el corazón que le pones a tus cosas siempre terminan dando fruto.',
      },
      {
        text: 'Si hoy el mundo estuvo demasiado ruidoso o exigente, haz una pausa. Tómate algo rico, desconéctate un rato y deja que el día cierre en paz.',
      },
    ],
  },
  {
    id: 'ego',
    title: 'Súbeme el Ego',
    shortTag: 'Sin modestia',
    subtitle: 'Verdades 100% objetivas',
    icon: 'Crown',
    atmosphere: 'radiant',
    accentClasses: {
      border: 'border-gold-300/30 hover:border-gold-300/55',
      activeBorder: 'border-gold-300/70',
      glow: 'from-gold-300/25 via-gold-400/10 to-transparent',
      badge: 'bg-gold-400/15 text-gold-200 border-gold-300/30',
      iconBg: 'bg-gold-400/15 text-gold-200',
      cardAccent: 'from-gold-300/20 via-gold-500/5 to-transparent',
    },
    messages: [
      {
        text: 'Digámoslo claro y sin rodeos: eres guapísima, y lo mejor es que ni siquiera tienes que esforzarte para notarte cuando llegas a un lugar.',
      },
      {
        text: 'Tu sonrisa tiene ese efecto raro de mejorar el ambiente en segundos. Si no te lo dicen lo suficiente, aquí queda por escrito.',
      },
      {
        text: 'Hay personas bonitas y hay personas con luz propia. Tú tienes las dos cosas, y además una personalidad que no pasa desapercibida.',
      },
      {
        text: 'No es exageración: tienes una forma de ser tan auténtica y una presencia tan linda que es imposible no apreciarte de verdad.',
      },
      {
        text: 'Eres el tipo de persona que uno recuerda con una sonrisa sin darse cuenta. Inteligente, linda y con un estilo muy tuyo.',
      },
      {
        text: 'Dato verificado: te ves increíble, tienes un gusto impecable y tu energía levanta cualquier conversación aburrida.',
      },
      {
        text: 'A veces ni te das cuenta de lo mucho que destacas simplemente siendo tú. No cambies esa mezcla de ternura, chispa y carácter.',
      },
      {
        text: 'Si hoy necesitabas una confirmación oficial: sí, eres espectacular por fuera, pero lo que de verdad conquista es la gran mujer que eres por dentro.',
      },
    ],
  },
];
