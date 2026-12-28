// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { sitioUrl } from './src/config/enlaces.ts';

// Las guías con "borrador: true" no van al sitemap.
const carpeta = new URL('./src/content/recursos/', import.meta.url);
const borradores = readdirSync(carpeta)
  .filter((f) => f.endsWith('.md'))
  .map((f) => readFileSync(new URL(f, carpeta), 'utf8').split(/^---\s*$/m)[1] ?? '')
  .filter((cabecera) => /^borrador:\s*true\b/m.test(cabecera))
  .map((cabecera) => `/r/${cabecera.match(/^slug:\s*['"]?([\w-]+)/m)?.[1]}/`);

export default defineConfig({
  site: sitioUrl,
  output: 'static',
  integrations: [sitemap({ filter: (pagina) => !borradores.includes(new URL(pagina).pathname) })],
  vite: {
    plugins: [tailwindcss()],
  },
});
