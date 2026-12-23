import { VITTOR, linkWhatsApp } from '@/conteudo/vittor';

/**
 * A capa: a primeira tela, e a unica que um recrutador apressado le inteira.
 *
 * O desenho vem da referencia visual. Quatro coisas, nessa ordem de peso:
 * um rotulo minusculo em caixa alta com um fio curto embaixo, a frase enorme
 * ocupando a largura toda com um trecho em serifa italica para quebrar o
 * bloco pesado, e, la embaixo, o botao de tinta solida a esquerda com a
 * credencial da faculdade em letra miuda a direita. O que faz a referencia
 * funcionar nao e a cor, e a distancia entre os dois extremos de tamanho: o
 * titulo e dez vezes o rotulo, e o ar em volta e generoso.
 *
 * A credencial fica no canto porque faculdade aqui e credencial, nunca origem
 * de projeto: os cinco sistemas o Vittor foi buscar fora dela.
 *
 * O botao do WhatsApp so existe quando o numero existe. Hoje `VITTOR.whatsapp`
 * e `null`, entao a capa sai com um botao so, e e para parecer decidido: o
 * bloco de tinta sozinho na esquerda e exatamente o que a referencia faz.
 */

const CONVITE = 'Olá, Vittor. Vi seu site e queria conversar sobre um trabalho.';

export function Capa() {
  const zap = linkWhatsApp(CONVITE);

  return (
    <section className="limite pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div>
        {/* max-w em ch para o rotulo quebrar em duas linhas curtas, do jeito
            que a referencia empilha a legenda do canto. */}
        <p className="rotulo max-w-[9ch] leading-[2.2] text-tinta-suave">{VITTOR.papel}</p>
        {/* Fio decorativo, nao divisor de secao: por isso um div escondido do
            leitor de tela, e nao um <hr>, que seria anunciado como separador. */}
        <div aria-hidden="true" className="fio mt-3 w-10" />
      </div>

      <h1 className="display mt-10 uppercase sm:mt-16">
        Software que roda{' '}
        <span className="font-serif font-normal tracking-[-0.01em] italic lowercase">
          em empresa
        </span>{' '}
        de verdade.
      </h1>

      <div className="mt-12 flex flex-col gap-10 sm:mt-20 sm:flex-row sm:items-end sm:justify-between sm:gap-12">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <a href="#projetos" className="botao rotulo">
            Ver projetos
          </a>
          {zap !== null && (
            <a
              href={zap}
              target="_blank"
              rel="noreferrer noopener"
              className="rotulo inline-flex min-h-11 items-center underline"
            >
              Chamar no WhatsApp
            </a>
          )}
        </div>

        <div className="sm:text-right">
          <p className="rotulo max-w-[20ch] leading-[2.2] text-tinta-suave sm:ml-auto">
            {VITTOR.credencial}
          </p>
          <div aria-hidden="true" className="fio mt-3 w-10 sm:ml-auto" />
        </div>
      </div>
    </section>
  );
}
