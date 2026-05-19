import { Request, Response } from 'express';
import { handleControllerError } from '../entities/errors';
import { JwtUser } from '../entities/types';
import { userService } from '../services/user.service';

type AuthedRequest = Request & { user?: JwtUser };

export const userController = {
  async me(req: AuthedRequest, res: Response) {
    try {
      const user = req.user as JwtUser;
      const profile = await userService.me(user.userId);
      return res.status(200).json(profile);
    } catch (error: unknown) {
      return handleControllerError(res, 'user.me', error, {
        statusCode: 400,
        fallbackMessage: 'Failed to fetch user profile',
      });
    }
  },
};
