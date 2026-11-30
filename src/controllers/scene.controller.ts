import type { Request, Response } from 'express';
import {
  getSceneById,
  listPendingChapters,
  listScenes,
} from '../services/scene.service.js';

// Scene content changes rarely, so a short cache keeps the API cheap to call.
const CACHE_CONTROL = 'public, max-age=60';

export function listScenesController(_req: Request, res: Response): void {
  res
    .set('Cache-Control', CACHE_CONTROL)
    .status(200)
    .json({ data: listScenes(), pending: listPendingChapters() });
}

export function getSceneController(req: Request, res: Response): void {
  const { id = '' } = req.params;
  res
    .set('Cache-Control', CACHE_CONTROL)
    .status(200)
    .json({ data: getSceneById(id) });
}
