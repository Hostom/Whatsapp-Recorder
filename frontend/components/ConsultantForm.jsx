'use client';

import { useState } from 'react';

const initialState = {
  name: '',
  email: '',
  phoneNumber: '',
  whatsappInstanceName: ''
};

export function ConsultantForm ({ onSubmit, loading }) {
  const [form, setForm] = useState(initialState);

  async function handleSubmit (event) {
    event.preventDefault();
    await onSubmit(form);
    setForm(initialState);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nome
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </label>
      <label>
        E-mail
        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      </label>
      <label>
        Telefone
        <input value={form.phoneNumber} onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })} required />
      </label>
      <label>
        Instance Name
        <input
          value={form.whatsappInstanceName}
          onChange={(e) => setForm({ ...form, whatsappInstanceName: e.target.value })}
          required
        />
      </label>
      <button disabled={loading} type="submit">{loading ? 'Salvando...' : 'Cadastrar consultor'}</button>
    </form>
  );
}
