import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

/**
 * O movimento do site, conferido na fonte da verdade.
 *
 * Mesma mecânica do contraste.test.ts e do largura.test.ts: lê o próprio
 * globals.css. O risco que este arquivo guarda não é estético, é de conteúdo
 * sumir. Animação de entrada começa com o elemento invisível, e invisível é
 * exatamente o que ele continua se a animação não rodar. Num site que existe
 * para ser a prova de cinco sistemas, texto que não aparece é pior que texto
 * parado.
 *
 * Três regras, e cada uma nasceu de um jeito real de quebrar:
 *
 * 1. Todo gesto preso à rolagem mora dentro de `@supports (animation-timeline)`
 *    e de `prefers-reduced-motion: no-preference`. Sem a primeira guarda, o
 *    navegador que não entende linha do tempo de rolagem fica com o estado
 *    inicial da animação para sempre, ou seja, com a página em branco. Sem a
 *    segunda, quem pediu menos movimento recebe a página inteira se mexendo.
 *
 * 2. Faixa de rolagem em pixels, nunca em porcentagem. Medido em 29/12/2026:
 *    com `entry 15%` até `cover 32%`, a última linha da página parava em 45%
 *    de opacidade, com o botão do WhatsApp dentro dela, porque não sobrava
 *    rolagem para a faixa terminar. Em pixels a distância é a mesma para todo
 *    elemento e cabe na sobra de qualquer um.
 *
 * 3. Nada de `transition: all` e nada da curva que começa devagar. A primeira
 *    anima propriedade que ninguém pediu, incluindo as que forçam o navegador
 *    a recalcular a página inteira. A segunda atrasa justamente o instante em
 *    que o olho está olhando, e faz a interface parecer lenta.
 */

const ARQUIVO = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8').replace(
  /\r\n/g,
  '\n',
);

/**
 * O CSS sem os comentários.
 *
 * Não é detalhe de implementação. Sem isso o teste lê a própria explicação do
 * arquivo como se fosse regra: os comentários de lá citam a curva proibida
 * para dizer que ela é proibida, e citam a guarda de rolagem para explicar
 * como ela funciona. Lidos como código, fazem o teste reprovar o CSS certo.
 */
const CSS = ARQUIVO.replace(/\/\*[\s\S]*?\*\//g, '');

/** Todo bloco `@alguma-coisa (...) { ... }` com essa abertura, chaves equilibradas. */
function blocosDe(abertura: string): string[] {
  const achados: string[] = [];
  let busca = 0;

  for (;;) {
    const inicio = CSS.indexOf(abertura, busca);
    if (inicio === -1) break;

    let nivel = 0;
    let fim = -1;
    for (let i = CSS.indexOf('{', inicio); i < CSS.length; i++) {
      if (CSS[i] === '{') nivel++;
      if (CSS[i] === '}') {
        nivel--;
        if (nivel === 0) {
          fim = i;
          break;
        }
      }
    }

    if (fim === -1) throw new Error(`o bloco ${abertura} não fecha`);
    achados.push(CSS.slice(inicio, fim + 1));
    busca = fim;
  }

  if (achados.length === 0) throw new Error(`o bloco ${abertura} não existe no globals.css`);
  return achados;
}

const GUARDA_ROLAGEM = blocosDe('@supports (animation-timeline: view())')[0];

/** Toda declaração de linha do tempo de rolagem que existe no arquivo. */
const LINHAS_DE_ROLAGEM = CSS.match(/animation-timeline:[^;]+;/g) ?? [];

/** Toda faixa de rolagem declarada. */
const FAIXAS = CSS.match(/animation-range:[^;]+;/g) ?? [];

describe('movimento', () => {
  it('existe movimento preso à rolagem', () => {
    expect(LINHAS_DE_ROLAGEM.length).toBeGreaterThan(0);
    expect(FAIXAS.length).toBeGreaterThan(0);
  });

  it('todo gesto de rolagem está dentro do @supports', () => {
    for (const declaracao of [...LINHAS_DE_ROLAGEM, ...FAIXAS]) {
      expect(GUARDA_ROLAGEM, `${declaracao.trim()} está fora do @supports`).toContain(declaracao);
    }
  });

  it('o movimento de rolagem respeita quem pediu menos movimento', () => {
    expect(GUARDA_ROLAGEM).toContain('prefers-reduced-motion: no-preference');
  });

  it('a entrada da capa também respeita quem pediu menos movimento', () => {
    expect(CSS, 'a cascata da capa sumiu do CSS').toContain('.entrada > *');
    expect(
      blocosDe('@media (prefers-reduced-motion: no-preference)').some((bloco) =>
        bloco.includes('.entrada > *'),
      ),
      'a cascata da capa está fora da guarda de movimento reduzido',
    ).toBe(true);
  });

  it('a cascata do caso completo também respeita quem pediu menos movimento', () => {
    expect(CSS, 'a cascata do caso completo sumiu do CSS').toContain('.corpo-caso > *');
    expect(
      blocosDe('@media (prefers-reduced-motion: no-preference)').some((bloco) =>
        bloco.includes('.corpo-caso > *'),
      ),
      'a cascata do caso completo está fora da guarda de movimento reduzido',
    ).toBe(true);
  });

  it('faixa de rolagem é medida em pixels, nunca em porcentagem', () => {
    for (const faixa of FAIXAS) {
      expect(faixa, `${faixa.trim()} usa porcentagem`).not.toMatch(/\d%/);
      expect(faixa, `${faixa.trim()} não tem medida em px`).toMatch(/\dpx/);
    }
  });

  it('nenhuma transição anima tudo', () => {
    expect(CSS).not.toMatch(/transition:\s*all\b/);
  });

  it('nenhuma curva começa devagar', () => {
    expect(CSS).not.toMatch(/ease-in\b(?!-out)/);
  });

  it('a animação de entrada nunca parte do nada', () => {
    const assenta = blocosDe('@keyframes assenta')[0];
    expect(assenta, 'assenta precisa partir de um deslocamento pequeno').toMatch(
      /translateY\((?:[0-9]|1[0-9])px\)/,
    );
  });
});
