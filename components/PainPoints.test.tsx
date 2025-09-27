import { render, screen, act } from '@testing-library/react';
import PainPoints from './PainPoints';
import { LanguageProvider } from './LanguageContext';
import ptTranslations from '../locales/pt/translation.json';
import enTranslations from '../locales/en/translation.json';

// Mock do IntersectionObserver, usado pelo hook useScrollReveal
beforeEach(() => {
  const mockIntersectionObserver = vi.fn();
  mockIntersectionObserver.mockReturnValue({
    observe: () => null,
    unobserve: () => null,
    disconnect: () => null,
  });
  window.IntersectionObserver = mockIntersectionObserver;

  vi.spyOn(window, 'fetch').mockImplementation((url) => {
    if (url === '/locales/pt/translation.json') {
      return Promise.resolve(new Response(JSON.stringify(ptTranslations)));
    }
    if (url === '/locales/en/translation.json') {
      return Promise.resolve(new Response(JSON.stringify(enTranslations)));
    }
    return Promise.reject(new Error('not found'));
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('PainPoints Component', () => {
  it('should render the main title', async () => {
    await act(async () => {
      render(
        <LanguageProvider initialLanguage='pt'>
          <PainPoints />
        </LanguageProvider>
      );
    });

    // Procura por um elemento de cabeçalho que contenha o texto
    const titleElement = screen.getByRole('heading', {
      name: /Os Dilemas Centrais da Confiança no Setor Financeiro/i,
    });
    
    expect(titleElement).toBeInTheDocument();
  });
});