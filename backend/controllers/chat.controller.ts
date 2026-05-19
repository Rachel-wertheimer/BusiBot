import { Request, Response } from 'express';
import { ChatDto } from '../entities/dto';
import { handleControllerError } from '../entities/errors';
import { chatService } from '../services/chat.service';

export const chatController = {
  async chat(req: Request, res: Response) {
    try {
      const dto = req.body as ChatDto;
      if (!dto.businessId || !dto.message) {
        return res.status(400).json({ message: 'businessId and message are required' });
      }
      const result = await chatService.chat(dto);
      return res.status(200).json(result);
    } catch (error: unknown) {
      return handleControllerError(res, 'chat.chat', error, {
        statusCode: 400,
        fallbackMessage: 'Chat failed',
      });
    }
  },
};
