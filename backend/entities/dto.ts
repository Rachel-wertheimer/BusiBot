import { InputJsonValue } from '@prisma/client/runtime/library';

export type RegisterDto = {
  email: string;
  password: string;
  firstName: string;
  phone: string;
};

export type LoginDto = {
  email: string;
  password: string;
};

export type CreateBusinessDto = {
  name: string;
};

export type UpsertBusinessDataDto = {
  description: string;
  tone: string;
  faq: InputJsonValue;
  workingHours: InputJsonValue;
};

export type ChatDto = {
  businessId: string;
  message: string;
};

export type CreateCheckoutDto = {
  businessId: string;
  amount: number;
};
