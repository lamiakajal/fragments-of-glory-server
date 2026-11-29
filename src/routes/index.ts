import { Router } from 'express';
import { healthRouter } from './health.routes.js';

export const routes = Router();

routes.use(healthRouter);

// Phase 3 will add a versioned scene-data router here, for example:
// routes.use('/api/v1', sceneRouter);
