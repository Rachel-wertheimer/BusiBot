import { prisma } from '../config/prisma';

export const userModel = {
  findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        firstName: true,
        phone: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  },
};
