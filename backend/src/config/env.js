import dotenv from 'dotenv';

dotenv.config();

const required = ['MONGO_URI'];
for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required env var: ${key}`);
  }
}

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  logLevel: process.env.LOG_LEVEL || 'info',

  evolutionApiUrl: process.env.EVOLUTION_API_URL || '',
  evolutionApiKey: process.env.EVOLUTION_API_KEY || '',
  evolutionWebhookSecret: process.env.EVOLUTION_WEBHOOK_SECRET || '',

  crmApiUrl: process.env.CRM_API_URL || '',
  crmApiKey: process.env.CRM_API_KEY || '',

  openAiApiKey: process.env.OPENAI_API_KEY || '',
  openAiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  useMockAi: String(process.env.USE_MOCK_AI || 'true') === 'true',

  jobCron: process.env.JOB_CRON || '0 19 * * *',
  jobTimezone: process.env.JOB_TIMEZONE || 'America/Sao_Paulo'
};
