import { BusinessStatus, PaymentStatus } from '@prisma/client';

export type JwtUser = {
  userId: string;
  email: string;
};

export type AuthResponse = {
  accessToken: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    phone: string;
  };
};

export type SubscriptionState = {
  status: BusinessStatus;
  subscriptionEndDate: Date | null;
};

export type PaymentWebhookResult = {
  received: boolean;
  paymentStatus?: PaymentStatus;
};
