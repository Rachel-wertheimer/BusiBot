import { Request, Response } from 'express';
import { CreateCheckoutDto } from '../entities/dto';
import { handleControllerError } from '../entities/errors';
import { JwtUser } from '../entities/types';
import { paymentService } from '../services/payment.service';

type AuthedRequest = Request & { user?: JwtUser; rawBody?: Buffer };

export const paymentController = {
  async checkout(req: AuthedRequest, res: Response) {
    try {
      const dto = req.body as CreateCheckoutDto;
      const user = req.user as JwtUser;
      if (!dto.businessId || !dto.amount) {
        return res.status(400).json({ message: 'businessId and amount are required' });
      }
      const result = await paymentService.createStripeCheckoutSession(user.userId, dto);
      return res.status(200).json(result);
    } catch (error: unknown) {
      return handleControllerError(res, 'payment.checkout', error, {
        statusCode: 400,
        fallbackMessage: 'Failed to create checkout',
      });
    }
  },

  async webhook(req: AuthedRequest, res: Response) {
    try {
      const signature = req.headers['stripe-signature'] as string | undefined;
      const rawBody = req.rawBody as Buffer;
      const result = await paymentService.handleWebhook(rawBody, signature);
      return res.status(200).json(result);
    } catch (error: unknown) {
      return handleControllerError(res, 'payment.webhook', error, {
        statusCode: 400,
        fallbackMessage: 'Webhook handling failed',
      });
    }
  },
};
