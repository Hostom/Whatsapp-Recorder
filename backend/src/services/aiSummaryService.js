import OpenAI from 'openai';
import { env } from '../config/env.js';

const openai = env.openAiApiKey ? new OpenAI({ apiKey: env.openAiApiKey }) : null;

const SYSTEM_PROMPT = `You are a sales operations analyst.
Summarize WhatsApp conversation in strict JSON.
Output schema:
{
  "customerSentiment": "positive|neutral|negative",
  "intent": "short summary of customer intent",
  "mainTopics": ["topic1", "topic2"],
  "openQuestions": ["question1"],
  "nextActions": ["action1"],
  "priority": "low|medium|high",
  "recommendedFollowUpAt": "ISO8601 datetime"
}`;

export async function generateConversationSummary ({ consultant, clientPhone, messages }) {
  if (env.useMockAi || !openai) {
    return {
      customerSentiment: 'neutral',
      intent: 'Cliente solicitou informações comerciais e aguarda retorno final.',
      mainTopics: ['Preço', 'Prazo', 'Condições comerciais'],
      openQuestions: ['Confirmar proposta final e data de fechamento'],
      nextActions: [`${consultant.name} deve enviar proposta consolidada para ${clientPhone}`],
      priority: 'medium',
      recommendedFollowUpAt: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString()
    };
  }

  const conversationText = messages
    .map((m) => `[${m.sentAt.toISOString()}] ${m.direction} ${m.text}`)
    .join('\n');

  const response = await openai.responses.create({
    model: env.openAiModel,
    input: [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: `Consultor: ${consultant.name} (${consultant.phoneNumber})\nCliente: ${clientPhone}\nConversa:\n${conversationText}`
      }
    ],
    text: {
      format: {
        type: 'json_object'
      }
    }
  });

  return JSON.parse(response.output_text);
}
