import { BarraTopo } from '@/components/BarraTopo';
import { Capa } from '@/components/Capa';
import { Contato } from '@/components/Contato';
import { FaixaNumeros } from '@/components/FaixaNumeros';
import { Historia } from '@/components/Historia';
import { ListaProjetos } from '@/components/ListaProjetos';

/**
 * A pagina inteira, numa rota so.
 *
 * O `<main>` existe desde a Tarefa 5 porque e ele que da ao leitor de tela um
 * destino de "pular para o conteudo": sem o marco, a unica regiao anunciada
 * seria o `<header>` da BarraTopo. A Tarefa 8 fecha a pagina com a secao de
 * Contato, a ultima das tres ancoras que a navegacao do topo aponta desde a
 * Tarefa 5 (`#projetos`, `#historia`, `#contato`).
 *
 * As faixas pretas entram entre secoes claras porque e assim que a referencia
 * visual respira: papel, tinta de borda a borda, papel, tinta de borda a
 * borda, papel. A de numeros fica fora da secao de projetos de proposito,
 * para o `#projetos` da navegacao levar direto aos blocos; a de historia
 * carrega o proprio `#historia` que a navegacao ja aponta desde a Tarefa 5; e
 * o Contato fecha a sequencia de volta no papel.
 */
export default function Pagina() {
  return (
    <>
      <BarraTopo />
      <main id="conteudo">
        <Capa />
        <FaixaNumeros />
        <ListaProjetos />
        <Historia />
        <Contato />
      </main>
    </>
  );
}
