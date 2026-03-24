import mongoose from 'mongoose';

const processingLogSchema = new mongoose.Schema(
  {
    executionDate: { type: Date, required: true, index: true },
    consultantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Consultant',
      required: true,
      index: true
    },
    clientPhone: { type: String, required: true, index: true },
    status: { type: String, enum: ['SUCCESS', 'ERROR'], required: true },
    summary: { type: mongoose.Schema.Types.Mixed, default: null },
    crmPayload: { type: mongoose.Schema.Types.Mixed, default: null },
    errorMessage: { type: String, default: null }
  },
  { timestamps: true }
);

processingLogSchema.index({ consultantId: 1, clientPhone: 1, executionDate: 1 }, { unique: true });

export const ProcessingLog = mongoose.model('ProcessingLog', processingLogSchema);
