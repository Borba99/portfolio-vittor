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
it('a navegacao tabula na ordem declarada: marca, secoes, contato', () => {
  render(<BarraTopo />);
  const navegacao = screen.getByRole('navigation', { name: /seções do site/i });
  const textos = Array.from(navegacao.querySelectorAll('a')).map((a) => a.textContent);
  // O WhatsApp entrou na ponta em 27/12/2026, quando o numero foi conferido.
  // Enquanto ele era nulo o link nem chegava a ser renderizado e esta lista
  // tinha quatro nomes. A ordem dos quatro primeiros nao mudou.
  expect(textos).toEqual(['Vittor', 'Projetos', 'História', 'Contato', 'WhatsApp']);
  expect(navegacao.innerHTML, 'o arranjo voltou a usar order do CSS').not.toMatch(
    /class="[^"]*\border-\d/,
  );
});

/**
 * Um link de navegacao que rola para um id que nao existe no DOM e um link
 * morto na frente de um recrutador. A primeira versao deste teste comparava
 * contra uma lista fixa (`['conteudo', 'projetos', 'historia', 'contato']`)
 * escrita em paralelo a `SECOES` de `BarraTopo.tsx`: se alguem trocasse a
 * ancora de uma secao (por exemplo `#historia` por `#nossa-historia`) sem
 * tocar no `id` correspondente, as duas listas continuavam concordando e o
 * teste ficava verde com um link morto no ar. Por isso os ids esperados aqui
 * saem do PROPRIO nav renderizado: le-se o `href` de cada ancora dentro da
 * navegacao "Seções do site" (a marca, que volta para `#topo`, e as tres
 * secoes), tira-se o `#`, e so entao confere-se que o destino existe.
 *
 * O `<main id="conteudo">` fica de fora dessa derivacao de proposito: nenhuma
 * ancora do nav aponta para `#conteudo` (e a landmark que da ao leitor de
 * tela o destino de "pular para o conteudo", nao um link visivel), entao ele
 * e conferido a parte, lendo o id de verdade do `main` renderizado.
 */
it('toda ancora que a navegacao usa tem destino de verdade no dom', () => {
  render(<Page />);

  expect(screen.getByRole('main').id).toBe('conteudo');

  const navegacao = screen.getByRole('navigation', { name: /seções do site/i });
  const hrefsInternos = Array.from(navegacao.querySelectorAll('a[href^="#"]')).map(
    (a) => a.getAttribute('href')!,
  );
  expect(hrefsInternos.length).toBeGreaterThan(0);
  for (const href of hrefsInternos) {
    const id = href.slice(1);
    expect(document.getElementById(id), `${href} nao tem destino no dom`).not.toBeNull();
  }
});
