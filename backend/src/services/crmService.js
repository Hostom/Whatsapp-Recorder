import axios from 'axios';
import { env } from '../config/env.js';

const crm = axios.create({
  baseURL: env.crmApiUrl,
  timeout: 10000,
  headers: {
    Authorization: `Bearer ${env.crmApiKey}`,
    'Content-Type': 'application/json'
  }
});

export async function validatePhoneInCrm (phone) {
  if (!env.crmApiUrl) {
    return {
      found: true,
      customerId: `mock-${phone}`,
      source: 'mock'
    };
  }

  const { data } = await crm.get('/customers/validate-phone', {
    params: { phone }
  });

  return data;
}

export async function registerInteractionInCrm (payload) {
  if (!env.crmApiUrl) {
    return {
      success: true,
      interactionId: `mock-interaction-${Date.now()}`,
      source: 'mock'
    };
  }

  const { data } = await crm.post('/interactions', payload);
  return data;
}
