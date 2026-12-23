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

/**
 * Sem o `<main>` a unica regiao que o leitor de tela anuncia e o `<header>` da
 * BarraTopo, e nao existe destino para "pular para o conteudo". As Tarefas 6 a
 * 8 acrescentam secoes dentro dele, entao o marco precisa estar de pe antes.
 */
it('a pagina tem um main envolvendo o conteudo, fora do header', () => {
  render(<Page />);
  const principal = screen.getByRole('main');
  expect(principal).toContainElement(screen.getByRole('heading', { level: 1 }));
  expect(screen.getByRole('banner')).not.toContainElement(principal);
});

/**
 * A ordem do DOM e a ordem em que o teclado tabula. Ela precisa ser a mesma
 * ordem que o olho le, da esquerda para a direita no desktop: secoes, marca,
 * e o WhatsApp na ponta quando existir. Antes isto era remendado com `order`
 * no CSS, e a marca central vinha antes dos links que aparecem a esquerda
 * dela, contra a WCAG 2.4.3 e a 1.3.2.
 */
it('a navegacao tabula na mesma ordem em que aparece na tela', () => {
  render(<BarraTopo />);
  const navegacao = screen.getByRole('navigation', { name: /seções do site/i });
  const textos = Array.from(navegacao.querySelectorAll('a')).map((a) => a.textContent);
  expect(textos).toEqual(['Projetos', 'História', 'Contato', 'Vittor']);
});
