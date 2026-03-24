import { Router } from 'express';
import { connectWhatsapp, createConsultant, listConsultants } from '../controllers/consultantController.js';

const router = Router();

router.get('/', listConsultants);
router.post('/', createConsultant);
router.post('/:id/connect-whatsapp', connectWhatsapp);

export default router;
