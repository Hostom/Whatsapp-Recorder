import mongoose from 'mongoose';

const consultantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String, required: true, unique: true },
    whatsappInstanceName: { type: String, required: true, unique: true },
    whatsappStatus: {
      type: String,
      enum: ['DISCONNECTED', 'QRCODE', 'CONNECTED'],
      default: 'DISCONNECTED'
    },
    qrCodeBase64: { type: String, default: null },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

consultantSchema.index({ phoneNumber: 1 });

export const Consultant = mongoose.model('Consultant', consultantSchema);
