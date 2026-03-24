import { Consultant } from '../models/Consultant.js';
import { Message } from '../models/Message.js';
import { ProcessingLog } from '../models/ProcessingLog.js';
import { logger } from '../config/logger.js';
import { generateConversationSummary } from './aiSummaryService.js';
import { registerInteractionInCrm, validatePhoneInCrm } from './crmService.js';

function buildWindowForToday () {
  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

export async function processDailyConversations () {
  const executionDate = new Date();
  const { start, end } = buildWindowForToday();

  const consultants = await Consultant.find({ active: true });

  for (const consultant of consultants) {
    const grouped = await Message.aggregate([
      {
        $match: {
          consultantId: consultant._id,
          sentAt: { $gte: start, $lte: end }
        }
      },
      {
        $group: {
          _id: '$clientPhone',
          totalMessages: { $sum: 1 }
        }
      }
    ]);

    for (const group of grouped) {
      const clientPhone = group._id;
      try {
        const messages = await Message.find({
          consultantId: consultant._id,
          clientPhone,
          sentAt: { $gte: start, $lte: end }
        }).sort({ sentAt: 1 });

        const crmValidation = await validatePhoneInCrm(clientPhone);
        if (!crmValidation?.found) {
          throw new Error(`Phone not found in CRM: ${clientPhone}`);
        }

        const summary = await generateConversationSummary({
          consultant,
          clientPhone,
          messages
        });

        const crmPayload = {
          customerId: crmValidation.customerId,
          consultantExternalId: consultant._id.toString(),
          channel: 'WHATSAPP',
          interactionAt: executionDate.toISOString(),
          summary,
          metadata: {
            totalMessages: messages.length,
            clientPhone,
            consultantPhone: consultant.phoneNumber
          }
        };

        const crmResponse = await registerInteractionInCrm(crmPayload);

        await ProcessingLog.findOneAndUpdate(
          {
            executionDate: start,
            consultantId: consultant._id,
            clientPhone
          },
          {
            executionDate: start,
            consultantId: consultant._id,
            clientPhone,
            status: 'SUCCESS',
            summary,
            crmPayload: crmResponse,
            errorMessage: null
          },
          { upsert: true, new: true }
        );

        logger.info({ consultantId: consultant._id.toString(), clientPhone }, 'Conversation processed successfully');
      } catch (error) {
        await ProcessingLog.findOneAndUpdate(
          {
            executionDate: start,
            consultantId: consultant._id,
            clientPhone
          },
          {
            executionDate: start,
            consultantId: consultant._id,
            clientPhone,
            status: 'ERROR',
            errorMessage: error.message
          },
          { upsert: true, new: true }
        );

        logger.error(
          { consultantId: consultant._id.toString(), clientPhone, error: error.message },
          'Conversation processing failed'
        );
      }
    }
  }
}
