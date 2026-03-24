'use client';

export function QrCodeCard ({ connectionPayload }) {
  if (!connectionPayload) return <p>Nenhum QR Code gerado ainda.</p>;

  if (!connectionPayload.qrCodeBase64) {
    return <p>Instância conectada sem necessidade de QR Code.</p>;
  }

  return (
    <div>
      <p>Status: <strong>{connectionPayload.status}</strong></p>
      <img
        alt="QR Code WhatsApp"
        src={`data:image/png;base64,${connectionPayload.qrCodeBase64}`}
        style={{ width: 250, height: 250, borderRadius: 12, border: '1px solid #ddd' }}
      />
    </div>
  );
}
