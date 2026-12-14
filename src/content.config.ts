import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const recensioni = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/recensioni' }),
  schema: z.object({
    titolo: z.string(),
    tipo: z.enum(['film', 'serie']).catch('film'),
    regista: z.string(),
    anno: z.coerce.number(),
    genere: z.string(),
    voto: z.coerce.number().min(0.5).max(5).multipleOf(0.5),
    data: z.coerce.date(),
    sommario: z.string().default(''),
    quando: z.string().optional(), // riquadro "Quando guardarlo?"
    // i cinque punti della tanerata (quelli vuoti non compaiono)
    trama: z.string().optional(),
    piace: z.string().optional(),
    non_piace: z.string().optional(),
    per_chi: z.string().optional(),
    in_breve: z.string().optional(),
    locandina: z.string().optional(), // es. /locandine/titolo.jpg
  }),
});

export const collections = { recensioni };
