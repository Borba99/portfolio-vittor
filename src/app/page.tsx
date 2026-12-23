import { BarraTopo } from '@/components/BarraTopo';
import { Capa } from '@/components/Capa';
import { FaixaNumeros } from '@/components/FaixaNumeros';
import { ListaProjetos } from '@/components/ListaProjetos';

/**
 * A pagina inteira, numa rota so.
 *
 * O `<main>` existe desde agora, mesmo com uma secao so dentro dele, porque e
 * ele que da ao leitor de tela um destino de "pular para o conteudo": sem o
 * marco, a unica regiao anunciada seria o `<header>` da BarraTopo. As Tarefas
 * 7 e 8 so acrescentam secoes aqui dentro.
 *
 * A faixa preta entra entre a capa e os projetos porque e assim que a
 * referencia visual respira: papel, tinta de borda a borda, papel. Ela fica
 * fora da secao de projetos de proposito, para o `#projetos` da navegacao
 * levar direto aos blocos.
 */
export default function Pagina() {
  return (
    <>
      <BarraTopo />
      <main id="conteudo">
        <Capa />
        <FaixaNumeros />
        <ListaProjetos />
      </main>
    </>
  );
}
