import { render, screen } from '@testing-library/react';
import { it, expect } from 'vitest';
import Page from '../page';

it('a home mostra o nome do Vittor', () => {
  render(<Page />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/software que roda/i);
});
