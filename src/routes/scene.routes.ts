import { Router } from 'express';
import {
  getSceneController,
  listScenesController,
} from '../controllers/scene.controller.js';

export const sceneRouter = Router();

sceneRouter.get('/scenes', listScenesController);
sceneRouter.get('/scenes/:id', getSceneController);
