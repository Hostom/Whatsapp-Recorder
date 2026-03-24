import { Router } from 'express';
import { receiveWebhook } from '../controllers/whatsappController.js';

const router = Router();

router.post('/webhook', receiveWebhook);

export default router;
