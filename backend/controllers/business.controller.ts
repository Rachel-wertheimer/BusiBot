import { Request, Response } from 'express';
import { CreateBusinessDto, UpsertBusinessDataDto } from '../entities/dto';
import { handleControllerError } from '../entities/errors';
import { JwtUser } from '../entities/types';
import { businessService } from '../services/business.service';

type AuthedRequest = Request & { user?: JwtUser };

export const businessController = {
  async create(req: AuthedRequest, res: Response) {
    try {
      const dto = req.body as CreateBusinessDto;
      const user = req.user as JwtUser;
      if (!dto.name) return res.status(400).json({ message: 'name is required' });
      const business = await businessService.create(user.userId, dto);
      return res.status(201).json(business);
    } catch (error: unknown) {
      return handleControllerError(res, 'business.create', error, {
        statusCode: 400,
        fallbackMessage: 'Failed to create business',
      });
    }
  },

  async upsertData(req: AuthedRequest, res: Response) {
    const businessId = String(req.params.id);
    try {
      const user = req.user as JwtUser;
      const dto = req.body as UpsertBusinessDataDto;
      const data = await businessService.upsertData(user.userId, businessId, dto);
      return res.status(200).json(data);
    } catch (error: unknown) {
      return handleControllerError(res, 'business.upsertData', error, {
        statusCode: 400,
        fallbackMessage: 'Failed to save business data',
        details: { businessId },
      });
    }
  },

  async listMine(req: AuthedRequest, res: Response) {
    try {
      const user = req.user as JwtUser;
      const businesses = await businessService.getMyBusinesses(user.userId);
      return res.status(200).json(businesses);
    } catch (error: unknown) {
      return handleControllerError(res, 'business.listMine', error, {
        statusCode: 400,
        fallbackMessage: 'Failed to fetch businesses',
      });
    }
  },

  async getPublic(req: Request, res: Response) {
    try {
      const result = await businessService.getPublicBusinessById(String(req.params.id));
      return res.status(200).json(result);
    } catch (error: unknown) {
      return handleControllerError(res, 'business.getPublic', error, {
        statusCode: 404,
        fallbackMessage: 'Business not found',
      });
    }
  },
};
