import { VITTOR, linkWhatsApp } from '@/conteudo/vittor';

/**
 * O topo do site: a faixa preta fina e a navegacao.
 *
 * Vem da referencia visual, a landing de moda: uma tira preta de borda a
 * borda com um aviso minusculo em caixa alta a esquerda e os links externos
 * a direita, e logo abaixo, sobre o papel, a navegacao com a marca no centro.
 *
 * Nenhum link de contato existe enquanto o Vittor nao entregar os dados: os
 * cinco campos de `VITTOR` nascem `null`. Quando um deles e `null`, o link
 * nao e renderizado. Nao existe botao desabilitado, nao existe "em breve",
 * nao existe `href="#"`: o elemento some. Por isso a faixa preta foi desenhada
 * para ficar inteira com so o aviso a esquerda, e a navegacao para manter a
 * marca centrada mesmo sem nada na ponta direita.
 */

/** As secoes da pagina, na ordem em que aparecem. */
const SECOES = [
  { nome: 'Projetos', ancora: '#projetos' },
  { nome: 'História', ancora: '#historia' },
  { nome: 'Contato', ancora: '#contato' },
] as const;

const CONVITE = 'Olá, Vittor. Vi seu site e queria conversar sobre um trabalho.';

/**
 * Os links externos da faixa preta, ja sem os que ainda nao existem.
 *
 * `flatMap` em vez de `filter` de proposito: `filter` nao estreita o tipo, e
 * o resto do componente ficaria com `contato` possivelmente nulo na mao.
 */
function externos(): { nome: string; href: string }[] {
  return [
    { nome: 'GitHub', contato: VITTOR.github },
    { nome: 'LinkedIn', contato: VITTOR.linkedin },
  ].flatMap(({ nome, contato }) => (contato === null ? [] : [{ nome, href: contato.valor }]));
}

export function BarraTopo() {
  const links = externos();
  const zap = linkWhatsApp(CONVITE);

  return (
    <header id="topo">
      <div className="bg-tinta text-papel">
        <div className="limite flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
          <p className="rotulo">Disponível para estágio, júnior e projetos</p>
          {links.length > 0 && (
            <nav aria-label="Perfis do Vittor" className="flex items-center gap-x-6">
              {links.map(({ nome, href }) => (
                <a
                  key={nome}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  /* Duas coisas nao obvias aqui.
                     O -my-2.5 cancela o respiro da faixa, para o alvo de toque
                     ter os 44 pixels sem engordar a tira preta.
                     O focus-visible:outline-papel troca a cor do anel de foco.
                     O :focus-visible do globals.css desenha o contorno na cor
                     tinta, que e exatamente a cor desta faixa: sem essa troca,
                     o anel seria preto sobre preto, e quem navega por teclado
                     perderia o link de vista no dia em que a Tarefa 10
                     preencher o github ou o linkedin. */
                  className="rotulo -my-2.5 inline-flex min-h-11 items-center text-apagado transition-colors hover:text-papel focus-visible:text-papel focus-visible:outline-papel"
                >
                  {nome}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>

      <div className="border-b border-fio">
        <nav
          aria-label="Seções do site"
          className="limite grid grid-cols-1 justify-items-center gap-y-1 py-2 sm:grid-cols-3 sm:items-center sm:py-4"
        >
          {/* A ordem do DOM e marca, secoes, WhatsApp, e ela nao e remendada
              por `order` em lugar nenhum: quem coloca cada peca no desktop e
              a propria grade, por `col-start` explicito. A diferenca importa.
              Com `order`, o navegador pinta numa ordem e tabula noutra, e a
              correcao some de vista. Com colocacao em grade, a unica coisa
              que muda entre as larguras e a GRADE, e a ordem do documento
              continua sendo a ordem de leitura declarada.

              No celular, uma coluna so: a marca vem primeiro, como a primeira
              coisa que se ve, e os links logo abaixo, na ordem natural do
              documento. Ali o casamento e perfeito.

              A partir do sm, tres colunas na mesma linha: secoes na primeira,
              marca na do meio, WhatsApp na terceira. Sobra um descasamento
              conhecido, o teclado chega na marca central antes dos links da
              esquerda. Esta aceito por decisao registrada do controlador: a
              marca centrada entre navegacao e contato e o padrao da propria
              referencia de design, a sequencia que o teclado percorre (nome,
              secoes, contato) faz sentido sozinha, e a maior parte das visitas
              chega por link de WhatsApp, ou seja, pelo celular, onde a ordem
              fica certa. */}
          <a
            href="#topo"
            className="inline-flex min-h-11 items-center font-display text-xl font-extrabold tracking-[-0.03em] uppercase sm:col-start-2 sm:row-start-1 sm:text-3xl"
          >
            {VITTOR.nome.split(' ')[0]}
          </a>

          <ul className="flex flex-wrap justify-center gap-x-7 sm:col-start-1 sm:row-start-1 sm:justify-self-start">
            {SECOES.map(({ nome, ancora }) => (
              <li key={ancora}>
                <a
                  href={ancora}
                  className="rotulo inline-flex min-h-11 items-center text-tinta-suave transition-colors hover:text-tinta focus-visible:text-tinta"
                >
                  {nome}
                </a>
              </li>
            ))}
          </ul>

          {zap !== null && (
            <a
              href={zap}
              target="_blank"
              rel="noreferrer noopener"
              className="rotulo inline-flex min-h-11 items-center underline sm:col-start-3 sm:row-start-1 sm:justify-self-end"
            >
              WhatsApp
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
