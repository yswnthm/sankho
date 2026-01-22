import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Analytics from '../../components/Analytics';

// Mock recharts because ResponsiveContainer needs a DOM size which jsdom doesn't provide well
vi.mock('recharts', async () => {
  const OriginalModule = await vi.importActual('recharts') as any;
  return {
    ...OriginalModule,
    ResponsiveContainer: ({ children }: any) => (
      <div style={{ width: '800px', height: '400px' }}>{children}</div>
    ),
  };
});

describe('Analytics Component', () => {
  it('renders heading and description', () => {
    render(<Analytics />);
    expect(screen.getByText('The Consistency Compounding')).toBeInTheDocument();
    expect(screen.getByText(/Success isn't an overnight phenomenon/i)).toBeInTheDocument();
  });

  it('renders stat cards', () => {
    render(<Analytics />);
    expect(screen.getByText('14+')).toBeInTheDocument();
    expect(screen.getByText('Peak Daily Study Hours')).toBeInTheDocument();
    expect(screen.getByText('100k+')).toBeInTheDocument();
    expect(screen.getByText('Community Strong')).toBeInTheDocument();
  });

  it('renders the chart container', () => {
    render(<Analytics />);
    expect(screen.getByText('Deep Work Hours (Monthly)')).toBeInTheDocument();
  });
});
