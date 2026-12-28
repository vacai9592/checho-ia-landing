/**
 * CONTENIDO DE LA PÁGINA
 * ---------------------------------------------------------------
 * Todo el texto que se ve en la página está aquí. Edita con calma:
 * respeta las comillas y las comas.
 *
 * Los links (WhatsApp, correo, redes, video, Cal.com) NO van aquí:
 * están en src/config/enlaces.ts.
 */

import { teleprompter } from './enlaces';

export type Icono =
  | 'whatsapp'
  | 'rayo'
  | 'web'
  | 'engranaje'
  | 'dinero'
  | 'reloj'
  | 'correo'
  | 'instagram'
  | 'menu'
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
    'Consultorías 1:1 y workshops en vivo para emprendedores y empresas de Latinoamérica: agentes de WhatsApp, automatizaciones y auditoría de tu ERP o CRM. IA práctica, sin humo.',
  ogAlt: 'Checho | IA Sin Presupuesto — retrato 3D low-poly con luz morada',
  themeColor: '#070a18',
};

export const navegacion = {
  saltarAlContenido: 'Saltar al contenido',
  botonFlotanteWhatsapp: 'Escríbeme por WhatsApp',
  etiquetaMenu: 'Menú',
  menu: [
    { texto: 'Servicios', href: '/#servicios' },
    { texto: 'Sobre mí', href: '/#sobre-mi' },
    { texto: 'Recursos gratis', href: '/r/' },
    { texto: 'Teleprompter gratis', href: teleprompter },
    { texto: 'Contacto', href: '/#contacto' },
  ],
};

export const hero = {
  etiqueta: 'IA práctica · sin humo',
  titulo: 'La IA no te va a volver millonario.',
  tituloResaltado: 'Pero sí puede hacer el trabajo de 3 personas en tu negocio.',
  subtitulo:
    'Te enseño a usar inteligencia artificial de forma práctica y aterrizada a tu negocio: agentes de WhatsApp, automatizaciones y mejores decisiones sobre las herramientas que ya usas.',
  botonPrincipal: 'Agenda tu consultoría',
  botonSecundario: 'Ver cómo te ayudo',
  notaBajoBotones: 'Para emprendedores y empresas de Latinoamérica.',
};

export const vsl = {
  etiqueta: 'Mira esto primero',
  titulo: 'Cómo la IA puede trabajar para tu negocio',
  descripcion: 'En pocos minutos te explico qué hago y cómo podemos aplicarlo a tu caso.',
  botonPlay: 'Reproducir video',
  tituloIframe: 'Video de presentación de Checho',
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
      titulo: 'Auditoría de ERP y CRM',
      texto:
        'No los vendo ni los desarrollo. Te ayudo a entender cómo funciona el tuyo, evaluar a tu proveedor y ver qué se puede mejorar o integrar.',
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
    precio: '$25 USD',
    unidadPrecio: '/ hora',
    descripcion: 'Una sesión en vivo, solo tú y yo, enfocada en tu negocio.',
    incluye: [
      'Diagnóstico de tu negocio',
      'Ideas de IA aplicables a tu caso',
      'Herramientas según tu presupuesto',
      'Plan de próximos pasos',
    ],
    boton: 'Agenda tu consultoría',
  },
  workshop: {
    icono: 'calendario' as Icono,
    titulo: 'Workshop en vivo',
    descripcion: 'Sesiones grupales para aprender haciendo, con casos reales y preguntas en vivo.',
    aviso: 'Próximo workshop muy pronto',
    boton: 'Únete a la lista de espera',
  },
  empresas: {
    icono: 'edificio' as Icono,
    titulo: 'Para empresas',
    descripcion:
      'Agentes de WhatsApp, automatizaciones, capacitación para tu equipo y auditoría de tu ERP o CRM.',
    incluye: [
      'Levantamiento de procesos',
      'Auditoría de tu ERP o CRM y evaluación del proveedor',
      'Revisión de seguridad, trazabilidad e integraciones (API y MCP)',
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
    'Tengo 22 años. Desarrollo agentes de IA y automatizaciones, ayudo a negocios a entender y evaluar su ERP o CRM, y también soy animador.',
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
    'Desarrollo de agentes de IA y automatizaciones',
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
 * Mientras `reales` esté vacío, la sección NO se muestra.
 * Cuando tengas reseñas reales (con permiso del cliente), agrégalas así
 * y la sección aparece sola:
 *
 *   reales: [
 *     { nombre: 'Nombre Apellido', negocio: 'Nombre del negocio', texto: 'Lo que dijo tu cliente.' },
 *   ],
 */
export type Resena = { nombre: string; negocio: string; texto: string };

export const resenas: {
  etiqueta: string;
  titulo: string;
  intro: string;
  reales: Resena[];
} = {
  etiqueta: 'Reseñas',
  titulo: 'Lo que dicen quienes ya trabajaron conmigo',
  intro: 'Opiniones de clientes reales sobre su experiencia.',
  reales: [],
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
      pregunta: '¿Vendes o desarrollas ERP o CRM?',
      respuesta:
        'No. Te ayudo a entender el que ya tienes o el que estás pensando contratar. Reviso qué ofrece tu proveedor en seguridad, trazabilidad (quién hizo qué y cuándo), validaciones, automatizaciones e integraciones, incluido MCP, que es una forma de conectar el sistema con asistentes de IA. Al final te digo qué encontré y qué te sugiero mejorar.',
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
  },
};

export const footer = {
  derechos: 'Todos los derechos reservados.',
  recursos: 'Recursos gratis',
  teleprompter: 'Teleprompter gratis',
  hecho: 'IA práctica para negocios reales.',
};

export const recursos = {
  etiqueta: 'Recursos gratis',
  titulo: 'Guías gratis de IA para tu negocio',
  intro: 'Paso a paso, en lenguaje sencillo y con herramientas que puedes probar hoy.',
  seoTitulo: 'Recursos gratis: guías de IA para tu negocio | Checho',
  seoDescripcion:
    'Guías gratis de inteligencia artificial para emprendedores de Latinoamérica: paso a paso, en lenguaje sencillo y sin humo.',
  leer: 'Leer la guía',
  volver: 'Todas las guías',
  revisado: 'Revisado el',
  borrador: 'BORRADOR',
  avisoBorrador: 'Esta guía es un BORRADOR: todavía la estoy completando y revisando.',
  vacio: 'Muy pronto publico la primera guía.',
  listaTitulo: '¿Quieres más guías como esta?',
  listaBoton: 'Únete a la lista',
};
