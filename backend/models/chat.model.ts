import { MessageRole } from '@prisma/client';
import { prisma } from '../config/prisma';

export const chatModel = {
  findBusinessWithDataById(id: string) {
    return prisma.business.findUnique({ where: { id }, include: { data: true } });
  },

  createSession(businessId: string) {
    return prisma.chatSession.create({ data: { businessId } });
  },

  createMessages(sessionId: string, userMessage: string, botMessage: string) {
    return prisma.message.createMany({
      data: [
        { sessionId, role: MessageRole.USER, content: userMessage },
        { sessionId, role: MessageRole.BOT, content: botMessage },
      ],
    });
  },
};
