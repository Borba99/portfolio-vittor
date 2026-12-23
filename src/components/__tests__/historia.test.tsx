import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Historia } from '@/components/Historia';
import { LinhaDoTempo } from '@/components/LinhaDoTempo';
import { HISTORIA, LINHA_DO_TEMPO } from '@/conteudo/historia';

/**
 * A secao de historia: a faixa preta entre os projetos e o contato.
 *
 * O ponto que estes testes guardam nao e o desenho, e o fato: a linha do
 * tempo vem do dado, nunca de ano escrito a mao em JSX, e a secao nao finge
 * ter uma foto que ainda nao existe.
 */

describe('a linha do tempo', () => {
  it('a linha do tempo começa em 2024 e termina em 2026', () => {
    render(<LinhaDoTempo />);
    expect(screen.getByText('2024')).toBeInTheDocument();
    expect(screen.getAllByText(/2026/).length).toBeGreaterThan(0);
  });

  it('mostra as cinco entradas do dado, nenhuma a mais nem a menos', () => {
    const { container } = render(<LinhaDoTempo />);
    expect(container.querySelectorAll('li')).toHaveLength(LINHA_DO_TEMPO.length);
    for (const { o_que } of LINHA_DO_TEMPO) {
      expect(screen.getByText(o_que)).toBeInTheDocument();
    }
  });
});

describe('a seção de história', () => {
  it('carrega o id que a navegação do topo procura', () => {
    const { container } = render(<Historia />);
    expect(container.querySelector('section')).toHaveAttribute('id', 'historia');
  });

  it('a seção guarda o lugar da foto sem mostrar moldura vazia', () => {
    const { container } = render(<Historia />);
    expect(container.querySelector('[data-foto]')).toBeNull();
  });

  it('mostra a frase grande e os três parágrafos da história', () => {
    render(<Historia />);
    expect(screen.getByText(HISTORIA.frase)).toBeInTheDocument();
    for (const paragrafo of HISTORIA.paragrafos) {
      expect(screen.getByText(paragrafo)).toBeInTheDocument();
    }
  });

  it('não escreve travessão em lugar nenhum', () => {
    const { container } = render(<Historia />);
    expect(container.textContent).not.toMatch(/[—–]/);
  });
});
