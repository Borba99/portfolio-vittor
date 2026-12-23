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
 * "+60 mil linhas": e um PISO, nao uma medida exata, e por isso leva o sinal
 * de mais. A contagem de 23 de dezembro de 2026, por `git ls-files` em cada um
 * dos cinco repositorios, somando as linhas nao vazias dos arquivos de codigo
 * (ts, tsx, js, lua, css, prisma) e tirando teste, migracao e arquivo de
 * trava, deu 100.491 linhas. O numero publicado ficou bem abaixo porque
 * contagem de linha depende do que se decide contar, e um piso que qualquer
 * recontagem confirma vale mais num site cujo assunto e nao exagerar.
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
      valor: '+60',
      sufixo: 'mil',
      rotulo: 'Linhas de código',
      detalhe: 'Contando só os cinco sistemas desta página.',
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
