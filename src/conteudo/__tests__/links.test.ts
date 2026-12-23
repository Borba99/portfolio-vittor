import { describe, expect, it } from 'vitest';

import { VITTOR, linkWhatsApp } from '@/conteudo/vittor';
import { PROJETOS } from '@/conteudo/projetos';

/**
 * Por que este teste existe.
 *
 * O site vai para o ar antes de o Vittor entregar os dados de contato de
 * verdade. WhatsApp, e-mail, LinkedIn, GitHub e o PDF do currículo nascem
 * `null` em `vittor.ts`, e é esse `null` que faz o botão de contato sumir da
 * tela em vez de publicar um link morto na frente de um recrutador. Este
 * arquivo é o que impede dois jeitos de estragar isso: um texto de mentira
 * (SEU_NUMERO, exemplo@email.com) ocupando o lugar de um campo que devia estar
 * vazio, e um link de verdade apontando para onde não devia, como o
 * repositório fechado de um projeto ou o sistema de uma transportadora.
 */

/** Varre qualquer valor, recursivamente, e devolve toda string que começa com http. */
function urlsEm(valor: unknown): string[] {
  if (typeof valor === 'string') return valor.startsWith('http') ? [valor] : [];
  if (Array.isArray(valor)) return valor.flatMap(urlsEm);
  if (valor !== null && typeof valor === 'object') return Object.values(valor).flatMap(urlsEm);
  return [];
}

/**
 * Junta os campos de link de VITTOR com qualquer url que apareça em
 * PROJETOS, descartando null.
 */
function linksDeTodoOSite(): string[] {
  const deVittor = [
    linkWhatsApp('Olá! Vi o seu portfólio e queria conversar.'),
    VITTOR.linkedin,
    VITTOR.github,
    VITTOR.curriculo,
  ];
  return [...deVittor, ...urlsEm(PROJETOS)].filter((url): url is string => url !== null);
}

describe('links do site', () => {
  it('todo link é https e não aponta para repositório privado nem login', () => {
    for (const url of linksDeTodoOSite()) {
      expect(url).toMatch(/^https:\/\//);
      expect(url).not.toMatch(/github\.com\/[^/]+\/(sgf|ultra-imagens|pedidos-compra|barbearia)/i);
      expect(url).not.toMatch(/a3transportes/i);
    }
  });

  it('nenhum contato de mentira sobrou', () => {
    for (const [campo, valor] of Object.entries(VITTOR)) {
      if (valor === null) continue;
      expect(String(valor), `${campo} ainda é texto de mentira`).not.toMatch(/SEU_|EXEMPLO|xxxx|00000/i);
    }
  });

  it('contato ausente vira null, nunca texto inventado', () => {
    expect(VITTOR.whatsapp === null || /^\d{10,11}$/.test(VITTOR.whatsapp)).toBe(true);
  });
});
