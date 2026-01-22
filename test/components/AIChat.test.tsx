import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AIChat from '../../components/AIChat';
import * as geminiService from '../../services/geminiService';

vi.mock('../../services/geminiService', () => ({
  sendMessageToGemini: vi.fn(),
}));

describe('AIChat Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the chat button initially', () => {
    render(<AIChat />);
    expect(screen.getByText('Ask AI Sankho')).toBeInTheDocument();
  });

  it('opens the chat window when clicked', () => {
    render(<AIChat />);
    fireEvent.click(screen.getByText('Ask AI Sankho'));
    expect(screen.getByPlaceholderText('Ask about my productivity...')).toBeInTheDocument();
    expect(screen.getByText('Sankho AI')).toBeInTheDocument();
  });

  it('allows sending a message and displays AI response', async () => {
    vi.mocked(geminiService.sendMessageToGemini).mockResolvedValue('This is a test response');
    
    render(<AIChat />);
    fireEvent.click(screen.getByText('Ask AI Sankho'));
    
    const input = screen.getByPlaceholderText('Ask about my productivity...');
    fireEvent.change(input, { target: { value: 'How to study?' } });
    
    fireEvent.click(screen.getByLabelText('Send message'));
    
    expect(screen.getByText('How to study?')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('This is a test response')).toBeInTheDocument();
    });
  });

  it('displays loading state while waiting for AI response', async () => {
    let resolveResponse: (value: string) => void;
    const promise = new Promise<string>((resolve) => {
      resolveResponse = resolve;
    });
    vi.mocked(geminiService.sendMessageToGemini).mockReturnValue(promise);

    render(<AIChat />);
    fireEvent.click(screen.getByText('Ask AI Sankho'));
    
    const input = screen.getByPlaceholderText('Ask about my productivity...');
    fireEvent.change(input, { target: { value: 'How to study?' } });
    fireEvent.click(screen.getByLabelText('Send message'));

    expect(screen.getByText('Thinking...')).toBeInTheDocument();
    
    resolveResponse!('Response received');
    await waitFor(() => {
      expect(screen.queryByText('Thinking...')).not.toBeInTheDocument();
    });
  });
});
