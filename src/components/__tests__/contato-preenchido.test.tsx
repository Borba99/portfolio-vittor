import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

/**
 * O topo com os contatos JA preenchidos.
 *
 * Por que este arquivo existe. Hoje os cinco campos de `VITTOR` sao `null`, e
 * o unico teste que existia cobria so esse ramo: o link some. O ramo de baixo,
 * o que de fato vai para o ar quando a Tarefa 10 preencher os dados, nunca
 * rodava. Foi por isso que um anel de foco preto sobre fundo preto passou
 * despercebido na faixa escura: o link nem chegava a ser renderizado nos
 * testes.
 *
 * Os dados entram por mock do modulo de conteudo, nao por mudanca em
 * `vittor.ts`: o arquivo de verdade continua honesto, com os cinco campos
 * nulos ate alguem conferir cada um com o Vittor.
 *
 * Sobre o `linkWhatsApp` do mock: ele repete a formula do original de
 * proposito, porque a funcao de verdade le o `VITTOR` do proprio modulo dela,
 * por fechamento, e nao tem como receber dado de fora. O que este arquivo
 * guarda e o COMPONENTE (ele renderiza o link? com o href que recebeu?), nao
 * a formula. A forma final do endereco ainda assim e checada contra uma
 * expressao regular de wa.me, que e o contrato visivel ao recrutador.
 */

const DADOS = vi.hoisted(() => ({
  whatsapp: '61999990000',
  github: 'https://github.com/vittorborba',
  linkedin: 'https://linkedin.com/in/vittorborba',
  carimbo: '2026-12-20',
}));

const EMAIL = 'contato.vittorborba@gmail.com';
const CURRICULO = 'https://vittorborba.dev/curriculo.pdf';

vi.mock('@/conteudo/vittor', () => {
  const VITTOR = {
    nome: 'Vittor Borba',
    papel: 'Desenvolvedor júnior',
    credencial: 'Cursando Engenharia de Software na Católica (UCB)',
    whatsapp: { valor: DADOS.whatsapp, conferidoEm: DADOS.carimbo },
    email: { valor: EMAIL, conferidoEm: DADOS.carimbo },
    linkedin: { valor: DADOS.linkedin, conferidoEm: DADOS.carimbo },
    github: { valor: DADOS.github, conferidoEm: DADOS.carimbo },
    curriculo: { valor: CURRICULO, conferidoEm: DADOS.carimbo },
  };
  return {
    VITTOR,
    CONVITE_WHATSAPP: 'Olá, Vittor. Vi seu site e queria conversar sobre um trabalho.',
    linkWhatsApp: (mensagem: string) =>
      VITTOR.whatsapp === null
        ? null
        : `https://wa.me/55${VITTOR.whatsapp.valor}?text=${encodeURIComponent(mensagem)}`,
  };
});

const { BarraTopo } = await import('@/components/BarraTopo');
const { Capa } = await import('@/components/Capa');
const { Contato } = await import('@/components/Contato');

/** O endereco que um recrutador precisa ver ao clicar, com o 55 na frente. */
const WA_ME = /^https:\/\/wa\.me\/55\d{10,11}\?text=\S+$/;

describe('a faixa preta com os perfis preenchidos', () => {
  it('mostra o GitHub apontando para o endereço conferido', () => {
    render(<BarraTopo />);
    const link = screen.getByRole('link', { name: /github/i });
    expect(link).toHaveAttribute('href', DADOS.github);
  });

  it('mostra o LinkedIn apontando para o endereço conferido', () => {
    render(<BarraTopo />);
    const link = screen.getByRole('link', { name: /linkedin/i });
    expect(link).toHaveAttribute('href', DADOS.linkedin);
  });

  it('abre os perfis em aba nova sem vazar a página de origem', () => {
    render(<BarraTopo />);
    for (const nome of [/github/i, /linkedin/i]) {
      const link = screen.getByRole('link', { name: nome });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toMatch(/noreferrer/);
    }
  });

  /**
   * O anel de foco da faixa escura.
   *
   * O `:focus-visible` do globals.css desenha o contorno na cor tinta, que e a
   * cor do fundo desta faixa. Sem a troca para papel, o link focado por
   * teclado fica com anel preto sobre preto, invisivel. O jsdom nao calcula
   * `:focus-visible` nem resolve a folha do Tailwind, entao nao da para medir
   * a cor renderizada aqui: o que da para travar e a declaracao. Teste de
   * caixa branca de proposito, e e o preco de pegar esta regressao sem subir
   * um navegador no CI.
   */
  it('pede anel de foco na cor do papel, para não sumir no fundo preto', () => {
    render(<BarraTopo />);
    for (const nome of [/github/i, /linkedin/i]) {
      const link = screen.getByRole('link', { name: nome });
      expect(link.className).toContain('focus-visible:outline-papel');
    }
  });
});

describe('o WhatsApp com o número preenchido', () => {
  it('aparece na navegação com link de wa.me', () => {
    render(<BarraTopo />);
    const link = screen.getByRole('link', { name: /whatsapp/i });
    expect(link.getAttribute('href')).toMatch(WA_ME);
    expect(link.getAttribute('href')).toContain(`wa.me/55${DADOS.whatsapp}?text=`);
  });

  it('aparece na capa como segundo botão, com link de wa.me', () => {
    render(<Capa />);
    const link = screen.getByRole('link', { name: /chamar no whatsapp/i });
    expect(link.getAttribute('href')).toMatch(WA_ME);
  });

  it('leva a mensagem já escrita, codificada para a url', () => {
    render(<Capa />);
    const href = screen.getByRole('link', { name: /chamar no whatsapp/i }).getAttribute('href');
    const texto = decodeURIComponent(new URL(href!).searchParams.get('text') ?? '');
    expect(texto).toMatch(/^Olá, Vittor\./);
    expect(texto).not.toMatch(/[—–]/);
  });
});

describe('a capa com os contatos preenchidos', () => {
  it('continua com os dois botões, o de projetos e o de WhatsApp', () => {
    render(<Capa />);
    const botoes = within(screen.getByRole('heading', { level: 1 }).parentElement!).getAllByRole(
      'link',
    );
    expect(botoes.map((b) => b.textContent)).toEqual(['Ver projetos', 'Chamar no WhatsApp']);
  });
});

describe('o contato com os cinco campos preenchidos', () => {
  it('mostra o WhatsApp com link de wa.me', () => {
    render(<Contato />);
    const link = screen.getByRole('link', { name: /whatsapp/i });
    expect(link.getAttribute('href')).toMatch(WA_ME);
  });

  it('mostra o e-mail como link mailto', () => {
    render(<Contato />);
    const link = screen.getByRole('link', { name: /e-mail/i });
    expect(link).toHaveAttribute('href', `mailto:${EMAIL}`);
  });

  it('mostra o LinkedIn e o GitHub apontando para o endereço conferido', () => {
    render(<Contato />);
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', DADOS.linkedin);
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', DADOS.github);
  });

  it('mostra o currículo apontando para o pdf conferido', () => {
    render(<Contato />);
    const link = screen.getByRole('link', { name: /currículo/i });
    expect(link).toHaveAttribute('href', CURRICULO);
  });

  it('abre os links externos em aba nova, sem vazar a página de origem', () => {
    render(<Contato />);
    for (const nome of [/whatsapp/i, /linkedin/i, /github/i, /currículo/i]) {
      const link = screen.getByRole('link', { name: nome });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toMatch(/noreferrer/);
    }
    expect(screen.getByRole('link', { name: /e-mail/i })).not.toHaveAttribute('target');
  });
});
