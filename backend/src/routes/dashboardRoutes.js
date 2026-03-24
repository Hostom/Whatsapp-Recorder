import { Router } from 'express';
import { getConversationOverview, getProcessingLogs, runProcessingNow } from '../controllers/dashboardController.js';

const router = Router();

router.get('/conversations', getConversationOverview);
router.get('/processing-logs', getProcessingLogs);
router.post('/process-now', runProcessingNow);

export default router;
