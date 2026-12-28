/**
 * ENLACES Y DATOS DE CONTACTO
 * ---------------------------------------------------------------
 * Todo link o dato de contacto de la página vive en este archivo.
 * Las URLs finales (WhatsApp, mailto, Tally, Cal.com, video) se arman
 * con las funciones de abajo: no tienes que tocarlas.
 */

/** Número de WhatsApp con indicativo de país, sin "+", espacios ni guiones. Ej.: 573001234567 */
export const whatsappNumero = '573002580429';

/** Mensaje que aparece escrito al abrir el chat (botones generales y "Agenda tu consultoría"). */
export const whatsappMensaje =
  'Hola Checho, vengo de tu página y quiero agendar una consultoría de IA para mi negocio.';

/** Mensaje para el botón de "Para empresas". */
export const whatsappMensajeEmpresas =
  'Hola Checho, quiero hablar de un proyecto de IA para mi empresa.';

/** Mensaje de la lista de espera del workshop (se usa mientras TALLY_URL esté vacía). */
export const whatsappMensajeWorkshop =
  'Hola Checho, quiero estar en la lista del próximo workshop.';

/** Mensaje de la lista de guías gratis (se usa mientras TALLY_URL esté vacía). */
export const whatsappMensajeGuias =
  'Hola Checho, quiero unirme a la lista para recibir más guías gratis.';

/**
 * Formulario de Tally para la lista de espera. Pega aquí el enlace completo,
 * por ejemplo 'https://tally.so/r/abc123'. Si está vacía, los botones de lista abren WhatsApp.
 */
export const TALLY_URL: string = '';

/** Correo de contacto. */
export const email = 'contactodechecho01@gmail.com';

/** Asunto que se precarga al abrir el correo. */
export const emailAsunto = 'Quiero hablar sobre IA para mi negocio';

/** Usuario de Instagram (real). */
export const instagramUsuario = 'checho.ia';
export const instagram = `https://instagram.com/${instagramUsuario}`;

/** Teleprompter gratis (app propia). */
export const teleprompter = 'https://teleprompter.aprendeconchecho.com';

/**
 * Cal.com (opcional). Pon tu usuario o evento, por ejemplo "checho-ia/consultoria".
 * Si lo dejas vacío (''), el botón "Agenda tu consultoría" abre WhatsApp.
 */
export const calLink = '';

/**
 * Video VSL. Mientras "url" esté vacía, la sección NO se muestra.
 *  - url:  link de YouTube (watch?v=, youtu.be/, shorts/, embed/) o ruta de un .mp4
 *          (si el archivo está en /public/video/vsl.mp4, pon '/video/vsl.mp4')
 *  - orientacion: 'vertical' (9:16, tipo Reel) | 'horizontal' (16:9)
 *  - poster (opcional, solo mp4): imagen que se ve antes de darle play, ej. '/video/portada.jpg'
 */
export const video: {
  url: string;
  orientacion: 'vertical' | 'horizontal';
  poster?: string;
} = {
  url: '',
  orientacion: 'vertical',
};

/** Dominio donde quedará publicada la página (sin "/" al final). Se usa para SEO y Open Graph. */
export const sitioUrl = 'https://aprendeconchecho.com';

/* ------------------------------------------------------------------
 * Funciones que arman las URLs finales. No necesitas editarlas.
 * ------------------------------------------------------------------ */

export function urlWhatsapp(mensaje: string = whatsappMensaje): string {
  return `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
}

export function urlEmail(asunto: string = emailAsunto): string {
  return `mailto:${email}?subject=${encodeURIComponent(asunto)}`;
}

export function urlCal(): string | null {
  const limpio = calLink.trim().replace(/^https?:\/\/(www\.)?cal\.com\//, '').replace(/^\/+/, '');
  return limpio ? `https://cal.com/${limpio}` : null;
}

/** Destino del botón "Agenda tu consultoría": Cal.com si existe, si no WhatsApp. */
export function urlAgendar(): { href: string; externo: true } {
  return { href: urlCal() ?? urlWhatsapp(), externo: true };
}

/** Destino de los botones de lista de espera: Tally si hay enlace, si no WhatsApp con el mensaje dado. */
export function urlLista(mensajeWhatsapp: string): { href: string; esWhatsapp: boolean } {
  const tally = TALLY_URL.trim();
  return tally ? { href: tally, esWhatsapp: false } : { href: urlWhatsapp(mensajeWhatsapp), esWhatsapp: true };
}

/** Extrae el ID de un video de YouTube desde casi cualquier formato de URL. */
export function youtubeId(url: string): string | null {
  const limpio = url.trim();
  if (!limpio) return null;
  if (/^[\w-]{11}$/.test(limpio)) return limpio;
  try {
    const u = new URL(limpio);
    const host = u.hostname.replace(/^www\.|^m\./, '');
    if (host === 'youtu.be') return u.pathname.slice(1, 12) || null;
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const v = u.searchParams.get('v');
      if (v) return v.slice(0, 11);
      const m = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([\w-]{11})/);
      if (m) return m[1];
    }
  } catch {
    return null;
  }
  return null;
}

export function urlYoutubeEmbed(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}

export function urlYoutubeMiniatura(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** Qué video mostrar. null = no hay video y la sección se oculta. */
export function videoActivo(): { tipo: 'youtube'; id: string } | { tipo: 'mp4'; src: string } | null {
  const url = video.url.trim();
  if (!url) return null;
  const id = youtubeId(url);
  if (id) return { tipo: 'youtube', id };
  if (/\.(mp4|webm)(\?.*)?$/i.test(url)) return { tipo: 'mp4', src: url };
  console.warn(`[video] No reconozco el enlace "${url}": usa un link de YouTube o un archivo .mp4.`);
  return null;
}
