import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * O contraste do site, conferido na fonte da verdade.
 *
 * O teste le os tokens do proprio globals.css em vez de repetir os valores
 * aqui: token duplicado no teste deixa de guardar o CSS no dia em que alguem
 * mexe so no CSS.
 *
 * Este site tem dois fundos, papel (claro) e tinta (escuro), em vez dos tres
 * fundos escuros da barbearia. Por isso o teste nao faz produto cartesiano de
 * cor x fundo: cada token de texto tem um fundo certo, o fundo em que ele e
 * de fato usado, e e contra esse fundo que o AA precisa valer.
 */

const CSS = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8').replace(/\r\n/g, '\n');

function token(nome: string): string {
  const achado = CSS.match(new RegExp(String.raw`--color-${nome}:\s*(#[0-9a-fA-F]{6})`));
  if (!achado) throw new Error(`--color-${nome} nao existe no globals.css`);
  return achado[1];
}

function canais(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Luminancia relativa, formula da WCAG 2.1. */
function luminancia(hex: string): number {
  const [r, g, b] = canais(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function razao(a: string, b: string): number {
  const [clara, escura] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (escura + 0.05);
}

/**
 * Cada token de texto, com o fundo onde ele de fato aparece:
 *   tinta        texto principal sobre o papel
 *   tinta-suave  texto secundario sobre o papel
 *   papel        texto principal sobre as faixas de tinta
 *   apagado      texto secundario sobre as faixas de tinta
 */
const PARES: Array<[cor: string, fundo: string]> = [
  ['tinta', 'papel'],
  ['tinta-suave', 'papel'],
  ['papel', 'tinta'],
  ['apagado', 'tinta'],
];

describe('contraste', () => {
  it.each(PARES)('%s sobre %s passa no AA (4.5:1)', (cor, fundo) => {
    const medido = razao(token(cor), token(fundo));
    expect(medido, `${cor} sobre ${fundo} deu ${medido.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
  });
});
