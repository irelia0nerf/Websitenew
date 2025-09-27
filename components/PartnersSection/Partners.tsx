import React, { useState, useEffect } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import { GcpIcon, NvidiaIcon } from '../icons/TechIcons';
import { useLanguage } from '../LanguageContext';
import {
  GovernanceIcon,
  ValidationIcon,
  ElitteCapitalIcon,
  SaLawIcon,
} from './icons';
import styles from './Partners.module.css';

const Partners: React.FC = () => {
  useScrollReveal();
  const { t } = useLanguage();
  const [isMotionReduced, setIsMotionReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsMotionReduced(mediaQuery.matches);
    const handleChange = () => setIsMotionReduced(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const partnerList = [
    { key: 'gcp', icon: <GcpIcon />, name: t('partners.partners.gcp') },
    {
      key: 'nvidia',
      icon: <NvidiaIcon />,
      name: t('partners.partners.nvidia'),
    },
    {
      key: 'governance',
      icon: <GovernanceIcon />,
      name: t('partners.partners.governance'),
    },
    {
      key: 'validation',
      icon: <ValidationIcon />,
      name: t('partners.partners.validation'),
    },
    {
      key: 'elitteCapital',
      icon: <ElitteCapitalIcon />,
      name: t('partners.partners.elitteCapital'),
    },
    { key: 'saLaw', icon: <SaLawIcon />, name: t('partners.partners.saLaw') },
  ];

  const MarqueeContent: React.FC = () => (
    <>
      {partnerList.map((partner) => (
        <div
          key={partner.key}
          className="flex-shrink-0 mx-10 w-40 text-center opacity-70 group-hover:opacity-50 hover:!opacity-100 transition-all duration-300 transform hover:!scale-105"
        >
          {partner.icon}
          <p className="text-xs font-semibold mt-2">{partner.name}</p>
        </div>
      ))}
    </>
  );

  return (
    <section
      id="parcerias"
      className="section-container py-20 md:py-32 bg-[var(--background-secondary)]"
    >
      <div className="container mx-auto px-6 text-center scroll-reveal">
        <h3 className="text-2xl font-bold tracking-tighter mb-16">
          {t('partners.title')}
        </h3>

        {isMotionReduced ? (
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8">
            {partnerList.map((partner) => (
              <div
                key={partner.key}
                className="text-center opacity-70 hover:opacity-100 transition-opacity"
              >
                {partner.icon}
                <p className="text-xs font-semibold mt-2">{partner.name}</p>
              </div>
            ))}
          </div>
        ) : (
          <div
            className={`relative w-full overflow-hidden ${styles.marqueeContainer} group`}
          >
            <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-[var(--background-secondary)] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[var(--background-secondary)] to-transparent z-10 pointer-events-none"></div>
            <div className="flex">
              <div className={styles.marqueeContent}>
                <MarqueeContent />
              </div>
              <div className={styles.marqueeContent} aria-hidden="true">
                <MarqueeContent />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Partners;
