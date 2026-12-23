import { describe, expect, it } from 'vitest';

import { VITTOR, linkWhatsApp } from '@/conteudo/vittor';
import { PROJETOS } from '@/conteudo/projetos';

/**
 * Por que este teste existe.
 *
 * O site vai para o ar antes de o Vittor entregar os dados de contato de
 * verdade. WhatsApp, e-mail, LinkedIn, GitHub e o PDF do currículo nascem
 * `null` em `vittor.ts`, e é esse `null` que faz o botão de contato sumir da
 * tela em vez de publicar um link morto na frente de um recrutador.
 *
 * A garantia de verdade não vem de adivinhar se uma string "parece"
 * placeholder, porque essa pergunta não tem resposta confiável: nenhuma
 * lista de palavras separa `nome@empresa.com` de um e-mail de verdade. A
 * garantia vem de exigir carimbo de conferência (`conferidoEm`) em todo
 * campo não nulo, validado mais abaixo. `TERMOS_SUSPEITOS` e
 * `FORMA_PLAUSIVEL` continuam aqui como rede barata, pega cedo o erro mais
 * grosseiro, mas não são a proteção real.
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
    VITTOR.linkedin?.valor ?? null,
    VITTOR.github?.valor ?? null,
    VITTOR.curriculo?.valor ?? null,
  ];
  return [...deVittor, ...urlsEm(PROJETOS)].filter((url): url is string => url !== null);
}

/**
 * Palavras e pedaços que aparecem em contato de mentira, em português e em
 * inglês, com e sem hífen.
 *
 * ATENÇÃO, antes de completar esta lista: ela NÃO é a garantia contra
 * placeholder. É jogo de gato e rato, e quem inventa um novo (`nome@empresa.com`,
 * `foo@example.org`, `username`) escapa dela para sempre, porque "isto parece
 * mentira" não é uma pergunta que um teste estático decide. A garantia real é
 * o carimbo de conferência, testado em `todo contato não nulo tem carimbo de
 * conferência válido e não futuro`, mais abaixo. Esta lista só pega o erro
 * mais grosseiro, antes mesmo de chegar lá.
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
 * A forma que cada campo de contato precisa ter quando não é `null`. Mesma
 * ressalva da lista acima: isto pega forma errada (link sem `/in/`, sem
 * `.pdf`), não decide se o valor é verdadeiro. Quem decide isso é o carimbo.
 */
const FORMA_PLAUSIVEL: Partial<Record<keyof typeof VITTOR, RegExp>> = {
  email: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i,
  linkedin: /^https:\/\/(www\.)?linkedin\.com\/in\/[a-z0-9-]+\/?$/i,
  github: /^https:\/\/github\.com\/[a-z0-9-]+\/?$/i,
  curriculo: /^https:\/\/\S+\.pdf$/i,
};

/**
 * Um valor é mentira grosseira quando carrega termo suspeito ou quando, tendo
 * forma exigida, não a cumpre. Campo sem forma exigida (nome, papel,
 * credencial, whatsapp, que tem teste próprio de dígitos) só passa pela
 * primeira trava. De novo: passar por aqui não prova verdade, só descarta o
 * óbvio.
 */
function contatoDeMentira(campo: string, valor: string): boolean {
  if (temTermoSuspeito(valor)) return true;
  const forma = FORMA_PLAUSIVEL[campo as keyof typeof VITTOR];
  return forma !== undefined && !forma.test(valor);
}

/**
 * Valida `AAAA-MM-DD` de verdade, não só o formato: `2026-02-30` tem a forma
 * certa e não é uma data (fevereiro não tem 30 dias), e isso rejeita. Também
 * rejeita data no futuro, porque ninguém confere um dado "amanhã".
 */
function carimboValido(conferidoEm: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(conferidoEm);
  if (!m) return false;
  const ano = Number(m[1]);
  const mes = Number(m[2]);
  const dia = Number(m[3]);
  const data = new Date(Date.UTC(ano, mes - 1, dia));
  const dataExiste =
    data.getUTCFullYear() === ano && data.getUTCMonth() === mes - 1 && data.getUTCDate() === dia;
  if (!dataExiste) return false;
  return data.getTime() <= Date.now();
}

/** Os cinco campos de contato de VITTOR. Lista explícita, não "o que não é string". */
const CAMPOS_DE_CONTATO = ['whatsapp', 'email', 'linkedin', 'github', 'curriculo'] as const;

/**
 * Confere a forma em runtime, sem confiar no tipo estático. É de propósito:
 * o tsc barra `email: 'texto solto'` na hora (ver `vittor.ts`), mas esse
 * teste existe justamente para o caso de alguém burlar o tipo com `as any` e
 * publicar mesmo assim. Sem essa checagem em runtime, bastaria o `as any`
 * para o carimbo sumir e nenhum alarme tocar.
 */
function temFormaDeContato(valor: unknown): valor is { valor: string; conferidoEm: string } {
  return (
    valor !== null &&
    typeof valor === 'object' &&
    typeof (valor as Record<string, unknown>).valor === 'string' &&
    typeof (valor as Record<string, unknown>).conferidoEm === 'string'
  );
}

describe('links do site', () => {
  it('todo link é https e não aponta para repositório privado nem login', () => {
    for (const url of linksDeTodoOSite()) {
      expect(url).toMatch(/^https:\/\//);
      expect(url).not.toMatch(/github\.com\/[^/]+\/(sgf|ultra-imagens|pedidos-compra|barbearia)/i);
      expect(url).not.toMatch(/a3transportes/i);
    }
  });

  it('nenhum contato de mentira grosseira sobrou', () => {
    for (const [campo, valor] of Object.entries(VITTOR)) {
      if (valor === null) continue;
      const texto = typeof valor === 'string' ? valor : valor.valor;
      expect(contatoDeMentira(campo, texto), `${campo} ainda é texto de mentira`).toBe(false);
    }
  });

  /**
   * Este é o teste que de fato impede publicar contato que ninguém conferiu:
   * todo campo de contato não nulo precisa de um carimbo de conferência
   * válido e não futuro. Sem carimbo, reprova, não importa quão plausível o
   * valor pareça.
   *
   * A varredura é pela LISTA de campos de contato, não por "o que não é
   * string": se algum deles for escrito como string solta (por engano, ou
   * por um `as any` que burla o tipo), ele continua entrando no laço, e
   * `temFormaDeContato` reprova por não ter `{ valor, conferidoEm }`, em vez
   * de ser pulado como se fosse um campo de texto comum.
   */
  it('todo contato não nulo tem carimbo de conferência válido e não futuro', () => {
    for (const campo of CAMPOS_DE_CONTATO) {
      const valor: unknown = VITTOR[campo];
      if (valor === null) continue;
      expect(temFormaDeContato(valor), `${campo} não tem a forma { valor, conferidoEm }`).toBe(true);
      if (!temFormaDeContato(valor)) continue;
      expect(valor.conferidoEm, `${campo} sem carimbo de conferência`).toBeTruthy();
      expect(carimboValido(valor.conferidoEm), `${campo} com carimbo inválido ou no futuro`).toBe(true);
    }
  });

  it('contato ausente vira null, nunca texto inventado', () => {
    expect(VITTOR.whatsapp === null || /^\d{10,11}$/.test(VITTOR.whatsapp.valor)).toBe(true);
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
