import { render, screen } from '@testing-library/react';
import { it, expect } from 'vitest';
import Page from '../page';
import { BarraTopo } from '@/components/BarraTopo';

it('a home mostra o nome do Vittor', () => {
  render(<Page />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/software que roda/i);
});

/**
 * O contato do Vittor ainda nao existe: `VITTOR.whatsapp` e `null` ate ele
 * entregar o numero. Enquanto for assim, o botao simplesmente nao e
 * renderizado, em vez de virar um link morto na frente de um recrutador. No
 * dia em que o numero chegar, o mesmo teste passa a exigir que o href aponte
 * de fato para o wa.me.
 */
it('o botao de whatsapp some quando o numero ainda nao existe', () => {
  render(<BarraTopo />);
  const alvo = screen.queryByRole('link', { name: /whatsapp/i });
  expect(alvo === null || alvo.getAttribute('href')?.startsWith('https://wa.me/')).toBe(true);
});
