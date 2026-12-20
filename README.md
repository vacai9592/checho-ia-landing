# Checho | IA Sin Presupuesto — Landing page

Página de una sola sección para la marca personal **Checho | IA Sin Presupuesto** ([@checho.ia](https://instagram.com/checho.ia)): consultorías 1:1 y workshops en vivo de IA práctica para emprendedores y empresas de Latinoamérica.

- **Astro** + **Tailwind CSS v4** + TypeScript, salida 100 % estática.
- Pensada para celular (la mayoría llega desde Instagram) y muy liviana: casi sin JavaScript (solo la animación al hacer scroll, el video "lite" de YouTube y el año del footer).
- Fuentes autoalojadas (Inter y Space Grotesk vía `@fontsource`), sin llamadas a Google Fonts.
- Imágenes optimizadas automáticamente (AVIF/WebP en varios tamaños).
- SEO básico, Open Graph, Twitter Card, JSON-LD, `sitemap` y `robots.txt`.

---

## Secciones (en orden)

1. Hero con el gancho y el botón **Agenda tu consultoría**
2. Video VSL
3. Problema
4. Qué hago
5. Servicios y precios (Consultoría 1:1, Workshop en vivo, Para empresas)
6. Sobre mí
7. Reseñas
8. Preguntas frecuentes
9. Contacto (WhatsApp, correo, Instagram, Facebook)
10. Footer

Además: botón flotante de WhatsApp abajo a la derecha.

---

## Cómo editar la página (sin tocar código)

Todo se cambia desde **dos archivos**:

| Archivo | Qué contiene |
|---|---|
| `src/config/enlaces.ts` | Número de WhatsApp y mensajes, correo, Instagram, Facebook, Cal.com, video y dominio del sitio |
| `src/config/contenido.ts` | Todo el texto visible: títulos, servicios, precio, workshop, sobre mí, reseñas, preguntas frecuentes, SEO |

Busca la palabra **`TODO`** en esos dos archivos: ahí está todo lo que falta llenar.

### Datos pendientes por llenar (placeholders)

| Dónde | Campo | Valor actual (placeholder) |
|---|---|---|
| `enlaces.ts` | `whatsappNumero` | `57XXXXXXXXXX` → tu número con indicativo, sin `+` ni espacios (ej. `573001234567`) |
| `enlaces.ts` | `email` | `tucorreo@gmail.com` |
| `enlaces.ts` | `facebook` | `https://facebook.com/TU_PAGINA` |
| `enlaces.ts` | `calLink` | vacío (opcional) |
| `enlaces.ts` | `video` | `tipo: 'ninguno'`, `url: ''` |
| `enlaces.ts` | `sitioUrl` | `https://tu-dominio.vercel.app` |
| `public/robots.txt` | línea `Sitemap:` | `https://tu-dominio.vercel.app/sitemap-index.xml` (debe coincidir con `sitioUrl`) |
| `contenido.ts` | `servicios.consultoria.precio` | `$XX USD` |
| `contenido.ts` | `servicios.workshop.tema` | `Por anunciar` |
| `contenido.ts` | `servicios.workshop.fecha` | `Próximamente` |
| `contenido.ts` | `servicios.workshop.precio` | `Por anunciar` |
| `contenido.ts` | `resenas.reales` | `[]` (vacío → se muestran tarjetas "Ejemplo") |

> Mientras el Facebook tenga `TU_PAGINA`, no se incluye en los datos estructurados (JSON-LD), pero el botón sí aparece: llénalo antes de publicar.

---

## Cómo poner el video

En `src/config/enlaces.ts`:

```ts
export const video = {
  tipo: 'youtube',                              // 'youtube' | 'mp4' | 'ninguno'
  url: 'https://youtube.com/shorts/XXXXXXXXXXX', // cualquier link de YouTube
  orientacion: 'vertical',                      // 'vertical' (9:16) | 'horizontal' (16:9)
};
```

- **YouTube**: sirve cualquier formato (`watch?v=`, `youtu.be/`, `shorts/`, `embed/`). Se usa `youtube-nocookie.com` y carga "lite": primero se ve la miniatura con un botón de play, y el reproductor de YouTube solo se descarga cuando la persona toca el video (la página carga rápido).
- **Archivo .mp4**: copia el video a `public/video/vsl.mp4` y pon `tipo: 'mp4'`, `url: '/video/vsl.mp4'`. Opcional: `poster: '/video/portada.jpg'` para la imagen de portada. El video no se descarga hasta que le den play (`preload="none"`). Recomendado: comprímelo (menos de ~15 MB).
- **Sin video** (`tipo: 'ninguno'` o `url` vacío): se muestra un recuadro "Aquí va tu video" con instrucciones.

---

## Cómo activar Cal.com (opcional)

1. Crea tu cuenta gratis en [cal.com](https://cal.com) y un tipo de evento (ej. "Consultoría 1:1").
2. Copia la parte final del link. Si tu link es `https://cal.com/checho-ia/consultoria`, pon:

```ts
export const calLink = 'checho-ia/consultoria';
```

Con `calLink` lleno, todos los botones **Agenda tu consultoría** abren Cal.com en una pestaña nueva. Si está vacío, abren WhatsApp con el mensaje `whatsappMensajeConsultoria`.

---

## Cómo reemplazar las reseñas

En `src/config/contenido.ts`, dentro de `resenas`, llena el arreglo `reales`:

```ts
reales: [
  { nombre: 'Nombre Apellido', negocio: 'Nombre del negocio', texto: 'Lo que dijo tu cliente.' },
  { nombre: 'Otra Persona', negocio: 'Su empresa', texto: 'Su reseña.' },
],
```

- Si `reales` está **vacío**, la página muestra 3 tarjetas de relleno con la etiqueta visible **"Ejemplo"**.
- Apenas agregues al menos una reseña real, los ejemplos desaparecen y se muestran solo las reales, sin etiqueta.
- Usa solo reseñas reales y con permiso del cliente.

---

## Cambiar el avatar y las imágenes para redes

- Avatar: reemplaza `src/assets/avatar.png` (mismo nombre). Astro lo optimiza solo.
- Imagen para compartir (`public/og-image.png`, 1200×630), `apple-touch-icon.png` y `favicon-32.png` se generan con:

```bash
npm run imagenes
```

  Los textos de la imagen OG están en `scripts/og-texto.mjs`. El favicon es `public/favicon.svg`.

---

## Correr en local

Requisitos: [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install        # instala dependencias (solo la primera vez)
npm run dev        # servidor de desarrollo en http://localhost:4321
npm run build      # revisa tipos (astro check) y genera la página en dist/
npm run preview    # sirve la versión final de dist/ para probarla
```

Para verla en tu celular en la misma red WiFi: `npm run dev -- --host` y abre la IP que aparece.

---

## Desplegar gratis en Vercel (paso a paso)

1. **Sube el proyecto a GitHub**
   - Crea un repositorio nuevo en [github.com/new](https://github.com/new) (puede ser privado).
   - En esta carpeta:
     ```bash
     git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
     git branch -M main
     git push -u origin main
     ```
2. **Importa en Vercel**
   - Entra a [vercel.com](https://vercel.com) con tu cuenta de GitHub (plan Hobby, gratis).
   - **Add New → Project** → elige el repositorio → **Import**.
   - Vercel detecta Astro solo (Build Command `npm run build`, Output `dist`). No cambies nada.
   - **Deploy**.
3. **Actualiza el dominio**
   - Copia la URL que te da Vercel (ej. `https://algo.vercel.app`) o conecta tu dominio en *Settings → Domains*.
   - Pon esa URL en `sitioUrl` (`src/config/enlaces.ts`) y en `public/robots.txt`, haz commit y push. Vercel vuelve a publicar solo con cada push a `main`.
4. **Prueba cómo se ve al compartir**: pega tu link en el [depurador de Facebook](https://developers.facebook.com/tools/debug/) y dale "Volver a extraer".

No hace falta `vercel.json`: es un sitio estático.

---

## Estructura

```
src/
  config/
    enlaces.ts       ← links, contacto, video, Cal.com, dominio
    contenido.ts     ← todo el texto
  components/        ← una sección por archivo
  layouts/Base.astro ← <head>, SEO, Open Graph, JSON-LD
  pages/index.astro  ← orden de las secciones
  styles/global.css  ← colores, fuentes, botones, animaciones
  assets/avatar.png
public/              ← favicon, og-image, robots.txt
scripts/             ← generador de imágenes (sharp)
```

Colores principales (en `src/styles/global.css`): fondo `#070a18`, morado `#a855f7`, cian `#22d3ee`.
