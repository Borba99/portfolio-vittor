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

/**
 * Palavras e pedaços que aparecem em contato de mentira, em português e em
 * inglês, com e sem hífen. Essa lista sozinha é jogo de gato e rato: quem
 * inventa placeholder novo escapa dela. Ela é só a primeira trava; a segunda,
 * `FORMA_PLAUSIVEL` logo abaixo, pega pelo lado oposto, exigindo que o valor
 * tenha mesmo cara de link ou endereço de verdade.
 */
const TERMOS_SUSPEITOS: RegExp[] = [
  /seu[-_a-z]/i,
  /your[-_a-z]/i,
  /placeholder/i,
  /test@/i,
  /example\.com/i,
  /dominio\.com/i,
  /seudominio/i,
  /coloque/i,
  /SEU_/,
  /EXEMPLO/i,
  /xxxx/i,
  /00000/i,
];

function temTermoSuspeito(valor: string): boolean {
  return TERMOS_SUSPEITOS.some((termo) => termo.test(valor));
}

/**
 * A forma que cada campo de contato precisa ter quando não é `null`. Um
 * valor sem essa forma reprova mesmo sem nenhum termo suspeito: é a segunda
 * trava, pelo lado de "isso tem cara de verdade" em vez de só "isso não tem
 * cara de mentira".
 */
const FORMA_PLAUSIVEL: Partial<Record<keyof typeof VITTOR, RegExp>> = {
  email: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i,
  linkedin: /^https:\/\/(www\.)?linkedin\.com\/in\/[a-z0-9-]+\/?$/i,
  github: /^https:\/\/github\.com\/[a-z0-9-]+\/?$/i,
  curriculo: /^https:\/\/\S+\.pdf$/i,
};

/**
 * Um campo de VITTOR é mentira quando carrega termo suspeito ou quando, tendo
 * forma exigida, não a cumpre. Campo sem forma exigida (nome, papel,
 * credencial, whatsapp, que tem teste próprio de dígitos) só passa pela
 * primeira trava.
 */
function contatoDeMentira(campo: string, valor: string): boolean {
  if (temTermoSuspeito(valor)) return true;
  const forma = FORMA_PLAUSIVEL[campo as keyof typeof VITTOR];
  return forma !== undefined && !forma.test(valor);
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
      expect(contatoDeMentira(campo, String(valor)), `${campo} ainda é texto de mentira`).toBe(false);
    }
  });

  it('contato ausente vira null, nunca texto inventado', () => {
    expect(VITTOR.whatsapp === null || /^\d{10,11}$/.test(VITTOR.whatsapp)).toBe(true);
  });
});

/**
 * Prova de que o guard reforçado pega o que o antigo (`/SEU_|EXEMPLO|xxxx|00000/i`
 * sozinho) deixava passar. O revisor testou nove valores contra o guard antigo
 * e sete escaparam; os nove estão aqui, mais alguns pensados para furar só a
 * lista de termos, não a forma plausível (e vice-versa), para a prova ficar
 * no próprio arquivo em vez de descrita em algum relatório.
 */
describe('contato de mentira que o guard precisa barrar', () => {
  const MENTIRAS: [string, string][] = [
    // Os nove que o revisor testou contra o guard antigo.
    ['email', 'seu-email@gmail.com'],
    ['email', 'example@example.com'],
    ['email', 'test@test.com'],
    ['linkedin', 'https://linkedin.com/in/seu-perfil'],
    ['github', 'https://github.com/seuusuario'],
    ['email', 'coloque-aqui@dominio.com'],
    ['email', 'placeholder@dominio.com'],
    ['email', 'SEU_EMAIL_AQUI@dominio.com'],
    ['email', 'exemplo@email.com'],
    // Casos extras: furam só pela forma, sem nenhum termo da lista de palavras.
    ['email', 'vittor.borba'],
    ['linkedin', 'https://linkedin.com/pub/vittor'],
    ['linkedin', 'linkedin.com/in/vittor'],
    ['github', 'https://github.com/'],
    ['github', 'http://github.com/vittorborba'],
    ['curriculo', 'https://drive.google.com/curriculo-vittor.docx'],
  ];

  it.each(MENTIRAS)('%s "%s" é barrado', (campo, valor) => {
    expect(contatoDeMentira(campo, valor)).toBe(true);
  });
});

/**
 * Contraprova: um valor com cara de verdade, em cada campo, não pode ser
 * barrado. Sem isso o guard reforçado poderia aprovar só rejeitando tudo.
 */
describe('contato com cara de verdade passa direto', () => {
  const VERDADEIROS: [string, string][] = [
    ['email', 'contato.vittorborba@gmail.com'],
    ['linkedin', 'https://linkedin.com/in/vittorborba'],
    ['github', 'https://github.com/vittorborba'],
    ['curriculo', 'https://vittorborba.dev/curriculo-vittor-borba.pdf'],
  ];

  it.each(VERDADEIROS)('%s "%s" não é barrado', (campo, valor) => {
    expect(contatoDeMentira(campo, valor)).toBe(false);
  });
});
