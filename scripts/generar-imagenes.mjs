// Genera public/og-image.png (1200x630), public/apple-touch-icon.png (180x180)
// y public/favicon-32.png a partir de src/assets/avatar.png y public/favicon.svg.
// Uso: npm run imagenes
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { contenidoOg } from './og-texto.mjs';

const raiz = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const AVATAR = raiz('src/assets/avatar.png');
const FAVICON = raiz('public/favicon.svg');

const ANCHO = 1200;
const ALTO = 630;
const FONDO = '#070a18';

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Parte un texto en líneas de máximo `max` caracteres. */
function partir(texto, max) {
  const palabras = texto.split(' ');
  const lineas = [];
  let actual = '';
  for (const p of palabras) {
    if ((actual + ' ' + p).trim().length > max) {
      lineas.push(actual.trim());
      actual = p;
    } else actual += ' ' + p;
  }
  if (actual.trim()) lineas.push(actual.trim());
  return lineas;
}

async function og() {
  const avatarAncho = 470;
  const avatar = await sharp(AVATAR)
    .resize({ width: avatarAncho, height: ALTO, fit: 'cover', position: 'top' })
    .toBuffer();

  // Degradado para fundir el avatar con el fondo por la izquierda.
  const fundido = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${avatarAncho}" height="${ALTO}">
      <defs><linearGradient id="f" x1="0" x2="1">
        <stop offset="0" stop-color="${FONDO}" stop-opacity="1"/>
        <stop offset="0.35" stop-color="${FONDO}" stop-opacity="0"/>
      </linearGradient></defs>
      <rect width="100%" height="100%" fill="url(#f)"/>
    </svg>`);

  const { marca, gancho1, gancho2, pie } = contenidoOg;
  const lineas2 = partir(gancho2, 30);
  const fuente = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

  const texto = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${ANCHO}" height="${ALTO}">
      <defs>
        <radialGradient id="glow1" cx="0.78" cy="0.25" r="0.6">
          <stop offset="0" stop-color="#a855f7" stop-opacity="0.35"/>
          <stop offset="1" stop-color="#a855f7" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="glow2" cx="0.05" cy="1" r="0.55">
          <stop offset="0" stop-color="#22d3ee" stop-opacity="0.18"/>
          <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="deg" x1="0" x2="1">
          <stop offset="0" stop-color="#c084fc"/>
          <stop offset="1" stop-color="#67e8f9"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#glow1)"/>
      <rect width="100%" height="100%" fill="url(#glow2)"/>
      <rect x="64" y="78" width="40" height="4" rx="2" fill="url(#deg)"/>
      <text x="118" y="88" font-family="${fuente}" font-size="26" font-weight="700" fill="#e6e8f2" letter-spacing="0.5">${escapar(marca)}</text>
      <text x="64" y="200" font-family="${fuente}" font-size="46" font-weight="700" fill="#ffffff">${escapar(gancho1)}</text>
      ${lineas2
        .map(
          (l, i) =>
            `<text x="64" y="${270 + i * 58}" font-family="${fuente}" font-size="46" font-weight="700" fill="url(#deg)">${escapar(l)}</text>`,
        )
        .join('')}
      <text x="64" y="560" font-family="${fuente}" font-size="26" font-weight="600" fill="#a3a9c4">${escapar(pie)}</text>
    </svg>`);

  await sharp({ create: { width: ANCHO, height: ALTO, channels: 4, background: FONDO } })
    .composite([
      { input: avatar, left: ANCHO - avatarAncho, top: 0 },
      { input: fundido, left: ANCHO - avatarAncho, top: 0 },
      { input: texto, left: 0, top: 0 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(raiz('public/og-image.png'));
  console.log('✔ public/og-image.png');
}

async function iconos() {
  const svg = await readFile(FAVICON);
  await sharp(svg, { density: 1200 }).resize(180, 180).flatten({ background: FONDO }).png().toFile(raiz('public/apple-touch-icon.png'));
  console.log('✔ public/apple-touch-icon.png');
  await sharp(svg, { density: 300 }).resize(32, 32).png().toFile(raiz('public/favicon-32.png'));
  console.log('✔ public/favicon-32.png');
}

await og();
await iconos();
