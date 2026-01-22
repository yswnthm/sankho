import { describe, it, expect, vi, beforeEach } from 'vitest';
import { sendMessageToGemini } from '../../services/geminiService';

const mockGenerateContent = vi.fn();

vi.mock('@google/genai', () => {
  return {
    GoogleGenAI: function() {
      return {
        getGenerativeModel: vi.fn().mockReturnValue({
          generateContent: mockGenerateContent,
        }),
      };
    },
  };
});

describe('geminiService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.GEMINI_API_KEY = 'test-api-key';
  });

  it('successfully sends a message and returns text', async () => {
    mockGenerateContent.mockResolvedValue({
      response: {
        text: () => 'Hello from AI Sankho!',
      }
    });

    const response = await sendMessageToGemini('Hi');
    expect(response).toBe('Hello from AI Sankho!');
    expect(mockGenerateContent).toHaveBeenCalledWith('Hi');
  });

  it('returns a fallback message when generateContent fails', async () => {
    mockGenerateContent.mockRejectedValue(new Error('API Error'));

    const response = await sendMessageToGemini('Hi');
    expect(response).toContain("trouble connecting to my creative brain");
  });

  it('returns a specific message when response text is empty', async () => {
    mockGenerateContent.mockResolvedValue({
      response: {
        text: () => '',
      }
    });

    const response = await sendMessageToGemini('Hi');
    expect(response).toBe("I'm reflecting on that right now. Could you ask again?");
  });
});