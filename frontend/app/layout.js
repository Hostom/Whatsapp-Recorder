import './globals.css';

export const metadata = {
  title: 'WhatsApp Monitor Dashboard',
  description: 'Monitoramento de conversas comerciais'
};

export default function RootLayout ({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
