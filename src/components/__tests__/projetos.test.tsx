import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BlocoProjeto } from '@/components/BlocoProjeto';
import { FaixaNumeros, numerosDa } from '@/components/FaixaNumeros';
import { ListaProjetos } from '@/components/ListaProjetos';
import { PROJETOS } from '@/conteudo/projetos';
import { ROTULO, type Projeto, type Situacao } from '@/lib/projeto';

/**
 * A faixa de numeros e os cinco blocos de projeto, que sao a prova do site.
 *
 * Nada aqui e clicavel: os repositorios sao privados e o unico sistema no ar
 * tem login. Entao o que convence um recrutador e o texto, a situacao de cada
 * sistema dita sem maquiagem, e os numeros batendo com o dado. Estes testes
 * guardam exatamente isso.
 */

/** Quantos projetos estao em cada situacao, segundo o dado e nao segundo a tela. */
function quantosEm(situacao: Situacao): number {
  return PROJETOS.filter((p) => p.situacao === situacao).length;
}

/** Um projeto de mentira, com o minimo que o tipo exige, para testar a conta. */
function projetoFalso(n: number, situacao: Situacao, empresa: string | null, setor: string): Projeto {
  return {
    slug: `falso-${n}`,
    ordem: n,
    titulo: `Projeto falso ${n}`,
    empresa,
    setor,
    situacao,
    desde: 'janeiro de 2026',
    resumo: 'Resumo de mentira, que nenhum teste deste arquivo le.',
    caso: ['Parágrafo de mentira.'],
    tecnologias: ['TypeScript'],
    prints: [{ arquivo: `/projetos/falso-${n}/01.webp`, alt: 'Print de mentira.' }],
  };
}

/** O valor que a faixa mostraria para um rotulo, a partir de uma lista qualquer. */
function valorDe(projetos: readonly Projeto[], rotulo: string): string | undefined {
  return numerosDa(projetos).find((n) => n.rotulo === rotulo)?.valor;
}

/** A legenda minuscula embaixo do numero, idem. */
function detalheDe(projetos: readonly Projeto[], rotulo: string): string | undefined {
  return numerosDa(projetos).find((n) => n.rotulo === rotulo)?.detalhe;
}

describe('a faixa de números', () => {
  /**
   * A prova de que os numeros DERIVAM.
   *
   * O teste anterior nao provava nada disso: ele comparava o 3 e o 5 da tela
   * com o 3 e o 5 que as funcoes devolvem para a lista de verdade, e um
   * componente com '3' escrito a mao passaria nos dois. Enquanto a faixa
   * fechasse o `PROJETOS` por import, nao havia como distinguir os dois casos.
   * Por isso a conta virou uma funcao que RECEBE a lista: aqui entra uma lista
   * diferente, de quatro projetos, e o teste cobra os numeros dessa lista. Um
   * literal escrito a mao morre neste teste, que e o unico jeito de o nome
   * dele ser verdade.
   */
  it('deriva os números da lista que recebe, em vez de escrevê-los à mão', () => {
    const quatro = [
      projetoFalso(1, 'rodando', 'Empresa A', 'Padaria, Brasília DF'),
      projetoFalso(2, 'entregue', 'Empresa B', 'Gráfica'),
      projetoFalso(3, 'proprio', null, 'Jogo, Roblox'),
      projetoFalso(4, 'proprio', null, 'Jogo, Roblox'),
    ];

    expect(valorDe(quatro, 'Sistemas')).toBe('4');
    expect(valorDe(quatro, 'Empresas atendidas')).toBe('2');
    expect(detalheDe(quatro, 'Sistemas')).toBe('Um no ar, um entregue e dois sem cliente.');
    expect(detalheDe(quatro, 'Empresas atendidas')).toBe('Padaria e gráfica.');
  });

  it('mostra na tela os números da lista de verdade', () => {
    render(<FaixaNumeros />);
    expect(screen.getByText(valorDe(PROJETOS, 'Empresas atendidas')!)).toBeInTheDocument();
    expect(screen.getByText(valorDe(PROJETOS, 'Sistemas')!)).toBeInTheDocument();
  });

  /**
   * "Construido" entrou na lista de palavras proibidas junto com "completo", e
   * pelo mesmo motivo, so que pelo lado oposto: o quinto projeto diz de si
   * mesmo que esta "ainda em construção e não publicado". A faixa dizendo
   * construido e o bloco dizendo em construcao, a duas rolagens de distancia,
   * e a pagina se contradizendo em voz alta.
   */
  it('não chama os sistemas de construídos', () => {
    const { container } = render(<FaixaNumeros />);
    expect(container.textContent).not.toMatch(/constru[ií]d/i);
  });

  /**
   * O plano dizia "5 sistemas completos" e o controlador derrubou a palavra: o
   * quinto projeto diz de si mesmo que tem cinco das dez fases prontas, entao
   * "completos" seria o arredondamento para cima que este site inteiro existe
   * para evitar. Vale para qualquer rotulo da faixa.
   */
  it('não chama o conjunto de completo, pronto ou entregue', () => {
    const { container } = render(<FaixaNumeros />);
    expect(container.textContent).not.toMatch(/complet|finaliza|conclu[ií]d/i);
  });

  /**
   * O numero de linhas e o unico da faixa que ninguem confere olhando a
   * pagina, e e o que mais vai ser perguntado numa entrevista. Por isso ele
   * sai como PISO, com o sinal de mais na frente, e nunca como medida exata:
   * a contagem de 104.701 linhas que esta no comentario do componente depende
   * do que se decide contar, e quem recontar incluindo teste e migracao chega
   * num numero maior, nunca menor. Este teste trava o sinal.
   */
  it('publica as linhas de código como piso, com o sinal de mais', () => {
    const { container } = render(<FaixaNumeros />);
    const linhas = Array.from(container.querySelectorAll('li')).find((li) =>
      /linhas de código/i.test(li.textContent ?? ''),
    );
    expect(linhas?.querySelector('.numero')?.textContent?.trim()).toMatch(/^\+\d+ mil$/);
  });

  it('não escreve travessão em lugar nenhum', () => {
    const { container } = render(<FaixaNumeros />);
    expect(container.textContent).not.toMatch(/[—–]/);
  });
});

describe('a lista de projetos', () => {
  it('é a seção que a navegação procura, com os cinco sistemas', () => {
    const { container } = render(<ListaProjetos />);
    expect(container.querySelector('section')).toHaveAttribute('id', 'projetos');
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(PROJETOS.length);
    for (const p of PROJETOS) {
      expect(screen.getByRole('heading', { level: 3, name: p.titulo })).toBeInTheDocument();
    }
  });

  /**
   * Os rotulos saem do `ROTULO`, nunca escritos a mao no componente, e a
   * contagem de cada um vem do dado: um rodando, dois entregues, dois meus.
   * Por isso `getAllByText`, e nao `getByText`: duas situacoes aparecem duas
   * vezes, e um `getByText` quebraria por achar dois, nao por estar errado.
   */
  it('cada projeto mostra o rótulo da sua situação', () => {
    render(<ListaProjetos />);
    for (const situacao of ['rodando', 'entregue', 'proprio'] as const) {
      expect(screen.getAllByText(ROTULO[situacao])).toHaveLength(quantosEm(situacao));
    }
  });

  it('só um sistema aparece como rodando, e é o SGF', () => {
    render(<ListaProjetos />);
    const rodando = screen.getAllByText(ROTULO.rodando);
    expect(rodando).toHaveLength(1);
    const bloco = rodando[0].closest('article');
    expect(within(bloco!).getByRole('heading', { level: 3 })).toHaveTextContent(/SGF/);
  });

  it('nenhum bloco oferece link de código', () => {
    const { container } = render(<ListaProjetos />);
    expect(
      screen.queryByRole('link', { name: /c[oó]digo|github|reposit[oó]rio|ver sistema|demo/i }),
    ).toBeNull();
    expect(container.querySelector('a[href*="github"]')).toBeNull();
  });

  it('não escreve travessão em lugar nenhum', () => {
    const { container } = render(<ListaProjetos />);
    expect(container.textContent).not.toMatch(/[—–]/);
  });
});

describe('o bloco de um projeto', () => {
  /**
   * O caso completo comeca fechado.
   *
   * O teste olha a estrutura, e nao a visibilidade: o jsdom nao implementa nem
   * o clique que abre o `<details>` nem o escondimento do conteudo fechado,
   * entao `toBeVisible()` aqui passaria ou falharia pelo motivo errado. O que
   * de fato garante o comportamento e o proprio `<details>`, que abre sem
   * JavaScript, e e a presenca dele que este teste trava.
   */
  it('guarda o caso completo num details fechado, com summary nomeado', () => {
    const projeto = PROJETOS[0];
    const { container } = render(<BlocoProjeto projeto={projeto} />);

    const detalhes = container.querySelector('details');
    expect(detalhes).not.toBeNull();
    expect(detalhes!.hasAttribute('open')).toBe(false);

    const resumo = detalhes!.querySelector('summary');
    expect(resumo?.textContent).toMatch(/caso completo/i);

    for (const paragrafo of projeto.caso) {
      expect(detalhes).toContainElement(screen.getByText(paragrafo));
    }
  });

  /**
   * O `<summary>` e clicavel, entao vale a regra dos 44 pixels de alvo de
   * toque. Teste de caixa branca, como o do anel de foco da faixa preta: o
   * jsdom nao resolve a folha do Tailwind, e o que da para travar sem subir um
   * navegador no CI e a declaracao da classe.
   */
  it('dá ao summary o alvo de toque de 44 pixels', () => {
    const { container } = render(<BlocoProjeto projeto={PROJETOS[0]} />);
    expect(container.querySelector('summary')?.className).toMatch(/\bmin-h-11\b/);
  });

  /**
   * O print troca de lado conforme `ordem` ser par ou impar, e a troca e feita
   * por colocacao em grade (`col-start`), nunca por `order` do CSS: a ordem do
   * documento continua sendo a ordem de leitura, que e a mesma regra que a
   * navegacao da BarraTopo ja segue.
   */
  it('alterna o lado do print conforme a ordem do projeto', () => {
    const impar = render(<BlocoProjeto projeto={PROJETOS[0]} />);
    expect(PROJETOS[0].ordem % 2).toBe(1);
    expect(impar.container.querySelector('figure')?.className).toMatch(/\blg:col-start-1\b/);

    const par = render(<BlocoProjeto projeto={PROJETOS[1]} />);
    expect(PROJETOS[1].ordem % 2).toBe(0);
    expect(par.container.querySelector('figure')?.className).toMatch(/\blg:col-start-2\b/);

    for (const { container } of [impar, par]) {
      expect(container.innerHTML, 'o arranjo voltou a usar order do CSS').not.toMatch(
        /class="[^"]*\border-\d/,
      );
    }
  });

  /**
   * A descricao do print chega ao visitante hoje, com a imagem ainda por fazer,
   * e continua chegando depois que a Tarefa 9 trocar o retangulo pela foto. Por
   * isso o teste aceita as duas formas: texto dentro da caixa agora, atributo
   * `alt` da imagem depois. O que ele proibe e o print mudo.
   */
  it('mostra a descrição do print enquanto a imagem não existe', () => {
    const projeto = PROJETOS[0];
    const { container } = render(<BlocoProjeto projeto={projeto} />);
    const figura = container.querySelector('figure');
    const alts = Array.from(figura!.querySelectorAll('img')).map((i) => i.getAttribute('alt') ?? '');
    const visto = [figura!.textContent ?? '', ...alts].join(' ');
    expect(visto).toContain(projeto.prints[0].alt);
  });
});
