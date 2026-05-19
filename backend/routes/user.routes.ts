import { Router } from 'express';
import { userController } from '../controllers/user.controller';

export const userRoutes = Router();
userRoutes.get('/user/me', userController.me);
