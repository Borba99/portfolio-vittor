import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { PROJETOS } from '@/conteudo/projetos';

/**
 * Por que este teste existe.
 *
 * Os cinco repositórios são privados e o único sistema no ar tem login e dado
 * de cliente de verdade atrás dele. Print, aqui, não é enfeite: é a única
 * prova que um recrutador vai ver. Um caminho declarado em `projetos.ts` que
 * não existe no disco não dá erro de build no Next, dá uma imagem quebrada na
 * frente de quem decide a vaga, e isso é pior do que bloco nenhum.
 *
 * O que ele cobra, e o que ele não cobra:
 *
 * - Cobra que todo print declarado exista, que caiba no orçamento de 180 KB
 *   (o site inteiro é papel e tinta, e uma imagem pesada seria o único item
 *   caro da página) e que o `alt` descreva de verdade em vez de repetir o
 *   nome do projeto.
 * - NÃO cobra que a imagem seja de um sistema de verdade, nem que o dado
 *   dentro dela seja inventado. Isso nenhum teste decide: quem decide é o
 *   olho do Vittor em cima de cada imagem, e o relatório da Tarefa 9 lista
 *   imagem por imagem o que ele precisa conferir.
 */

/** A pasta pública do site, de onde o navegador serve `/projetos/...`. */
const PUBLICO = join(process.cwd(), 'public');

/** O orçamento de peso de cada print. */
const LIMITE_BYTES = 180 * 1024;

function caminhoNoDisco(arquivo: string): string {
  return join(PUBLICO, arquivo);
}

describe('prints dos projetos', () => {
  it('todo print declarado existe no disco', () => {
    for (const projeto of PROJETOS) {
      for (const print of projeto.prints) {
        expect(
          existsSync(caminhoNoDisco(print.arquivo)),
          `${projeto.slug}: ${print.arquivo} não existe em public/`,
        ).toBe(true);
      }
    }
  });

  it('nenhum print passa de 180 KB', () => {
    for (const projeto of PROJETOS) {
      for (const print of projeto.prints) {
        const bytes = statSync(caminhoNoDisco(print.arquivo)).size;
        expect(bytes, `${projeto.slug}: ${print.arquivo} tem ${bytes} bytes`).toBeLessThan(
          LIMITE_BYTES,
        );
      }
    }
  });

  it('todo print é webp', () => {
    for (const projeto of PROJETOS) {
      for (const print of projeto.prints) {
        expect(print.arquivo, `${projeto.slug}: print fora do formato`).toMatch(/\.webp$/);
      }
    }
  });

  it('todo print mora na pasta do próprio projeto', () => {
    for (const projeto of PROJETOS) {
      for (const print of projeto.prints) {
        expect(print.arquivo).toMatch(new RegExp(`^/projetos/${projeto.slug}/\\d{2}\\.webp$`));
      }
    }
  });

  it('todo print tem alt descritivo', () => {
    for (const projeto of PROJETOS) {
      for (const print of projeto.prints) {
        expect(print.alt.length, `${projeto.slug}: ${print.arquivo} com alt curto demais`).toBeGreaterThan(15);
        // Alt que só repete o título não descreve nada para quem não enxerga.
        expect(print.alt.trim().toLowerCase()).not.toBe(projeto.titulo.toLowerCase());
      }
    }
  });

  it('nenhum projeto declara print repetido', () => {
    for (const projeto of PROJETOS) {
      const arquivos = projeto.prints.map((print) => print.arquivo);
      expect(new Set(arquivos).size, `${projeto.slug}: print declarado duas vezes`).toBe(
        arquivos.length,
      );
    }
  });
});
