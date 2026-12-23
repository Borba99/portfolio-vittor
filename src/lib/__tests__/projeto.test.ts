import { describe, expect, it } from 'vitest';

import { PROJETOS } from '@/conteudo/projetos';
import { ROTULO, empresasAtendidas, totalSistemas } from '@/lib/projeto';

/**
 * As duas contagens que o site mostra em numero, e os rotulos de situacao.
 *
 * Os numeros da home saem daqui, nunca escritos a mao na tela: numero digitado
 * na pagina para de acompanhar a lista no dia em que um projeto entra ou sai.
 */
describe('contagens dos projetos', () => {
  it('conta empresa só quando existe cliente', () => {
    expect(empresasAtendidas(PROJETOS)).toBe(3);
  });

  it('conta os cinco sistemas', () => {
    expect(totalSistemas(PROJETOS)).toBe(5);
  });

  it('a ordem vai de 1 a 5, sem buraco e sem repetido', () => {
    expect(PROJETOS.map((p) => p.ordem)).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('rótulos de situação', () => {
  /**
   * Estes tres textos sao a promessa do site inteiro. Trocar "Entregue,
   * aguardando implantacao" por qualquer coisa mais simpatica e exatamente o
   * erro que este projeto existe para nao cometer.
   */
  it('diz a verdade com as palavras combinadas', () => {
    expect(ROTULO).toEqual({
      rodando: 'Rodando na empresa',
      entregue: 'Entregue, aguardando implantação',
      proprio: 'Projeto meu, sem cliente',
    });
  });
});
