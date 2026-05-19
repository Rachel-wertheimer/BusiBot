import { Request, Response } from 'express';
import { LoginDto, RegisterDto } from '../entities/dto';
import { handleControllerError } from '../entities/errors';
import { authService } from '../services/auth.service';

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const dto = req.body as RegisterDto;
      if (!dto.email || !dto.password || !dto.firstName || !dto.phone) {
        return res.status(400).json({ message: 'Missing required fields' });
      }
      const user = await authService.register(dto);
      return res.status(201).json(user);
    } catch (error: unknown) {
      return handleControllerError(res, 'auth.register', error, {
        statusCode: 400,
        fallbackMessage: 'Failed to register',
      });
    }
  },

  async login(req: Request, res: Response) {
    try {
      const dto = req.body as LoginDto;
      if (!dto.email || !dto.password) {
        return res.status(400).json({ message: 'Missing required fields' });
      }
      const result = await authService.login(dto);
      return res.status(200).json(result);
    } catch (error: unknown) {
      return handleControllerError(res, 'auth.login', error, {
        statusCode: 401,
        fallbackMessage: 'Failed to login',
      });
    }
  },
};
