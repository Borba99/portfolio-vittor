import { PROJETOS } from '@/conteudo/projetos';
import { empresasAtendidas, totalSistemas, type Projeto, type Situacao } from '@/lib/projeto';

/**
 * A faixa preta de borda a borda, entre a capa e os projetos.
 *
 * Vem direto da referencia visual: a tira preta que corta as duas secoes
 * claras e carrega tres blocos com titulo grande e legenda minuscula. Aqui os
 * blocos sao quatro numeros, e o que faz a faixa funcionar e a mesma coisa que
 * faz a referencia funcionar, a distancia entre o numero enorme e o rotulo
 * minusculo embaixo dele.
 *
 * Os dois primeiros numeros sao DERIVADOS da lista de projetos, e junto com
 * eles as legendas que os explicam. Nao e preciosismo: numero escrito a mao e
 * a maneira classica de o site envelhecer mentindo, porque no dia em que
 * entrar o sexto projeto ninguem lembra de trocar o 5 da faixa, e legenda
 * escrita a mao ao lado de numero derivado envelhece igual, so que mais
 * devagar e sem ninguem notar. Os outros dois numeros sao literais, e cada um
 * diz logo abaixo de onde saiu.
 *
 * Duas palavras que esta faixa nao usa: "completos" e "construidos". O plano
 * original dizia "5 sistemas completos" e o controlador derrubou, porque o
 * quinto projeto diz de si mesmo que esta "ainda em construcao e nao
 * publicado", com cinco das dez fases prontas. "Construidos" cai no mesmo
 * buraco pelo lado oposto: a faixa diria construido e o bloco, duas rolagens
 * abaixo, diria em construcao. O rotulo e "Sistemas", e o resto quem conta e
 * a legenda, que deriva.
 */

/**
 * Numero por extenso, que e como se escreve quantidade pequena em texto.
 * Acima de cinco cai no algarismo, que e feio mas nao e erro, e so acontece
 * se a lista de projetos crescer bastante.
 */
const EXTENSO = ['nenhum', 'um', 'dois', 'três', 'quatro', 'cinco'];

function extenso(n: number): string {
  return EXTENSO[n] ?? String(n);
}

/**
 * Como cada situacao aparece na legenda da faixa, no singular e no plural.
 *
 * Nao e o rotulo da situacao: aquele mora em `ROTULO`, e e o que o bloco do
 * projeto escreve por extenso ("Entregue, aguardando implantação"). Aqui cabe
 * so um pedaco de frase, e por isso existe esta forma curta. Sendo um `Record`
 * de `Situacao`, o dia em que nascer uma quarta situacao o TypeScript cobra a
 * forma curta dela aqui, em vez de deixar a legenda esquecer uma fatia.
 */
const FORMA_CURTA: Record<Situacao, [singular: string, plural: string]> = {
  rodando: ['no ar', 'no ar'],
  entregue: ['entregue', 'entregues'],
  proprio: ['sem cliente', 'sem cliente'],
};

/** "Dois no ar", "um entregue": a fatia de cada situacao, sem as vazias. */
function reparticao(projetos: readonly Projeto[]): string[] {
  return (Object.keys(FORMA_CURTA) as Situacao[]).flatMap((situacao) => {
    const quantos = projetos.filter((p) => p.situacao === situacao).length;
    if (quantos === 0) return [];
    const [singular, plural] = FORMA_CURTA[situacao];
    return [`${extenso(quantos)} ${quantos === 1 ? singular : plural}`];
  });
}

/**
 * O ramo de cada empresa atendida, sem repetir.
 *
 * Sai do `setor` do projeto, cortado na primeira virgula porque o setor traz a
 * cidade junto ("Clínica, Paulistana PI") e cidade de cliente nao entra na
 * faixa. Projeto sem empresa fica de fora: a legenda explica o numero de
 * empresas, e jogo nao e empresa.
 */
function ramos(projetos: readonly Projeto[]): string[] {
  const achados = projetos
    .filter((p) => p.empresa !== null)
    .map((p) => p.setor.split(',')[0].trim().toLowerCase());
  return Array.from(new Set(achados));
}

/** Junta pedacos numa enumeracao em portugues, com "e" antes do ultimo. */
function emLista(pedacos: string[]): string {
  const frase =
    pedacos.length < 2
      ? (pedacos[0] ?? '')
      : `${pedacos.slice(0, -1).join(', ')} e ${pedacos[pedacos.length - 1]}`;
  return frase.charAt(0).toUpperCase() + frase.slice(1);
}

type Numero = {
  /** O numero em si, grande. */
  valor: string;
  /** A palavra que acompanha o numero no corpo dele, quando existe. */
  sufixo?: string;
  rotulo: string;
  /** A legenda minuscula, que diz o que o numero quer dizer de verdade. */
  detalhe: string;
};

/**
 * Os quatro numeros da faixa, derivados da lista que a funcao RECEBE.
 *
 * Receber os projetos por parametro, em vez de ler o `PROJETOS` por import, e
 * o que torna a derivacao demonstravel: com o import fechado dentro, um valor
 * escrito a mao passaria em qualquer teste, porque o teste so poderia comparar
 * o 5 da tela com o 5 da lista de verdade. Com a lista entrando pela porta, o
 * teste passa outra lista e cobra outro numero, e ai prova o que promete.
 *
 * De onde saem os dois numeros literais.
 *
 * "+100 mil linhas": e um PISO, arredondado para baixo, e por isso leva o
 * sinal de mais. Este numero e grande e vai ser perguntado numa entrevista,
 * entao a resposta mora aqui, inteira.
 *
 * Medido em 23 de dezembro de 2026, nos cinco repositorios deste site, somando
 * as linhas dos arquivos de codigo: 104.701 linhas. Por repositorio, sgf
 * 16.999, barbearia-do-para 17.162, ultra-imagens 14.194, pedidos-compra
 * 47.802 e turno-da-madrugada 8.544.
 *
 * O que ficou DE FORA da conta, e e a parte que importa: `node_modules`,
 * `dist`, `build`, `.next`, as migracoes, os arquivos `.d.ts`, os testes e,
 * acima de tudo, o CODIGO GERADO PELO PRISMA em `apps/api/src/generated` do
 * pedidos-compra. A primeira contagem, com tudo dentro, dava 197 mil linhas, e
 * 140 mil daquilo era o cliente gerado pelo Prisma, que nenhuma pessoa
 * escreveu. Contar aquilo como linha escrita seria exatamente o tipo de numero
 * inflado que este site existe para nao ter.
 *
 * Os testes ficaram de fora por serem a escolha conservadora, e nao por
 * valerem menos: sao codigo escrito do mesmo jeito. Quem recontar incluindo
 * teste e migracao chega num numero maior que o publicado, nunca menor, que e
 * o lado seguro do erro.
 *
 * "0 projetos de curso": nenhum dos cinco e trabalho de disciplina. E a mesma
 * frase que a secao de historia carrega em `historia.ts`, e esta aqui porque
 * um zero bem colocado diz isso mais rapido que um paragrafo.
 */
export function numerosDa(projetos: readonly Projeto[]): Numero[] {
  return [
    {
      valor: String(empresasAtendidas(projetos)),
      rotulo: 'Empresas atendidas',
      detalhe: `${emLista(ramos(projetos))}.`,
    },
    {
      valor: String(totalSistemas(projetos)),
      rotulo: 'Sistemas',
      detalhe: `${emLista(reparticao(projetos))}.`,
    },
    {
      valor: '+100',
      sufixo: 'mil',
      rotulo: 'Linhas de código',
      detalhe: 'Só os cinco sistemas desta página, sem código gerado.',
    },
    {
      valor: '0',
      rotulo: 'Projetos de curso',
      detalhe: 'Nenhum deles é trabalho de disciplina da faculdade.',
    },
  ];
}

export function FaixaNumeros() {
  return (
    <section aria-labelledby="numeros-titulo" className="bg-tinta text-papel">
      <div className="limite py-14 sm:py-20">
        <h2 id="numeros-titulo" className="rotulo text-apagado">
          Até aqui
        </h2>
        {/* O fio da faixa escura usa a cor do texto apagado, e nao a cor fio:
            fio foi medido contra o papel e sobre a tinta ele quase some. */}
        <div aria-hidden="true" className="fio fio-desenha mt-3 w-10 bg-apagado" />

        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 sm:mt-14 sm:grid-cols-4 sm:gap-x-10">
          {numerosDa(PROJETOS).map(({ valor, sufixo, rotulo, detalhe }) => (
            // O min-w-0 e o mesmo remendo do BlocoProjeto.tsx, contra o mesmo
            // defeito: item de grade nasce com min-width: auto. Aqui a folga
            // medida em 360 era de so 1 pixel, e 1 pixel nao e folga de
            // verdade: na troca da fonte display pela fonte de reserva
            // durante o carregamento, a reserva e mais larga e empurra a
            // pagina para a rolagem horizontal que o largura.test.ts probe.
            <li key={rotulo} className="min-w-0">
              <p className="numero imprime">
                {valor}
                {sufixo !== undefined && <span className="numero-sufixo"> {sufixo}</span>}
              </p>
              <p className="rotulo mt-4">{rotulo}</p>
              <p className="mt-3 max-w-[24ch] text-sm leading-snug text-apagado">{detalhe}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
