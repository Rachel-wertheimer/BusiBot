import { Router } from 'express';
import { authRoutes } from './auth.routes';
import { businessRoutes } from './business.routes';
import { chatRoutes } from './chat.routes';
import { paymentRoutes } from './payment.routes';
import { userRoutes } from './user.routes';

export const apiRouter = Router();

apiRouter.use(authRoutes);
apiRouter.use(userRoutes);
apiRouter.use(businessRoutes);
apiRouter.use(paymentRoutes);
apiRouter.use(chatRoutes);
