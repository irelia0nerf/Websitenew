import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { useLanguage } from './LanguageContext';
import useCountUp from '../hooks/useCountUp';
import { FiTarget, FiDollarSign, FiZap, FiShield } from 'react-icons/fi';

interface StatCardProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  description: string;
  delay: string;
  unit?: string;
  prefix?: string;
  decimals?: number;
}

const StatCard: React.FC<StatCardProps> = React.memo(
  ({
    icon,
    value,
    label,
    description,
    delay,
    unit = '',
    prefix = '',
    decimals = 0,
  }) => {
    const { ref, count } = useCountUp(value);

    return (
      <div
        className="glass-effect p-8 rounded-2xl text-center scroll-reveal"
        style={{ transitionDelay: delay }}
      >
        <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[var(--accent-primary)]/10 to-[var(--accent-secondary)]/10 rounded-xl flex items-center justify-center text-4xl text-[var(--accent-secondary)]">
          {icon}
        </div>
        <h3 className="text-5xl font-bold gradient-text mb-2">
          <span ref={ref}>
            {prefix}
            {count.toFixed(decimals)}
            {unit}
          </span>
        </h3>
        <h4 className="font-semibold text-lg text-[var(--text-primary)] mb-2">
          {label}
        </h4>
        <p className="text-sm text-[var(--text-subtle)]">{description}</p>
      </div>
    );
  }
);

const Results: React.FC = () => {
  useScrollReveal();
  const { t } = useLanguage();

  const stats = [
    {
      icon: <FiTarget />,
      value: 99.9,
      label: t('results.accuracy.label'),
      description: t('results.accuracy.description'),
      delay: '0s',
      unit: '%',
      decimals: 1,
    },
    {
      icon: <FiDollarSign />,
      value: 150,
      label: t('results.audited.label'),
      description: t('results.audited.description'),
      delay: '0.15s',
      unit: 'M',
      prefix: '+$',
    },
    {
      icon: <FiZap />,
      value: 95,
      label: t('results.reduction.label'),
      description: t('results.reduction.description'),
      delay: '0.3s',
      unit: '%',
    },
    {
      icon: <FiShield />, // The corrected icon
      value: 100,
      label: t('results.defensibility.label'),
      description: t('results.defensibility.description'),
      delay: '0.45s',
      unit: '%',
    },
  ];

  return (
    <section
      id="results"
      className="section-container container mx-auto px-6 py-20 md:py-32"
    >
      <div className="text-center mb-16 scroll-reveal">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent-primary)] mb-4">
          {t('results.supertitle')}
        </h2>
        <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">
          {t('results.title')}
        </h3>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
};

export default Results;
