import { z } from 'zod';

// This mirrors the client's schema on purpose: the two projects are separate
// repositories, so the API contract is kept in sync by hand and by tests.
const fraction = z.number().min(0).max(1);

// Only site paths or https URLs are accepted, so data can never smuggle in
// other schemes such as javascript: links.
const artworkSrc = z
  .string()
  .refine((v) => (v.startsWith('/') && !v.startsWith('//')) || v.startsWith('https://'), {
    message: 'Artwork src must be a site path or an https URL',
  });

export const hotspotSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().min(1),
  x: fraction,
  y: fraction,
  zoom: z.number().min(1).max(6),
});

export const sceneSchema = z.object({
  id: z.string().min(1),
  chapter: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  artwork: z.object({
    kind: z.enum(['placeholder', 'image']),
    src: artworkSrc.optional(),
    alt: z.string().min(1),
    palette: z.tuple([z.string(), z.string(), z.string()]),
  }),
  hotspots: z.array(hotspotSchema),
});

export const sceneListSchema = z.array(sceneSchema).min(1);

export type Scene = z.infer<typeof sceneSchema>;
