import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Tools from '../../components/Tools';
import { TOOLS } from '../../constants';

describe('Tools Component', () => {
  it('renders "The Toolkit" heading', () => {
    render(<Tools />);
    expect(screen.getByText('The Toolkit')).toBeInTheDocument();
  });

  it('renders all tool categories', () => {
    render(<Tools />);
    TOOLS.forEach(category => {
      expect(screen.getByText(category.category)).toBeInTheDocument();
    });
  });

  it('renders tool items', () => {
    render(<Tools />);
    TOOLS.forEach(category => {
      category.items.forEach(item => {
        expect(screen.getByText(item)).toBeInTheDocument();
      });
    });
  });
});
