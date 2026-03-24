import { z } from 'zod';
import { Consultant } from '../models/Consultant.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createOrGetInstance } from '../services/evolutionService.js';
import { normalizePhone } from '../utils/phone.js';

const createConsultantSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phoneNumber: z.string().min(10),
  whatsappInstanceName: z.string().min(3)
});

export const createConsultant = asyncHandler(async (req, res) => {
  const data = createConsultantSchema.parse(req.body);

  const consultant = await Consultant.create({
    ...data,
    phoneNumber: normalizePhone(data.phoneNumber)
  });

  res.status(201).json(consultant);
});

export const listConsultants = asyncHandler(async (req, res) => {
  const consultants = await Consultant.find().sort({ createdAt: -1 });
  res.json(consultants);
});

export const connectWhatsapp = asyncHandler(async (req, res) => {
  const consultant = await Consultant.findById(req.params.id);
  if (!consultant) {
    return res.status(404).json({ message: 'Consultant not found' });
  }

  const webhookUrl = `${req.protocol}://${req.get('host')}/api/whatsapp/webhook`;
  const instance = await createOrGetInstance(consultant.whatsappInstanceName, webhookUrl);

  consultant.whatsappStatus = instance.connected ? 'CONNECTED' : 'QRCODE';
  consultant.qrCodeBase64 = instance.qrCode;
  await consultant.save();

  res.json({
    consultantId: consultant._id,
    status: consultant.whatsappStatus,
    qrCodeBase64: consultant.qrCodeBase64,
    isMock: Boolean(instance.mock)
  });
});
