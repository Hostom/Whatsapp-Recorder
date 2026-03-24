const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function parseResponse (response) {
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `Request failed with status ${response.status}`);
  }
  return response.json();
}

export async function listConsultants () {
  const response = await fetch(`${API_URL}/api/consultants`, { cache: 'no-store' });
  return parseResponse(response);
}

export async function createConsultant (payload) {
  const response = await fetch(`${API_URL}/api/consultants`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return parseResponse(response);
}

export async function connectWhatsapp (id) {
  const response = await fetch(`${API_URL}/api/consultants/${id}/connect-whatsapp`, {
    method: 'POST'
  });
  return parseResponse(response);
}

export async function fetchConversations () {
  const response = await fetch(`${API_URL}/api/dashboard/conversations`, { cache: 'no-store' });
  return parseResponse(response);
}

export async function fetchLogs () {
  const response = await fetch(`${API_URL}/api/dashboard/processing-logs`, { cache: 'no-store' });
  return parseResponse(response);
}
