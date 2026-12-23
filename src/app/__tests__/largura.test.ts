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
 *   1. todo tamanho de display nasce fluido, com clamp, nunca um px fixo;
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

describe('largura', () => {
  it('todo tamanho de display e fluido, nunca fixo', () => {
    const display = regraDe('.display');
    expect(display).toMatch(/clamp\(/);
    expect(display).not.toMatch(/font-size:\s*\d+px/);
  });

  it('nada tem largura minima maior que a tela de 360', () => {
    expect(CSS).not.toMatch(/min-width:\s*(3[7-9]\d|[4-9]\d{2}|\d{4,})px/);
  });
});
