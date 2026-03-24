import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    consultantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Consultant',
      required: true,
      index: true
    },
    consultantPhone: { type: String, required: true, index: true },
    clientPhone: { type: String, required: true, index: true },
    direction: { type: String, enum: ['INBOUND', 'OUTBOUND'], required: true },
    text: { type: String, default: '' },
    messageType: {
      type: String,
      enum: ['TEXT', 'IMAGE', 'AUDIO', 'VIDEO', 'DOCUMENT', 'OTHER'],
      default: 'TEXT'
    },
    mediaUrl: { type: String, default: null },
    externalMessageId: { type: String, required: true, unique: true },
    sentAt: { type: Date, required: true, index: true },
    rawPayload: { type: mongoose.Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);

messageSchema.index({ consultantId: 1, clientPhone: 1, sentAt: 1 });

export const Message = mongoose.model('Message', messageSchema);
