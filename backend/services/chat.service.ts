import { BusinessStatus } from '@prisma/client';
import OpenAI from 'openai';
import { env } from '../config/env';
import { ChatDto } from '../entities/dto';
import { logError } from '../entities/errors';
import { chatModel } from '../models/chat.model';

export const chatService = {
  async chat(dto: ChatDto) {
    const business = await chatModel.findBusinessWithDataById(dto.businessId);
    if (!business || !business.data) throw new Error('Business or business data not found');
    if (business.status !== BusinessStatus.ACTIVE) throw new Error('Business subscription is not active');
    if (business.subscriptionEndDate && business.subscriptionEndDate < new Date()) {
      throw new Error('Business subscription has expired');
    }

    const prompt = `You are a business assistant chatbot.
Business name: ${business.name}
Description: ${business.data.description}
Tone: ${business.data.tone}
FAQ JSON: ${JSON.stringify(business.data.faq)}
User question: ${dto.message}
Respond in the business tone, be helpful and concise.`;

    let botResponse =
      'Thanks for your question. We are available during stated business hours and can help with shipping details.';

    const canCallOpenAI = env.openAiApiKey.length > 20 && !env.openAiApiKey.includes('placeholder');
    if (canCallOpenAI) {
      try {
        const openai = new OpenAI({ apiKey: env.openAiApiKey });
        const completion = await openai.chat.completions.create({
          model: env.openAiModel,
          messages: [{ role: 'user', content: prompt }],
        });
        botResponse = completion.choices[0]?.message?.content?.trim() || botResponse;
      } catch (error: unknown) {
        logError('chat.openai_call_failed', error, { businessId: dto.businessId });
      }
    }

    const session = await chatModel.createSession(dto.businessId);
    await chatModel.createMessages(session.id, dto.message, botResponse);
    return { sessionId: session.id, response: botResponse };
  },
};
