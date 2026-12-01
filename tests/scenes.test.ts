import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { pendingChapters, scenes } from '../src/data/scenes.js';
import {
  pendingChapterListSchema,
  sceneListSchema,
  sceneSchema,
} from '../src/schemas/scene.js';

const app = createApp({ CLIENT_ORIGIN: 'http://localhost:3000' });

describe('GET /api/v1/scenes', () => {
  it('returns every ready scene in a data envelope', async () => {
    const res = await request(app).get('/api/v1/scenes');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(scenes.length);
    expect(sceneListSchema.safeParse(res.body.data).success).toBe(true);
  });

  it('returns an empty pending list after Chapter Eight is added', async () => {
    const res = await request(app).get('/api/v1/scenes');
    expect(pendingChapterListSchema.safeParse(res.body.pending).success).toBe(true);
    expect(res.body.pending).toEqual([]);
    expect(pendingChapters).toEqual([]);
  });

  it('sets a short cache header', async () => {
    const res = await request(app).get('/api/v1/scenes');
    expect(res.headers['cache-control']).toBe('public, max-age=60');
  });
});

describe('scene data', () => {
  it('contains all nine scenes with final artwork, in story order', () => {
    expect(scenes.map((scene) => scene.id)).toEqual([
      'river-city',
      'hammurabi-court',
      'scribes-stars',
      'revival-city',
      'ishtar-gate',
      'royal-gardens',
      'city-walls-pressure',
      'political-transition',
      'ruins-legacy',
    ]);
  });

  it('gives every scene real artwork paths', () => {
    for (const scene of scenes) {
      expect(scene.artwork.kind).toBe('image');
      expect(scene.artwork.src).toMatch(/^\/art\//);
    }
  });
});

describe('GET /api/v1/scenes/:id', () => {
  it('returns one scene', async () => {
    const res = await request(app).get('/api/v1/scenes/ishtar-gate');
    expect(res.status).toBe(200);
    expect(sceneSchema.safeParse(res.body.data).success).toBe(true);
    expect(res.body.data.id).toBe('ishtar-gate');
  });

  it('returns a clear 404 for an unknown scene', async () => {
    const res = await request(app).get('/api/v1/scenes/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('SCENE_NOT_FOUND');
  });

  it('serves Chapter Eight as a completed scene', async () => {
    const res = await request(app).get('/api/v1/scenes/political-transition');
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe('political-transition');
  });
});

describe('scene schema', () => {
  const base = scenes[0]!;

  it('rejects unsafe artwork sources', () => {
    for (const src of [
      'javascript:alert(1)',
      '//evil.example/x.png',
      'http://insecure.example/x.png',
    ]) {
      const bad = { ...base, artwork: { ...base.artwork, kind: 'image', src } };
      expect(sceneSchema.safeParse(bad).success).toBe(false);
    }
  });

  it('accepts a site path or an https URL', () => {
    for (const src of ['/art/harbor.webp', 'https://cdn.example/harbor.webp']) {
      const good = { ...base, artwork: { ...base.artwork, kind: 'image', src } };
      expect(sceneSchema.safeParse(good).success).toBe(true);
    }
  });
});
