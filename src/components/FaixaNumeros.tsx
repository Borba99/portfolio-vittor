import { PROJETOS } from '@/conteudo/projetos';
import { empresasAtendidas, totalSistemas } from '@/lib/projeto';

/**
 * A faixa preta de borda a borda, entre a capa e os projetos.
 *
 * Vem direto da referencia visual: a tira preta que corta as duas secoes
 * claras e carrega tres blocos com titulo grande e legenda minuscula. Aqui os
 * blocos sao quatro numeros, e o que faz a faixa funcionar e a mesma coisa que
 * faz a referencia funcionar, a distancia entre o numero enorme e o rotulo
 * minusculo embaixo dele.
 *
 * Os dois primeiros numeros sao CALCULADOS a partir de `projetos.ts`. Nao e
 * preciosismo: numero escrito a mao e a maneira classica de o site envelhecer
 * mentindo, porque o dia em que entrar o sexto projeto ninguem lembra de
 * trocar o 5 da faixa. Os outros dois sao literais, e cada um diz logo abaixo
 * de onde saiu.
 *
 * Uma palavra que esta faixa nao usa: "completos". O plano original dizia "5
 * sistemas completos" e o controlador derrubou, porque o quinto projeto diz de
 * si mesmo que tem cinco das dez fases prontas. Chamar o conjunto de completo
 * seria o arredondamento para cima que este site inteiro existe para evitar.
 */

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
function numeros(): Numero[] {
  return [
    {
      valor: String(empresasAtendidas(PROJETOS)),
      rotulo: 'Empresas atendidas',
      detalhe: 'Uma transportadora, uma barbearia e uma clínica de imagem.',
    },
    {
      valor: String(totalSistemas(PROJETOS)),
      rotulo: 'Sistemas construídos',
      detalhe: 'Um no ar numa empresa, dois entregues e dois sem cliente.',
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
        <div aria-hidden="true" className="fio mt-3 w-10 bg-apagado" />

        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 sm:mt-14 sm:grid-cols-4 sm:gap-x-10">
          {numeros().map(({ valor, sufixo, rotulo, detalhe }) => (
            <li key={rotulo}>
              <p className="numero">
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
