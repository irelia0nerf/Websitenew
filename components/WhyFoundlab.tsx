import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { useLanguage } from './LanguageContext';
import Accordion from './Accordion';

const WhyFoundlab: React.FC = () => {
  useScrollReveal();
  const { t } = useLanguage();

  const accordionItems = [
    {
      title: t('whyFoundlab.cards.privacy.title'),
      children: t('whyFoundlab.cards.privacy.text'),
    },
    {
      title: t('whyFoundlab.cards.resilience.title'),
      children: t('whyFoundlab.cards.resilience.text'),
    },
    {
      title: t('whyFoundlab.cards.auditability.title'),
      children: t('whyFoundlab.cards.auditability.text'),
    },
  ];

  return (
    <section
      id="porque-foundlab"
      className="section-container py-20 md:py-32 bg-[var(--background-secondary)]"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent-primary)] mb-4 scroll-reveal">
            {t('whyFoundlab.supertitle')}
          </h2>
          <h3
            className="text-3xl md:text-5xl font-bold tracking-tighter scroll-reveal"
            style={{ transitionDelay: '0.1s' }}
          >
            {t('whyFoundlab.title')}
          </h3>
        </div>

        <div
          className="max-w-4xl mx-auto mb-16 text-center scroll-reveal"
          style={{ transitionDelay: '0.2s' }}
        >
          <div className="glass-effect p-6 rounded-2xl border border-[var(--accent-secondary)] shadow-[0_0_25px_var(--accent-secondary-shadow)]">
            <h4 className="font-bold text-lg mb-2 text-[var(--text-primary)]">
              {t('whyFoundlab.pillar.title')}
            </h4>
            <p className="text-[var(--text-subtle)]">
              {t('whyFoundlab.pillar.text')}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="scroll-reveal" style={{ transitionDelay: '0.3s' }}>
            <h4 className="text-2xl font-bold mb-4">
              {t('whyFoundlab.vision.title')}
            </h4>
            <p className="text-[var(--text-subtle)] mb-6 text-justify">
              {t('whyFoundlab.vision.text')}
            </p>
            <h4 className="text-2xl font-bold mb-4">
              {t('whyFoundlab.philosophy.title')}
            </h4>
            <p className="text-[var(--text-subtle)] text-justify">
              {t('whyFoundlab.philosophy.text')}
            </p>
          </div>
          <div className="scroll-reveal" style={{ transitionDelay: '0.4s' }}>
            <Accordion items={accordionItems} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyFoundlab;
