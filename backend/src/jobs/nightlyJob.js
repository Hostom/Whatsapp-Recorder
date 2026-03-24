import cron from 'node-cron';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { processDailyConversations } from '../services/processingService.js';

export function startNightlyJob () {
  cron.schedule(
    env.jobCron,
    async () => {
      logger.info('Nightly processing job started');
      await processDailyConversations();
      logger.info('Nightly processing job finished');
    },
    {
      timezone: env.jobTimezone
    }
  );

  logger.info({ cron: env.jobCron, timezone: env.jobTimezone }, 'Nightly job scheduled');
}
