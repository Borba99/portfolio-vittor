import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

/**
 * O fechamento da página quando NENHUM contato foi conferido ainda.
 *
 * Esse deixou de ser o estado do arquivo de verdade: o Vittor entregou
 * WhatsApp, e-mail, LinkedIn e GitHub em 27/12/2026, e os quatro estão
 * carimbados em `vittor.ts`. O ramo cheio mora em `contato-preenchido.test.tsx`.
 *
 * Mas o estado vazio continua alcançável e continua precisando de guarda: o
 * `curriculo` segue nulo hoje, e qualquer campo volta a ser nulo no dia em que
 * alguém não conseguir reconferir um dado. A regra que este arquivo protege
 * vale nos dois casos: contato sem valor não vira botão desabilitado, não vira
 * "em breve" e não vira âncora morta. Ele simplesmente não existe.
 *
 * Por isso os dados entram por mock do módulo de conteúdo, do mesmo jeito que
 * o arquivo irmão faz para o ramo cheio. Antes deste mock o teste lia o
 * `vittor.ts` de verdade e passou a falhar no minuto em que os contatos
 * chegaram, que é o teste reclamando do dado em vez de reclamar do código.
 */

vi.mock('@/conteudo/vittor', () => {
  const VITTOR = {
    nome: 'Vittor Borba',
    papel: 'Desenvolvedor júnior',
    credencial: 'Cursando Engenharia de Software na Católica (UCB)',
    whatsapp: null,
    email: null,
    linkedin: null,
    github: null,
    curriculo: null,
  };
  return {
    VITTOR,
    CONVITE_WHATSAPP: 'Olá, Vittor. Vi seu site e queria conversar sobre um trabalho.',
    linkWhatsApp: () => null,
  };
});

const { Contato } = await import('@/components/Contato');

describe('contato, sem nenhum dado conferido', () => {
  it('só mostra o botão de um contato que existe', () => {
    render(<Contato />);
    for (const nome of [/whatsapp/i, /e-mail/i, /linkedin/i, /github/i, /currículo/i]) {
      const botao = screen.queryByRole('link', { name: nome });
      if (botao) expect(botao.getAttribute('href')).toBeTruthy();
    }
  });

  /**
   * A garantia de verdade do estado vazio: com os cinco campos nulos, não
   * aparece absolutamente nenhum link, nem a fileira (o `<div>` de botões) que
   * os envolveria. Sem esta asserção, o teste acima nunca falha de verdade,
   * porque o `if (botao)` nunca entra: um `<button disabled>`, um `<span>`
   * "em breve" ou uma âncora com `href="#"` e outro nome acessível passariam
   * batido. Esta é a asserção que morde.
   */
  it('não renderiza nenhum link, nem a fileira que os envolveria, enquanto nenhum contato existir', () => {
    const { container } = render(<Contato />);
    expect(screen.queryAllByRole('link')).toHaveLength(0);
    expect(container.querySelector('.flex-wrap')).toBeNull();
  });

  /**
   * A seção precisa ter cara de decisão, não de buraco: mesmo sem nenhum
   * botão, o título e a seção continuam de pé.
   */
  it('mantém o título mesmo sem nenhum contato para mostrar', () => {
    render(<Contato />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('carrega o id "contato", que é a âncora da navegação', () => {
    const { container } = render(<Contato />);
    expect(container.querySelector('#contato')).not.toBeNull();
  });
});
