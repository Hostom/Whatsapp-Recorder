import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import consultantRoutes from './routes/consultantRoutes.js';
import whatsappRoutes from './routes/whatsappRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { env } from './config/env.js';

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.frontendUrl
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));
app.use('/api/consultants', consultantRoutes);
app.use('/api/whatsapp', whatsappRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(errorHandler);
