import { Router } from 'express';
import { paymentController } from '../controllers/payment.controller';

export const paymentRoutes = Router();
paymentRoutes.post('/payment/checkout', paymentController.checkout);
paymentRoutes.post('/payment/webhook', paymentController.webhook);
