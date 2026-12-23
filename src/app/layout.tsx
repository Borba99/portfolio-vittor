import type { Metadata } from 'next';
import { Inter_Tight } from 'next/font/google';
import './globals.css';

/* A fonte display do titulo enorme: peso 800/900 de verdade, pensada para
   tracking apertado em tamanho grande. So os pesos pesados entram, porque
   .display e o unico lugar que a usa. */
const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['800', '900'],
  display: 'swap',
  variable: '--fonte-display',
});

export const metadata: Metadata = {
  title: 'Vittor Borba, desenvolvedor',
  description: 'Software que já roda em empresa de verdade, feito por Vittor Borba.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={interTight.variable}>
      <body>{children}</body>
    </html>
  );
}
