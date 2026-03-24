import { app } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { startNightlyJob } from './jobs/nightlyJob.js';

async function bootstrap () {
  await connectDatabase();
  startNightlyJob();

  app.listen(env.port, () => {
    logger.info(`Server running on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  logger.fatal({ error: error.message }, 'Application startup failed');
  process.exit(1);
});
