import axios from 'axios';
import { env } from '../config/env.js';

const evolution = axios.create({
  baseURL: env.evolutionApiUrl,
  timeout: 10000,
  headers: {
    apikey: env.evolutionApiKey,
    'Content-Type': 'application/json'
  }
});

export async function createOrGetInstance (instanceName, webhookUrl) {
  if (!env.evolutionApiUrl) {
    return { connected: false, qrCode: 'mock-qr-base64', mock: true };
  }

  try {
    const { data } = await evolution.post('/instance/create', {
      instanceName,
      integration: 'WHATSAPP-BAILEYS',
      qrcode: true,
      webhook: {
        enabled: true,
        byEvents: false,
        base64: false,
        url: webhookUrl,
        events: ['messages.upsert', 'connection.update']
      }
    });

    return {
      connected: data?.instance?.state === 'open',
      qrCode: data?.qrcode?.base64 || null,
      raw: data
    };
  } catch (error) {
    const message = error?.response?.data || error.message;
    throw new Error(`Evolution create instance failed: ${JSON.stringify(message)}`);
  }
}
