'use client';

export function ConsultantsTable ({ consultants, onConnect, connectingId }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Email</th>
          <th>Telefone</th>
          <th>Status WhatsApp</th>
          <th>Ação</th>
        </tr>
      </thead>
      <tbody>
        {consultants.map((c) => (
          <tr key={c._id}>
            <td>{c.name}</td>
            <td>{c.email}</td>
            <td>{c.phoneNumber}</td>
            <td>{c.whatsappStatus}</td>
            <td>
              <button onClick={() => onConnect(c._id)} disabled={connectingId === c._id}>
                {connectingId === c._id ? 'Conectando...' : 'Conectar WhatsApp'}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
