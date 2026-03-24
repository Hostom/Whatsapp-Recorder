import { logger } from '../config/logger.js';

export function errorHandler (error, req, res, next) {
  logger.error({ error: error.message, stack: error.stack }, 'Unhandled API error');
  res.status(500).json({ message: error.message || 'Internal server error' });
}
