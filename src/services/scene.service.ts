import { pendingChapters, scenes } from '../data/scenes.js';
import { AppError } from '../errors/AppError.js';
import type { PendingChapter, Scene } from '../schemas/scene.js';

export function listScenes(): Scene[] {
  return scenes;
}

export function listPendingChapters(): PendingChapter[] {
  return pendingChapters;
}

export function getSceneById(id: string): Scene {
  const scene = scenes.find((item) => item.id === id);
  if (!scene) throw new AppError(404, `Scene "${id}" was not found`, 'SCENE_NOT_FOUND');
  return scene;
}
