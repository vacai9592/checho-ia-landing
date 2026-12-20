/**
 * CONTENIDO DE LA PÁGINA
 * ---------------------------------------------------------------
 * Todo el texto que se ve en la página está aquí. Edita con calma:
 * respeta las comillas y las comas. Lo marcado con "TODO:" es un
 * placeholder que debes reemplazar por un dato real.
 *
 * Los links (WhatsApp, correo, redes, video, Cal.com) NO van aquí:
 * están en src/config/enlaces.ts.
 */

export type Icono =
  | 'whatsapp'
  | 'rayo'
  | 'web'
  | 'engranaje'
  | 'dinero'
  | 'reloj'
  | 'correo'
  | 'instagram'
  | 'facebook'
  | 'calendario'
  | 'usuarios'
  | 'edificio'
  | 'check'
  | 'play'
  | 'flecha';

export const marca = {
  nombre: 'Checho',
  nombreCompleto: 'Checho | IA Sin Presupuesto',
  lema: 'IA Sin Presupuesto',
  instagram: '@checho.ia',
};

export const seo = {
  titulo: 'Checho | IA Sin Presupuesto — IA práctica para tu negocio',
  descripcion:
    'Consultorías 1:1 y workshops en vivo para emprendedores y empresas de Latinoamérica: agentes de WhatsApp, automatizaciones y sistemas a la medida. IA práctica, sin humo.',
  ogAlt: 'Checho | IA Sin Presupuesto — retrato 3D low-poly con luz morada',
  themeColor: '#070a18',
};

export const navegacion = {
  saltarAlContenido: 'Saltar al contenido',
  botonFlotanteWhatsapp: 'Escríbeme por WhatsApp',
};

export const hero = {
  etiqueta: 'IA práctica · sin humo',
  titulo: 'La IA no te va a volver millonario.',
  tituloResaltado: 'Pero sí puede hacer el trabajo de 3 personas en tu negocio.',
  subtitulo:
    'Te enseño a usar inteligencia artificial de forma práctica y aterrizada a tu negocio: agentes de WhatsApp, automatizaciones y sistemas que te devuelven tiempo.',
  botonPrincipal: 'Agenda tu consultoría',
  botonSecundario: 'Ver cómo te ayudo',
  avatarAlt:
    'Retrato 3D estilo low-poly de Checho: hombre con barba, gafas tipo aviador y traje oscuro, iluminado con luz morada',
  notaBajoBotones: 'Para emprendedores y empresas de Latinoamérica.',
};

export const vsl = {
  etiqueta: 'Mira esto primero',
  titulo: 'Cómo la IA puede trabajar para tu negocio',
  descripcion: 'En pocos minutos te explico qué hago y cómo podemos aplicarlo a tu caso.',
  botonPlay: 'Reproducir video',
  tituloIframe: 'Video de presentación de Checho',
  // Lo que se ve mientras no hay video configurado:
  placeholderTitulo: 'Aquí va tu video',
  placeholderTexto:
    'Abre src/config/enlaces.ts, busca "video" y pega tu link de YouTube (o la ruta de tu .mp4). Cambia "tipo" a "youtube" o "mp4" y elige la orientación.',
};

export const problema = {
  etiqueta: 'El problema',
  titulo: '¿Te suena esto?',
  intro: 'Lo que viven muchos emprendedores en el día a día:',
  puntos: [
    {
      icono: 'dinero' as Icono,
      titulo: 'No hay plata para una agencia',
      texto:
        'Las agencias cobran como si fueras una multinacional, y tú necesitas soluciones que se paguen solas.',
    },
    {
      icono: 'whatsapp' as Icono,
      titulo: 'WhatsApp te come el día',
      texto:
        'Respondes las mismas preguntas una y otra vez: precios, horarios, disponibilidad. Y mientras tanto, el negocio espera.',
    },
    {
      icono: 'reloj' as Icono,
      titulo: 'Todo se hace a mano',
      texto:
        'Cotizaciones, inventarios, seguimientos y reportes en Excel o en papel. Procesos que se repiten y te roban horas.',
    },
  ],
  cierre: 'No necesitas más horas en el día. Necesitas que algo haga ese trabajo por ti.',
};

export const queHago = {
  etiqueta: 'Qué hago',
  titulo: 'Tecnología aterrizada a tu negocio',
  intro:
    'Nada de herramientas por moda. Primero entiendo cómo funciona tu negocio y después vemos qué vale la pena automatizar.',
  servicios: [
    {
      icono: 'whatsapp' as Icono,
      titulo: 'Agentes de WhatsApp',
      texto: 'Asistentes con IA que responden, filtran y agendan por ti, con el tono de tu marca.',
    },
    {
      icono: 'rayo' as Icono,
      titulo: 'Automatizaciones',
      texto: 'Conecto tus herramientas para que las tareas repetitivas se hagan solas.',
    },
    {
      icono: 'web' as Icono,
      titulo: 'Páginas web',
      texto: 'Sitios rápidos y claros, pensados para que te contacten desde el celular.',
    },
    {
      icono: 'engranaje' as Icono,
      titulo: 'Sistemas a la medida',
      texto: 'ERP, CRM y herramientas internas hechas para cómo trabajas tú, no al revés.',
    },
  ],
};

export const servicios = {
  etiqueta: 'Servicios',
  titulo: 'Elige cómo trabajamos',
  intro: 'Sin paquetes inflados. Pagas por lo que necesitas.',
  consultoria: {
    icono: 'usuarios' as Icono,
    titulo: 'Consultoría 1:1',
    destacado: 'Empieza aquí', // puedes dejarlo vacío ('') para quitar la etiqueta
    precio: '$XX USD', // TODO: pon tu precio real por hora
    unidadPrecio: '/ hora',
    descripcion: 'Una sesión en vivo, solo tú y yo, enfocada en tu negocio.',
    incluye: [
      'Diagnóstico de tu negocio y tus procesos',
      'Ideas concretas de IA y automatización para tu caso',
      'Recomendación de herramientas según tu presupuesto',
      'Plan de siguientes pasos al terminar la sesión',
    ],
    boton: 'Agenda tu consultoría',
  },
  workshop: {
    icono: 'calendario' as Icono,
    titulo: 'Workshop en vivo',
    descripcion: 'Sesiones grupales para aprender haciendo, con casos reales y preguntas en vivo.',
    etiquetaTema: 'Próximo tema',
    tema: 'Por anunciar', // TODO: pon el tema del próximo workshop
    etiquetaFecha: 'Fecha',
    fecha: 'Próximamente', // TODO: pon la fecha del próximo workshop
    etiquetaPrecio: 'Inversión',
    precio: 'Por anunciar', // TODO: pon el precio del workshop (o "Gratis")
    boton: 'Quiero mi cupo',
  },
  empresas: {
    icono: 'edificio' as Icono,
    titulo: 'Para empresas',
    descripcion:
      'Proyectos a la medida: agentes de WhatsApp, automatizaciones, sistemas internos y capacitación para tu equipo.',
    incluye: [
      'Levantamiento de procesos',
      'Propuesta según el alcance',
      'Capacitación para tu equipo',
    ],
    boton: 'Hablemos de tu empresa',
  },
};

export const sobreMi = {
  etiqueta: 'Sobre mí',
  titulo: 'Hola, soy Checho',
  parrafos: [
    'Tengo 22 años. Desarrollo agentes de IA, automatizaciones y sistemas (ERP, CRM y agentes de WhatsApp), y también soy animador.',
    'Antes de programar estuve en ventas, marketing digital y community management. Por eso no te voy a hablar en código: te hablo de clientes, de tiempo y de plata.',
    'Hoy le enseño a emprendedores y empresas de Latinoamérica a usar la IA de forma práctica. Sin humo y sin promesas de volverte millonario.',
  ],
  avatarAlt: 'Retrato 3D low-poly de Checho con luz morada',
  tituloExperiencia: 'Experiencia',
  experiencia: [
    'Ventas',
    'Marketing digital',
    'Community manager',
    'Animación audiovisual',
    'Desarrollo de agentes y sistemas de IA',
  ],
  tituloEstudios: 'Estudios',
  estudios: [
    'Animación profesional (en curso)',
    'Formación en marketing, comunicación y psicología del comportamiento',
  ],
};

/**
 * RESEÑAS
 * ---------------------------------------------------------------
 * `reales` empieza VACÍO a propósito. Mientras esté vacío, la página
 * muestra las tarjetas de `ejemplos` con la etiqueta "Ejemplo".
 * Cuando tengas reseñas reales (con permiso del cliente), agrégalas así:
 *
 *   reales: [
 *     { nombre: 'Nombre Apellido', negocio: 'Nombre del negocio', texto: 'Lo que dijo tu cliente.' },
 *   ],
 *
 * y los ejemplos desaparecen solos.
 */
export type Resena = { nombre: string; negocio: string; texto: string };

export const resenas: {
  etiqueta: string;
  titulo: string;
  intro: string;
  introSinResenas: string;
  etiquetaEjemplo: string;
  reales: Resena[];
  ejemplos: Resena[];
} = {
  etiqueta: 'Reseñas',
  titulo: 'Lo que dicen quienes ya trabajaron conmigo',
  intro: 'Opiniones de clientes reales sobre su experiencia.',
  introSinResenas: 'Espacio reservado para reseñas reales. Las tarjetas de abajo son ejemplos.',
  etiquetaEjemplo: 'Ejemplo',
  reales: [], // TODO: agrega aquí las reseñas reales de tus clientes
  ejemplos: [
    {
      nombre: 'Nombre del cliente',
      negocio: 'Nombre del negocio',
      texto: 'Aquí va la reseña real de tu cliente. Este texto es de relleno.',
    },
    {
      nombre: 'Nombre del cliente',
      negocio: 'Nombre del negocio',
      texto: 'Aquí va la reseña real de tu cliente. Este texto es de relleno.',
    },
    {
      nombre: 'Nombre del cliente',
      negocio: 'Nombre del negocio',
      texto: 'Aquí va la reseña real de tu cliente. Este texto es de relleno.',
    },
  ],
};

export const faq = {
  etiqueta: 'Preguntas frecuentes',
  titulo: 'Lo que más me preguntan',
  preguntas: [
    {
      pregunta: '¿Necesito saber de tecnología?',
      respuesta:
        'No. Te explico todo en lenguaje sencillo y partimos de lo que ya usas en tu negocio. Si sabes usar WhatsApp, puedes empezar.',
    },
    {
      pregunta: '¿Cuánto cuesta?',
      respuesta:
        'La consultoría 1:1 se cobra por hora (el valor está en la sección de servicios). Los proyectos para empresas se cotizan según el alcance, después de entender qué necesitas.',
    },
    {
      pregunta: '¿Trabajas con negocios fuera de Colombia?',
      respuesta:
        'Sí. Las consultorías y los workshops son en línea, así que puedo trabajar con negocios de cualquier país de Latinoamérica. Solo coordinamos la zona horaria.',
    },
    {
      pregunta: '¿Qué pasa en la consultoría?',
      respuesta:
        'Me cuentas cómo funciona tu negocio y dónde se te va el tiempo. Juntos identificamos qué se puede automatizar o resolver con IA, y sales con ideas concretas y un plan de siguientes pasos.',
    },
    {
      pregunta: '¿Me garantizas resultados?',
      respuesta:
        'No te voy a prometer cifras ni que te vas a volver millonario. Lo que sí hago es darte recomendaciones honestas y aterrizadas a tu negocio. Los resultados dependen de tu caso y de que pongas en práctica lo que trabajamos.',
    },
  ],
};

export const contacto = {
  etiqueta: 'Contacto',
  titulo: '¿Hablamos?',
  intro: 'Escríbeme por donde te quede más fácil y cuéntame qué necesita tu negocio.',
  botones: {
    whatsapp: 'WhatsApp',
    email: 'Correo',
    instagram: 'Instagram',
    facebook: 'Facebook',
  },
};

export const footer = {
  derechos: 'Todos los derechos reservados.',
  hecho: 'IA práctica para negocios reales.',
};
