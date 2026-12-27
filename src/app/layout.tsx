import type { Metadata } from 'next';
import { Inter_Tight } from 'next/font/google';
import './globals.css';

/* A fonte display do titulo enorme: peso 800 de verdade, pensada para
   tracking apertado em tamanho grande. So o peso 800 entra: e o unico que
   qualquer classe do site pede (.display, .titulo-secao, .titulo-projeto e
   .numero sao todas font-weight: 800), entao o 900 seria um arquivo de fonte
   a mais baixado de graça numa pagina que o proprio spec quer leve no 4G. */
const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['800'],
  display: 'swap',
  variable: '--fonte-display',
});

/*
 * `metadataBase` existe desde 27/12/2026, quando o site foi publicado de fato.
 * Ele resolve, contra um endereco absoluto, toda URL relativa de metadado, e a
 * que importa aqui e a imagem de compartilhamento: sem ele, o cartao que o
 * WhatsApp e o LinkedIn montam a partir do link sai sem figura.
 *
 * A imagem em si nao e declarada neste objeto. Ela e o arquivo
 * `src/app/opengraph-image.png`, e o Next o descobre por convencao de nome e
 * escreve as tags sozinho. Para troca-la, troque o arquivo.
 *
 * Se um dominio proprio entrar no lugar do `vercel.app`, e esta linha que muda.
 */
export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-vittor.vercel.app'),
  title: 'Vittor Borba, desenvolvedor',
  description: 'Software que já roda em empresa de verdade, feito por Vittor Borba.',
  openGraph: {
    title: 'Vittor Borba, desenvolvedor',
    description: 'Software que já roda em empresa de verdade, feito por Vittor Borba.',
    url: 'https://portfolio-vittor.vercel.app',
    siteName: 'Vittor Borba',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={interTight.variable}>
      <body>{children}</body>
    </html>
  );
}
