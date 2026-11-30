import { sceneListSchema, type Scene } from '../schemas/scene.js';

/**
 * Scene data kept in code for now. A database is intentionally not part of
 * this phase. All text here is original placeholder copy.
 */
const rawScenes = [
  {
    id: 'lantern-harbor',
    chapter: 'Chapter One',
    title: 'The Lantern Harbor',
    summary:
      'Placeholder scene. A busy harbor at dusk, where traders and sailors gather beneath rows of lit lanterns.',
    artwork: {
      kind: 'placeholder',
      alt: 'Placeholder artwork of a harbor at dusk with warm lantern light.',
      palette: ['#1c2a44', '#c9803a', '#f0d9a8'],
    },
    hotspots: [
      {
        id: 'lantern-row',
        label: 'The lantern row',
        description: 'Placeholder text about the lanterns that guided ships into port.',
        x: 0.3,
        y: 0.35,
        zoom: 2.4,
      },
      {
        id: 'market-steps',
        label: 'The market steps',
        description: 'Placeholder text about the traders who gathered near the water.',
        x: 0.72,
        y: 0.62,
        zoom: 2.8,
      },
    ],
  },
  {
    id: 'hall-of-columns',
    chapter: 'Chapter Two',
    title: 'The Hall of Columns',
    summary: 'Placeholder scene. A great hall of stone columns, lit from high windows.',
    artwork: {
      kind: 'placeholder',
      alt: 'Placeholder artwork of a stone hall with tall columns and pale light.',
      palette: ['#2b2f3a', '#8a9bb0', '#e8e2d0'],
    },
    hotspots: [],
  },
  {
    id: 'ember-skyline',
    chapter: 'Chapter Three',
    title: 'The Ember Skyline',
    summary: 'Placeholder scene. A city skyline glowing under a storm-colored sky.',
    artwork: {
      kind: 'placeholder',
      alt: 'Placeholder artwork of a city skyline under a red and grey sky.',
      palette: ['#2a1a1f', '#b8442e', '#f2a65a'],
    },
    hotspots: [],
  },
];

// Validating at start-up means bad data fails loudly instead of reaching the client.
export const scenes: Scene[] = sceneListSchema.parse(rawScenes);
