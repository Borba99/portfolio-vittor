import { LinhaDoTempo } from '@/components/LinhaDoTempo';
import { HISTORIA } from '@/conteudo/historia';

/**
 * A segunda faixa preta de borda a borda, entre os projetos e o contato.
 *
 * Mesmo desenho da FaixaNumeros, papel sobre tinta, mas aqui carrega prosa em
 * vez de numero: rotulo minusculo, fio, e abaixo a frase grande em serifa
 * clara que diz de cara o fato que sustenta a secao inteira, antes de qualquer
 * paragrafo.
 *
 * O titulo da secao, para o leitor de tela, e o `h2` "Historia" em caixa alta,
 * exatamente como "Ate aqui" e o h2 da FaixaNumeros: e o estilo fixado da
 * casa, titulo de secao sempre em caixa alta. `HISTORIA.frase` NAO e o h2: e
 * um paragrafo de destaque, grande e em serifa italica, igual ao trecho curto
 * que a Capa ja usa dentro do h1 dela para quebrar o bloco pesado. Fazer da
 * frase inteira o heading, minuscula e serifada, criaria um segundo idioma
 * visual de titulo so para esta secao.
 *
 * O coracao da secao e a distincao que `historia.ts` registra: a faculdade e
 * onde ele aprendeu a programar, nunca de onde saiu um projeto. Os cinco
 * sistemas ele foi buscar sozinho, fora dela. `HISTORIA.frase` diz isso antes
 * de qualquer coisa, e os tres paragrafos so desdobram o que ela ja afirmou.
 *
 * A foto do Vittor ainda nao existe, ele nao tem uma que sirva e pode mandar
 * depois. O lugar dela e decisao de grade, nao caixa desenhada: por isso nao
 * ha nenhum elemento `data-foto` aqui enquanto ela nao chega, e enquanto isso
 * a coluna de texto ocupa a largura inteira ao lado da linha do tempo. Quando
 * a foto chegar, ela entra como uma terceira coluna, entre o texto e a linha
 * do tempo, por um `lg:grid-cols-3` com `col-start` explicito, a mesma tecnica
 * que o BlocoProjeto ja usa para o print, nunca um `order` do CSS.
 */
export function Historia() {
  return (
    <section id="historia" aria-labelledby="historia-titulo" className="bg-tinta text-papel">
      <div className="limite py-16 sm:py-24">
        <h2 id="historia-titulo" className="rotulo text-apagado">
          História
        </h2>
        <div aria-hidden="true" className="fio fio-desenha mt-3 w-10 bg-apagado" />

        <div className="revela mt-10 grid gap-12 sm:mt-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="frase-historia font-serif italic">{HISTORIA.frase}</p>

            {HISTORIA.paragrafos.map((paragrafo) => (
              <p key={paragrafo} className="mt-6 max-w-[56ch] text-apagado">
                {paragrafo}
              </p>
            ))}
          </div>

          <LinhaDoTempo />
        </div>
      </div>
    </section>
  );
}
