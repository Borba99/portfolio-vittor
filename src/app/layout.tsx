import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vittor Borba, desenvolvedor',
  description: 'Software que já roda em empresa de verdade, feito por Vittor Borba.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
