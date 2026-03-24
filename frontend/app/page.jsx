'use client';

import { useEffect, useState } from 'react';
import { ConsultantForm } from '../components/ConsultantForm';
import { ConsultantsTable } from '../components/ConsultantsTable';
import { QrCodeCard } from '../components/QrCodeCard';
import {
  connectWhatsapp,
  createConsultant,
  fetchConversations,
  fetchLogs,
  listConsultants
} from '../lib/api';

export default function Page () {
  const [consultants, setConsultants] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [connectingId, setConnectingId] = useState(null);
  const [qrPayload, setQrPayload] = useState(null);
  const [error, setError] = useState('');

  async function loadData () {
    setError('');
    try {
      const [c, conv, l] = await Promise.all([listConsultants(), fetchConversations(), fetchLogs()]);
      setConsultants(c);
      setConversations(conv);
      setLogs(l);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreateConsultant (payload) {
    setLoading(true);
    setError('');
    try {
      await createConsultant(payload);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleConnect (id) {
    setConnectingId(id);
    setError('');
    try {
      const result = await connectWhatsapp(id);
      setQrPayload(result);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setConnectingId(null);
    }
  }

  return (
    <main className="container">
      <h1>Dashboard — Monitoramento de WhatsApp</h1>
      <p>Operação comercial, agrupamento por cliente, resumo IA e envio CRM.</p>
      {error && <p style={{ color: '#b91c1c', fontWeight: 'bold' }}>{error}</p>}

      <section className="grid">
        <div className="card">
          <h2>1) Cadastro de Consultores</h2>
          <ConsultantForm onSubmit={handleCreateConsultant} loading={loading} />
        </div>

        <div className="card">
          <h2>2) Conexão WhatsApp (QR Code)</h2>
          <QrCodeCard connectionPayload={qrPayload} />
        </div>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Consultores</h2>
        <ConsultantsTable consultants={consultants} onConnect={handleConnect} connectingId={connectingId} />
      </section>

      <section className="grid" style={{ marginTop: 16 }}>
        <div className="card">
          <h2>Conversa por cliente (agrupadas)</h2>
          <pre>{JSON.stringify(conversations, null, 2)}</pre>
        </div>

        <div className="card">
          <h2>Logs do processamento 19:00</h2>
          <pre>{JSON.stringify(logs, null, 2)}</pre>
        </div>
      </section>
    </main>
  );
}
