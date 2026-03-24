import { asyncHandler } from '../utils/asyncHandler.js';
import { Message } from '../models/Message.js';
import { ProcessingLog } from '../models/ProcessingLog.js';
import { processDailyConversations } from '../services/processingService.js';

export const getConversationOverview = asyncHandler(async (req, res) => {
  const consultantId = req.query.consultantId;

  const filter = consultantId ? { consultantId } : {};

  const grouped = await Message.aggregate([
    { $match: filter },
    {
      $group: {
        _id: {
          consultantId: '$consultantId',
          clientPhone: '$clientPhone'
        },
        totalMessages: { $sum: 1 },
        lastMessageAt: { $max: '$sentAt' },
        lastMessageText: { $last: '$text' }
      }
    },
    { $sort: { lastMessageAt: -1 } },
    { $limit: 200 }
  ]);

  res.json(grouped);
});

export const getProcessingLogs = asyncHandler(async (req, res) => {
  const logs = await ProcessingLog.find()
    .populate('consultantId', 'name email phoneNumber')
    .sort({ createdAt: -1 })
    .limit(200);

  res.json(logs);
});

export const runProcessingNow = asyncHandler(async (req, res) => {
  await processDailyConversations();
  res.json({ success: true, message: 'Processamento manual concluído.' });
});
