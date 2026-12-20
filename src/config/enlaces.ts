/**
 * ENLACES Y DATOS DE CONTACTO
 * ---------------------------------------------------------------
 * Todo link o dato de contacto de la página vive en este archivo.
 * Cambia los valores marcados con "TODO:" por tus datos reales.
 * Las URLs finales (WhatsApp, mailto, Cal.com, video) se arman
 * con las funciones de abajo: no tienes que tocarlas.
 */

/** Número de WhatsApp con indicativo de país, sin "+", espacios ni guiones. Ej.: 573001234567 */
export const whatsappNumero = '57XXXXXXXXXX'; // TODO: pon tu número real de WhatsApp

/** Mensaje que aparece escrito al abrir el chat de WhatsApp. */
export const whatsappMensaje =
  'Hola Checho, vengo de tu página y quiero saber cómo la IA puede ayudarle a mi negocio.';

/** Mensaje que se usa cuando alguien toca "Agenda tu consultoría" y no hay Cal.com configurado. */
export const whatsappMensajeConsultoria =
  'Hola Checho, quiero agendar una consultoría 1:1. ¿Qué horarios tienes disponibles?';

/** Mensaje para el botón de "Para empresas". */
export const whatsappMensajeEmpresas =
  'Hola Checho, te escribo de parte de una empresa. Queremos hablar sobre un proyecto con IA.';

/** Mensaje para el botón del workshop. */
export const whatsappMensajeWorkshop =
  'Hola Checho, quiero apartar mi cupo para el próximo workshop en vivo.';

/** Correo de contacto. */
export const email = 'tucorreo@gmail.com'; // TODO: pon tu correo real

/** Asunto que se precarga al abrir el correo. */
export const emailAsunto = 'Quiero hablar sobre IA para mi negocio';

/** Usuario de Instagram (real). */
export const instagramUsuario = 'checho.ia';
export const instagram = `https://instagram.com/${instagramUsuario}`;

/** URL completa de tu página o perfil de Facebook. */
export const facebook = 'https://facebook.com/TU_PAGINA'; // TODO: pon la URL real de tu Facebook

/**
 * Cal.com (opcional). Pon tu usuario o evento, por ejemplo "checho-ia/consultoria".
 * Si lo dejas vacío (''), el botón "Agenda tu consultoría" abre WhatsApp.
 */
export const calLink = ''; // TODO (opcional): tu link de Cal.com, sin "https://cal.com/"

/**
 * Video VSL.
 *  - tipo: 'youtube' | 'mp4' | 'ninguno'
 *  - url:  link de YouTube (watch?v=, youtu.be/, shorts/, embed/) o ruta del .mp4
 *          (si el .mp4 está en /public/video/vsl.mp4, pon '/video/vsl.mp4')
 *  - orientacion: 'vertical' (9:16, tipo Reel) | 'horizontal' (16:9)
 *  - poster (opcional, solo mp4): imagen que se ve antes de darle play, ej. '/video/portada.jpg'
 */
export const video: {
  tipo: 'youtube' | 'mp4' | 'ninguno';
  url: string;
  orientacion: 'vertical' | 'horizontal';
  poster?: string;
} = {
  tipo: 'ninguno', // TODO: cambia a 'youtube' o 'mp4' cuando tengas el video
  url: '', // TODO: pega aquí el link del video
  orientacion: 'vertical',
};

/** Dominio donde quedará publicada la página (sin "/" al final). Se usa para SEO y Open Graph. */
export const sitioUrl = 'https://tu-dominio.vercel.app'; // TODO: cambia por tu dominio real (el que te dé Vercel o el tuyo propio)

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
  return { href: urlCal() ?? urlWhatsapp(whatsappMensajeConsultoria), externo: true };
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
