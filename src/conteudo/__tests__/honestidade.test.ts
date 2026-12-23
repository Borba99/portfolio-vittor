import { describe, expect, it } from 'vitest';

import { PROJETOS } from '@/conteudo/projetos';

/**
 * O teste que impede o site de se vangloriar.
 *
 * Ele e o piso, nao o teto: regex nao le ambiguidade, entao frase que insinua
 * uso sem usar nenhuma destas palavras passa aqui e mente do mesmo jeito. Quem
 * escreve o texto continua responsavel por ele. O que este arquivo garante e
 * que as mentiras mais faceis de escrever no automatico fiquem vermelhas.
 */

/**
 * Todo texto que o visitante le em cada projeto.
 *
 * Inclui o `alt` dos prints, o setor, a empresa e as tecnologias de proposito:
 * as regras deste arquivo valem para o conteudo inteiro, e varrer so `titulo`,
 * `resumo` e `caso` deixava passar justamente o `alt`, que e o campo que a
 * Tarefa 9 vai mexer.
 */
function textosDe(p: (typeof PROJETOS)[number]): string[] {
  return [
    p.titulo,
    p.resumo,
    ...p.caso,
    ...p.prints.map((f) => f.alt),
    p.setor,
    p.empresa ?? '',
    ...p.tecnologias,
  ];
}

describe('honestidade do conteúdo', () => {
  it('só o sgf está rodando', () => {
    const rodando = PROJETOS.filter((p) => p.situacao === 'rodando').map((p) => p.slug);
    expect(rodando).toEqual(['sgf']);
  });

  it('projeto sem cliente não finge ter empresa', () => {
    for (const p of PROJETOS) {
      if (p.situacao === 'proprio') expect(p.empresa).toBeNull();
      else expect(p.empresa).toBeTruthy();
    }
  });

  it('nenhum texto insinua uso que não existe', () => {
    const PROIBIDAS = [
      /\bem produção\b/i,
      /\busa hoje\b/i,
      /\busam hoje\b/i,
      /\bja atende\b/i,
      /\bjá atende\b/i,
      /\bclientes reais usam\b/i,
    ];
    for (const p of PROJETOS.filter((x) => x.situacao !== 'rodando')) {
      for (const texto of textosDe(p)) {
        for (const proibida of PROIBIDAS) expect(texto).not.toMatch(proibida);
      }
    }
  });

  it('nenhum travessão no conteúdo', () => {
    for (const p of PROJETOS) {
      for (const texto of textosDe(p)) expect(texto).not.toMatch(/[—–]/);
    }
  });

  /**
   * Nada que tenha vindo de banco de producao entra no site. Nome de empresa e
   * liberado (os tres donos autorizaram); pessoa, documento, telefone e placa
   * nao sao.
   */
  it('nenhum dado de cliente no texto', () => {
    const DADO_DE_CLIENTE: [RegExp, string][] = [
      [/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/, 'CPF'],
      [/\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/, 'CNPJ'],
      [/\b(?:\(\d{2}\)\s?)?9\d{4}-\d{4}\b/, 'telefone'],
      [/\b[A-Z]{3}-?\d[A-Z0-9]\d{2}\b/, 'placa'],
    ];
    for (const p of PROJETOS) {
      for (const texto of textosDe(p)) {
        for (const [padrao, nome] of DADO_DE_CLIENTE) {
          expect(texto, `${p.slug} tem cara de ${nome} no texto`).not.toMatch(padrao);
        }
      }
    }
  });

  /**
   * As imagens ainda nao existem (entram na Tarefa 9), mas o caminho e o alt
   * entram agora: print sem alt e print apontando para a pasta de outro projeto
   * sao os dois erros que so aparecem depois, com a pagina montada.
   */
  it('cada print aponta para a pasta do próprio projeto, com alt escrito', () => {
    for (const p of PROJETOS) {
      expect(p.prints.length).toBeGreaterThan(0);
      for (const print of p.prints) {
        expect(print.arquivo).toMatch(new RegExp(`^/projetos/${p.slug}/\\d{2}\\.webp$`));
        expect(print.alt.length).toBeGreaterThan(15);
      }
    }
  });
});
