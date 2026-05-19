import { CreateBusinessDto, UpsertBusinessDataDto } from '../entities/dto';
import { businessModel } from '../models/business.model';

export const businessService = {
  create(userId: string, dto: CreateBusinessDto) {
    return businessModel.createBusiness(userId, dto.name);
  },

  async upsertData(userId: string, businessId: string, dto: UpsertBusinessDataDto) {
    const business = await businessModel.findBusinessById(businessId);
    if (!business) throw new Error('Business not found');
    if (business.userId !== userId) throw new Error('You do not own this business');
    return businessModel.upsertBusinessData(businessId, dto);
  },

  getMyBusinesses(userId: string) {
    return businessModel.listBusinessByUser(userId);
  },

  async getPublicBusinessById(id: string) {
    const business = await businessModel.findBusinessWithData(id);
    if (!business || !business.data) throw new Error('Business profile not found');
    return {
      id: business.id,
      name: business.name,
      description: business.data.description,
      tone: business.data.tone,
      faq: business.data.faq,
    };
  },
};
