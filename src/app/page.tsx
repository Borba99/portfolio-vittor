import { BarraTopo } from '@/components/BarraTopo';
import { Capa } from '@/components/Capa';
import { FaixaNumeros } from '@/components/FaixaNumeros';
import { Historia } from '@/components/Historia';
import { ListaProjetos } from '@/components/ListaProjetos';

/**
 * A pagina inteira, numa rota so.
 *
 * O `<main>` existe desde agora, mesmo com uma secao so dentro dele, porque e
 * ele que da ao leitor de tela um destino de "pular para o conteudo": sem o
 * marco, a unica regiao anunciada seria o `<header>` da BarraTopo. A Tarefa 8
 * ainda acrescenta uma secao de contato aqui dentro.
 *
 * As faixas pretas entram entre secoes claras porque e assim que a referencia
 * visual respira: papel, tinta de borda a borda, papel, tinta de borda a
 * borda, papel. A de numeros fica fora da secao de projetos de proposito,
 * para o `#projetos` da navegacao levar direto aos blocos; a de historia
 * carrega o proprio `#historia` que a navegacao ja aponta desde a Tarefa 5.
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
      </main>
    </>
  );
}
