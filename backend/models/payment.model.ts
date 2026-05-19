import { BusinessStatus, PaymentStatus } from '@prisma/client';
import { prisma } from '../config/prisma';

export const paymentModel = {
  findBusinessById(id: string) {
    return prisma.business.findUnique({ where: { id } });
  },

  createPayment(userId: string, businessId: string, amount: number) {
    return prisma.payment.create({
      data: { userId, businessId, amount, status: PaymentStatus.PENDING },
    });
  },

  updateStripeId(id: string, stripeId: string) {
    return prisma.payment.update({ where: { id }, data: { stripeId } });
  },

  findPaymentById(id: string) {
    return prisma.payment.findUnique({ where: { id } });
  },

  activateSubscription(paymentId: string, businessId: string) {
    return prisma.$transaction([
      prisma.payment.update({ where: { id: paymentId }, data: { status: PaymentStatus.SUCCESS } }),
      prisma.business.update({
        where: { id: businessId },
        data: {
          status: BusinessStatus.ACTIVE,
          subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      }),
    ]);
  },

  failPayment(paymentId: string) {
    return prisma.payment.update({
      where: { id: paymentId },
      data: { status: PaymentStatus.FAILED },
    });
  },
};
