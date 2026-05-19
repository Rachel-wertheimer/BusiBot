import { prisma } from '../config/prisma';

export const authModel = {
  findUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  createUser(data: { email: string; password: string; firstName: string; phone: string }) {
    return prisma.user.create({
      data,
      select: { id: true, email: true, firstName: true, phone: true, createdAt: true },
    });
  },
};
