import { BusinessStatus } from '@prisma/client';
import { prisma } from '../config/prisma';
import { UpsertBusinessDataDto } from '../entities/dto';

export const businessModel = {
  createBusiness(userId: string, name: string) {
    return prisma.business.create({ data: { userId, name, status: BusinessStatus.INACTIVE } });
  },

  findBusinessById(id: string) {
    return prisma.business.findUnique({ where: { id } });
  },

  upsertBusinessData(businessId: string, dto: UpsertBusinessDataDto) {
    return prisma.businessData.upsert({
      where: { businessId },
      update: {
        description: dto.description,
        tone: dto.tone,
        faq: dto.faq,
        workingHours: dto.workingHours,
      },
      create: {
        businessId,
        description: dto.description,
        tone: dto.tone,
        faq: dto.faq,
        workingHours: dto.workingHours,
      },
    });
  },

  listBusinessByUser(userId: string) {
    return prisma.business.findMany({
      where: { userId },
      include: { data: true },
      orderBy: { createdAt: 'desc' },
    });
  },

  findBusinessWithData(id: string) {
    return prisma.business.findUnique({ where: { id }, include: { data: true } });
  },
};
