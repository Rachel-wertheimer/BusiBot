import { Router } from 'express';
import { businessController } from '../controllers/business.controller';

export const businessRoutes = Router();
businessRoutes.post('/business', businessController.create);
businessRoutes.post('/business/:id/data', businessController.upsertData);
businessRoutes.get('/business', businessController.listMine);
businessRoutes.get('/public/business/:id', businessController.getPublic);
