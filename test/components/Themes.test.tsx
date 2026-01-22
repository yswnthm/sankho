import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Themes from '../../components/Themes';
import { THEMES } from '../../constants';

describe('Themes Component', () => {
  it('renders "Core Themes" heading', () => {
    render(<Themes />);
    expect(screen.getByText('Core Themes')).toBeInTheDocument();
  });

  it('renders all theme titles', () => {
    render(<Themes />);
    THEMES.forEach(theme => {
      expect(screen.getByText(theme.title)).toBeInTheDocument();
    });
  });

  it('renders all theme descriptions', () => {
    render(<Themes />);
    THEMES.forEach(theme => {
      expect(screen.getByText(theme.description)).toBeInTheDocument();
    });
  });
});
