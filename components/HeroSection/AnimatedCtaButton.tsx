import React from 'react';
import { useLanguage } from '../LanguageContext';

const AnimatedCtaButton: React.FC = () => {
  const { t } = useLanguage();
  const text = t('hero.cta');
  return (
    <a
      href="#solucoes"
      className="group relative inline-block text-lg font-semibold tracking-wide py-4 px-10 rounded-full overflow-hidden
         bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-black
         transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[var(--accent-secondary-shadow)]"
    >
      <span className="relative z-10 flex" aria-hidden="true">
        {text.split('').map((char: string, i: number) => (
          <span
            key={i}
            className="inline-block transition-transform duration-300 ease-in-out group-hover:-translate-y-full"
            style={{ transitionDelay: `${i * 0.03}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
      <span className="absolute inset-0 z-10 flex" aria-hidden="true">
        {text.split('').map((char: string, i: number) => (
          <span
            key={i}
            className="inline-block transition-transform duration-300 ease-in-out translate-y-full group-hover:translate-y-0"
            style={{ transitionDelay: `${i * 0.03}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </a>
  );
};

export default AnimatedCtaButton;
