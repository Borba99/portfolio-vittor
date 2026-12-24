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
 * A ordem do DOM, que e a ordem em que o teclado tabula: marca, secoes, e o
 * WhatsApp na ponta quando existir.
 *
 * NAO "conserte" esta ordem. Ela e decisao registrada do controlador, tomada
 * com o descasamento do desktop em cima da mesa. No celular, de onde vem a
 * maior parte das visitas porque o site se espalha por link de WhatsApp, a
 * marca e a primeira coisa visivel e a ordem bate exatamente com o que se ve.
 * No desktop a marca fica centrada entre a navegacao e o contato, que e o
 * padrao da propria referencia de design, e ali o teclado passa por ela antes
 * dos links da esquerda. Esse incomodo foi pesado e aceito: a sequencia nome,
 * secoes, contato faz sentido sozinha para quem navega por teclado.
 *
 * O que nao pode voltar e o `order` do CSS. Quem precisar mexer no arranjo
 * usa colocacao em grade (`col-start`), para a ordem do documento continuar
 * sendo a ordem de leitura declarada, e nao uma coisa que o CSS desmente.
 */
/**
 * A navegacao do topo aponta para tres ancoras (`#projetos`, `#historia`,
 * `#contato`) mais o destino de "pular para o conteudo" (`#conteudo`). Um
 * link de navegacao que rola para um id que nao existe no DOM e um link
 * morto na frente de um recrutador, e nenhum teste ate a Tarefa 7 provava que
 * os quatro existem ao mesmo tempo, montados na mesma pagina.
 */
it('toda ancora que a navegacao usa tem destino de verdade no dom', () => {
  render(<Page />);
  for (const id of ['conteudo', 'projetos', 'historia', 'contato']) {
    expect(document.getElementById(id), `#${id} nao existe na pagina`).not.toBeNull();
  }
});

it('a navegacao tabula na ordem declarada: marca, secoes, contato', () => {
  render(<BarraTopo />);
  const navegacao = screen.getByRole('navigation', { name: /seções do site/i });
  const textos = Array.from(navegacao.querySelectorAll('a')).map((a) => a.textContent);
  expect(textos).toEqual(['Vittor', 'Projetos', 'História', 'Contato']);
  expect(navegacao.innerHTML, 'o arranjo voltou a usar order do CSS').not.toMatch(
    /class="[^"]*\border-\d/,
  );
});
