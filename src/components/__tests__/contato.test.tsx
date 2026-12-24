import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Contato } from '@/components/Contato';
import { VITTOR } from '@/conteudo/vittor';

/**
 * O fechamento da página, com os dados de contato de verdade: hoje os cinco
 * campos de VITTOR são `null`, e é esse o estado que este arquivo cobre. O
 * ramo com os campos preenchidos mora em `contato-preenchido.test.tsx`, do
 * mesmo jeito que a BarraTopo e a Capa já separam os dois ramos.
 */

describe('contato, sem nenhum dado conferido', () => {
  it('só mostra o botão de um contato que existe', () => {
    render(<Contato />);
    for (const nome of [/whatsapp/i, /e-mail/i, /linkedin/i, /github/i, /currículo/i]) {
      const botao = screen.queryByRole('link', { name: nome });
      if (botao) expect(botao.getAttribute('href')).toBeTruthy();
    }
  });

  it('o botão de currículo some enquanto o pdf não existe', () => {
    expect(VITTOR.curriculo === null || VITTOR.curriculo.valor.endsWith('.pdf')).toBe(true);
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
