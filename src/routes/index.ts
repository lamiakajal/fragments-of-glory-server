import { Router } from 'express';
import { healthRouter } from './health.routes.js';
import { sceneRouter } from './scene.routes.js';

export const routes = Router();

routes.use(healthRouter);
// The version prefix lets the contract change later without breaking old clients.
routes.use('/api/v1', sceneRouter);
