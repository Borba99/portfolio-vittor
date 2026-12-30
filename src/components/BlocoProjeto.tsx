import { ROTULO, type Projeto } from '@/lib/projeto';

/**
 * Um projeto na pagina, do rotulo ao caso completo.
 *
 * O bloco e a prova do site, e precisa funcionar sem nenhum link para fora:
 * os cinco repositorios sao privados e o unico sistema no ar tem login, entao
 * um botao "ver codigo" aqui seria um 404 na frente de um recrutador. O que
 * convence e a ordem em que as coisas aparecem: primeiro em que pe o sistema
 * esta, depois o que ele faz, e so entao, para quem quiser, o caso inteiro.
 * O unico link do bloco e o print abrindo em tamanho real, e ele nao cai
 * nessa regra: aponta para um arquivo deste mesmo site, servido por ele, e
 * nao para codigo, repositorio ou sistema externo.
 *
 * Tres decisoes que nao sao de gosto:
 *
 * 1. A etiqueta de situacao vem de `ROTULO`, nunca escrita aqui. So o SGF pode
 *    aparecer como rodando, e quem garante isso e o dado, com o teste de
 *    honestidade em cima dele. O bloco de tinta solida em volta da etiqueta so
 *    existe para o `rodando`, porque peso visual tambem e afirmacao: dar o
 *    mesmo bloco preto a um sistema entregue e nao implantado seria mentir com
 *    o desenho em vez de mentir com a palavra.
 * 2. O caso completo e um `<details>`, que abre sem JavaScript e ja chega
 *    acessivel. Fechado por padrao porque sao quatro paragrafos densos vezes
 *    cinco projetos: aberto, a pagina vira um documento e ninguem le. O
 *    `corpo-caso` existe so para o CSS: a altura ja abria animada, mas o texto
 *    chegava inteiro de uma vez dentro dela, e e por essa classe que cada
 *    paragrafo assenta em cascata ao abrir, o mesmo gesto do resto da pagina.
 * 3. O print troca de lado conforme a `ordem`, e a troca e feita por colocacao
 *    em grade (`col-start`), nunca por `order` do CSS. Mesma regra da
 *    navegacao da BarraTopo: a ordem do documento continua sendo a ordem de
 *    leitura, e o texto vem antes da imagem em todo bloco que tem imagem.
 *
 * As imagens sao capturas dos sistemas rodando de verdade, todas em 1600 por
 * 1000 e em preto e branco. Projeto sem imagem nenhuma e caso previsto, nao
 * defeito: o Turno da Madrugada nao tem tela de navegador para fotografar, e o
 * motivo esta escrito no `prints` dele em `projetos.ts`. Quando a lista vem
 * vazia, o texto ocupa a largura inteira em vez de deixar meia grade em branco,
 * e nenhum retangulo de "falta a imagem" aparece: bloco sem foto continua sendo
 * um bloco inteiro.
 */

/**
 * Um print, no tamanho exato em que foi gravado.
 *
 * `width` e `height` sao os do arquivo, e nao enfeite: sem eles o navegador nao
 * reserva a altura antes de a imagem chegar e a pagina pula quando ela carrega.
 * A proporcao fica presa em 16 por 10, a mesma de todo arquivo entregue, entao
 * o `object-cover` nao tem o que cortar e o bloco tem a mesma altura com ou sem
 * a imagem carregada. `data-print` fica para quem for conferir ou trocar uma
 * imagem achar o caminho por busca em vez de adivinhar.
 *
 * A imagem fica dentro de um link para o proprio arquivo, com `target="_blank"`.
 * A captura e de tela de desktop, numa coluna de uns 320 pixels no celular, que
 * e de onde vem a maior parte da visita porque o link se espalha por WhatsApp:
 * sem isso o texto do print fica ilegivel justamente para quem mais visita. O
 * arquivo e servido por este mesmo site, entao abrir ele numa aba nova nao e
 * link quebrado nem login, e o `aria-label` diz o que o link faz, em vez de
 * herdar so o `alt` da imagem, que descreve a cena e nao a acao.
 */
function Print({ arquivo, alt }: { arquivo: string; alt: string }) {
  return (
    <a
      href={arquivo}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Abrir esta imagem em tamanho real"
      className="cartao-print"
    >
      <img
        data-print={arquivo}
        src={arquivo}
        alt={alt}
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full bg-fio/10 object-cover"
      />
    </a>
  );
}

export function BlocoProjeto({ projeto }: { projeto: Projeto }) {
  const printEsquerda = projeto.ordem % 2 === 1;
  const [principal, ...demais] = projeto.prints;

  /**
   * Sem imagem nenhuma, a coluna do texto toma as duas colunas da grade. A
   * alternativa seria deixar metade da linha vazia, e meia grade em branco ao
   * lado de um bloco lido como "nao tem o que mostrar" diz o contrario do que o
   * texto diz.
   */
  const colunaDoTexto = principal
    ? printEsquerda
      ? 'lg:col-start-2'
      : 'lg:col-start-1'
    : 'lg:col-span-2 lg:col-start-1';

  /** O que fica no canto do rotulo: 01, 02, 03. */
  const numero = String(projeto.ordem).padStart(2, '0');

  /** Empresa, setor e inicio, sem a entrada vazia de quem nao tem cliente. */
  const ficha = [projeto.empresa, projeto.setor, `Desde ${projeto.desde}`].filter(
    (x): x is string => x !== null,
  );

  return (
    <article className="border-t border-fio pt-8 sm:pt-12">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-14">
        {/* O `min-w-0` nao e enfeite, e o que impede rolagem horizontal no
            celular. Item de grade nasce com `min-width: auto`, ou seja, nao
            encolhe abaixo do min-content do que tem dentro, e o caixote do
            print, que tem proporcao fixa, pede uma largura grande quando o
            texto dele e espremido. Medido com o caso completo aberto em 360:
            sem o `min-w-0` a coluna virava 442 pixels e a pagina ganhava 123
            de rolagem lateral. Vale para os dois itens da grade. */}
        <div className={`revela min-w-0 lg:row-start-1 ${colunaDoTexto}`}>
          <p className="rotulo text-tinta-suave">{numero}</p>

          <h3 className="titulo-projeto mt-5 uppercase">{projeto.titulo}</h3>

          <p className="mt-6">
            <span
              className={
                projeto.situacao === 'rodando'
                  ? 'rotulo inline-block bg-tinta px-3 py-2 text-papel'
                  : 'rotulo inline-block text-tinta-suave'
              }
            >
              {ROTULO[projeto.situacao]}
            </span>
          </p>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {ficha.map((item) => (
              <li key={item} className="rotulo text-tinta-suave">
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[56ch] text-tinta-suave">{projeto.resumo}</p>

          <p className="rotulo mt-8 text-tinta-suave">Feito com</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-tinta-suave">
            {projeto.tecnologias.map((tecnologia) => (
              <li key={tecnologia}>{tecnologia}</li>
            ))}
          </ul>

          <details className="mt-8 border-t border-fio">
            <summary className="resumo-caso rotulo flex min-h-11 items-center justify-between gap-4">
              Caso completo
              <span aria-hidden="true" className="marca-mais text-base leading-none">
                +
              </span>
            </summary>

            <div className="corpo-caso pb-4">
              {projeto.caso.map((paragrafo) => (
                <p key={paragrafo} className="mt-5 max-w-[68ch] text-tinta-suave">
                  {paragrafo}
                </p>
              ))}

              {demais.length > 0 && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {demais.map((print) => (
                    <Print key={print.arquivo} arquivo={print.arquivo} alt={print.alt} />
                  ))}
                </div>
              )}
            </div>
          </details>
        </div>

        {principal && (
          <figure
            className={`revela-foto min-w-0 lg:row-start-1 ${printEsquerda ? 'lg:col-start-1' : 'lg:col-start-2'}`}
          >
            <Print arquivo={principal.arquivo} alt={principal.alt} />
          </figure>
        )}
      </div>
    </article>
  );
}
