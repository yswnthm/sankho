import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import About from '../../components/About';
import { BIO_TEXT, MISSION_STATEMENT } from '../../constants';

describe('About Component', () => {
  it('renders "The Journey" section', () => {
    render(<About />);
    expect(screen.getByText('The Journey')).toBeInTheDocument();
  });

  it('renders bio text', () => {
    render(<About />);
    expect(screen.getByText(/My journey began with a simple camera/i)).toBeInTheDocument();
  });

  it('renders Mission Statement', () => {
    render(<About />);
    expect(screen.getByText('Mission Statement')).toBeInTheDocument();
  });

  it('renders mission list items', () => {
    render(<About />);
    MISSION_STATEMENT.forEach(item => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });
});
