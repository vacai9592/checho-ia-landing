import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada guía es un archivo .md en src/content/recursos/ y se publica en /r/<slug>/
const recursos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recursos' }),
  schema: z.object({
    titulo: z.string(),
    slug: z.string().regex(/^[a-z0-9-]+$/, 'El slug solo lleva minúsculas, números y guiones'),
    /** Fecha de la última revisión, AAAA-MM-DD. */
    fecha: z.coerce.date(),
    resumen: z.string(),
    /** true = se ve con la etiqueta BORRADOR y no aparece en Google. */
    borrador: z.boolean().default(false),
  }),
});

export const collections = { recursos };
