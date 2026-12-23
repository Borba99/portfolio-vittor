import { BarraTopo } from '@/components/BarraTopo';
import { Capa } from '@/components/Capa';

/**
 * A pagina inteira, numa rota so.
 *
 * O `<main>` existe desde agora, mesmo com uma secao so dentro dele, porque e
 * ele que da ao leitor de tela um destino de "pular para o conteudo": sem o
 * marco, a unica regiao anunciada seria o `<header>` da BarraTopo. As Tarefas
 * 6 a 8 so acrescentam secoes aqui dentro.
 */
export default function Pagina() {
  return (
    <>
      <BarraTopo />
      <main id="conteudo">
        <Capa />
      </main>
    </>
  );
}
