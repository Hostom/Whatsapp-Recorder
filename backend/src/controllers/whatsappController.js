import { z } from 'zod';
import { Consultant } from '../models/Consultant.js';
import { Message } from '../models/Message.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { normalizePhone } from '../utils/phone.js';

const webhookMessageSchema = z.object({
  event: z.string(),
  instance: z.string(),
  data: z.object({
    key: z.object({
      id: z.string(),
      fromMe: z.boolean(),
      remoteJid: z.string()
    }),
    messageTimestamp: z.union([z.string(), z.number()]),
    message: z.record(z.any()).optional()
  }).optional()
});

function extractTextMessage (message = {}) {
  return (
    message?.conversation ||
    message?.extendedTextMessage?.text ||
    message?.imageMessage?.caption ||
    ''
  );
}

export const receiveWebhook = asyncHandler(async (req, res) => {
  const parsed = webhookMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: 'Invalid payload', errors: parsed.error.flatten() });
  }

  const payload = parsed.data;

  if (payload.event !== 'messages.upsert' || !payload.data) {
    return res.status(200).json({ ignored: true });
  }

  const consultant = await Consultant.findOne({ whatsappInstanceName: payload.instance });
  if (!consultant) {
    return res.status(404).json({ message: 'Consultant instance not found' });
  }

  const remote = payload.data.key.remoteJid.split('@')[0];
  const clientPhone = normalizePhone(remote);
  const sentAt = new Date(Number(payload.data.messageTimestamp) * 1000);

  await Message.updateOne(
    { externalMessageId: payload.data.key.id },
    {
      consultantId: consultant._id,
      consultantPhone: consultant.phoneNumber,
      clientPhone,
      direction: payload.data.key.fromMe ? 'OUTBOUND' : 'INBOUND',
      text: extractTextMessage(payload.data.message),
      externalMessageId: payload.data.key.id,
      messageType: 'TEXT',
      sentAt,
      rawPayload: payload
    },
    { upsert: true }
  );

  return res.status(201).json({ stored: true });
});
