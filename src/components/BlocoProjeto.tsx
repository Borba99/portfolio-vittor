import { ROTULO, type Projeto } from '@/lib/projeto';

/**
 * Um projeto na pagina, do rotulo ao caso completo.
 *
 * O bloco e a prova do site, e precisa funcionar sem nada clicavel: os cinco
 * repositorios sao privados e o unico sistema no ar tem login, entao um botao
 * "ver codigo" aqui seria um 404 na frente de um recrutador. O que convence e
 * a ordem em que as coisas aparecem: primeiro em que pe o sistema esta, depois
 * o que ele faz, e so entao, para quem quiser, o caso inteiro.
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
 *    cinco projetos: aberto, a pagina vira um documento e ninguem le.
 * 3. O print troca de lado conforme a `ordem`, e a troca e feita por colocacao
 *    em grade (`col-start`), nunca por `order` do CSS. Mesma regra da
 *    navegacao da BarraTopo: a ordem do documento continua sendo a ordem de
 *    leitura, e o texto vem antes da imagem em todos os cinco blocos.
 *
 * As imagens ainda nao existem (entram na Tarefa 9). No lugar de cada uma fica
 * um retangulo do tamanho certo com a descricao dentro: o layout ja e o final,
 * a troca depois e so de pixels, e enquanto isso a pagina diz o que vai estar
 * ali em vez de fingir que nao falta nada.
 */

function Print({ arquivo, alt }: { arquivo: string; alt: string }) {
  return (
    <div
      /* A proporcao e a mesma que a Tarefa 9 vai entregar, para a troca nao
         mexer na altura de nenhum bloco. `data-print` guarda o caminho do
         arquivo que entra no lugar, para quem for fazer a troca achar por
         busca em vez de adivinhar. */
      data-print={arquivo}
      className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 border border-fio bg-fio/10 p-5 text-center"
    >
      <p className="rotulo text-tinta-suave">Print</p>
      <p className="max-w-[38ch] text-sm leading-snug text-tinta-suave">{alt}</p>
    </div>
  );
}

export function BlocoProjeto({ projeto }: { projeto: Projeto }) {
  const printEsquerda = projeto.ordem % 2 === 1;
  const [principal, ...demais] = projeto.prints;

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
        <div
          className={`min-w-0 lg:row-start-1 ${printEsquerda ? 'lg:col-start-2' : 'lg:col-start-1'}`}
        >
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

            <div className="pb-4">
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

        <figure
          className={`min-w-0 lg:row-start-1 ${printEsquerda ? 'lg:col-start-1' : 'lg:col-start-2'}`}
        >
          <Print arquivo={principal.arquivo} alt={principal.alt} />
        </figure>
      </div>
    </article>
  );
}
