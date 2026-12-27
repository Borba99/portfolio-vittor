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
 * `metadataBase` continua ausente de proposito. Ele serve para resolver, contra
 * um endereco absoluto, qualquer URL relativa de metadado (`openGraph.url`, a
 * imagem de compartilhamento quando ela existir), e esse endereco so nasce no
 * dia em que o site for publicado de verdade. A Tarefa 10 chegou, mas sem o
 * deploy: o controlador separou o preparo do conteudo da publicacao em si, que
 * depende da conta Vercel do proprio Vittor. Inventar um dominio aqui (um
 * `vercel.app` de teste, um `.com` que ninguem comprou) seria publicar um
 * `openGraph.url` ou uma imagem de compartilhamento apontando para lugar
 * nenhum, o mesmo erro que o `null` dos contatos em `vittor.ts` existe para
 * evitar.
 *
 * Quando o endereco final existir, quem publicar acrescenta uma linha aqui:
 *
 *   metadataBase: new URL('https://endereco-de-verdade.com'),
 *
 * com o dominio real (o da Vercel ou um dominio proprio). Ate la, a ausencia
 * de `metadataBase` nao produz aviso nenhum no build nem quebra nada em
 * producao, porque nenhum campo abaixo usa URL relativa hoje: nao ha
 * `openGraph.images` nem `openGraph.url` configurados.
 */
export const metadata: Metadata = {
  title: 'Vittor Borba, desenvolvedor',
  description: 'Software que já roda em empresa de verdade, feito por Vittor Borba.',
  openGraph: {
    title: 'Vittor Borba, desenvolvedor',
    description: 'Software que já roda em empresa de verdade, feito por Vittor Borba.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={interTight.variable}>
      <body>{children}</body>
    </html>
  );
}
