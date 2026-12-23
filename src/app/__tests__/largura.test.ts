import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * A largura do site, conferida na fonte da verdade.
 *
 * Mesma mecanica do contraste.test.ts: le o proprio globals.css em vez de
 * repetir valores aqui. O risco que este arquivo guarda e o da tela estreita.
 * A referencia visual e uma landing de moda feita para desktop, com titulo de
 * uns 160 pixels; copiar esse numero direto para o CSS estoura a tela de 360
 * e cria rolagem horizontal, que e o jeito mais rapido de perder um recrutador
 * que abriu o link pelo celular. Por isso duas regras:
 *
 *   1. todo tamanho de tipo grande nasce fluido, com clamp, nunca um px fixo;
 *   2. nada no site declara largura minima maior que a tela de 360.
 */

const CSS = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8').replace(/\r\n/g, '\n');

/** O corpo de uma regra, do seletor ate a primeira chave de fechamento. */
function regraDe(seletor: string): string {
  const escapado = seletor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const achado = CSS.match(new RegExp(String.raw`${escapado}\s*\{([^}]*)\}`));
  if (!achado) throw new Error(`a regra ${seletor} nao existe no globals.css`);
  return achado[1];
}

/**
 * As classes que carregam tipografia grande, e que por isso tem que ser
 * fluidas. Comecou so com `.display`, da capa; a Tarefa 6 trouxe o titulo de
 * secao, o titulo de projeto e o numero da faixa preta, e todas as tres sao
 * justamente as que alguem vai querer ajustar depois de ver a faixa no
 * celular. Classe de tipo grande que nascer daqui em diante entra nesta lista.
 *
 * `.numero-sufixo` fica de fora de proposito: o tamanho dele e em `em`, ou
 * seja, ja encolhe junto com o numero, e exigir `clamp` ali seria exigir a
 * conta duas vezes.
 */
const CLASSES_FLUIDAS = [
  '.display',
  '.titulo-secao',
  '.titulo-projeto',
  '.numero',
  '.frase-historia',
];

describe('largura', () => {
  it.each(CLASSES_FLUIDAS)('o tamanho de %s e fluido, nunca fixo', (classe) => {
    const regra = regraDe(classe);
    expect(regra, `${classe} nao declara font-size`).toMatch(/font-size:/);
    expect(regra, `${classe} precisa de clamp`).toMatch(/clamp\(/);
    expect(regra, `${classe} tem tamanho fixo em px`).not.toMatch(/font-size:\s*[\d.]+px/);
  });

  it('nada tem largura minima maior que a tela de 360', () => {
    expect(CSS).not.toMatch(/min-width:\s*(3[7-9]\d|[4-9]\d{2}|\d{4,})px/);
  });
});
