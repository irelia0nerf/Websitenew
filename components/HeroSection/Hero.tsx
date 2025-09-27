import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../LanguageContext';
import { GcpIcon, NvidiaIcon } from '../icons/TechIcons';
import AnimatedCtaButton from './AnimatedCtaButton';

// --- Icons specific to this component ---

const FoundlabIcon: React.FC = () => (
  <div className="h-12 w-12 mx-auto flex items-center justify-center text-4xl">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-10 w-10"
      viewBox="0 0 100 100"
    >
      <defs>
        <linearGradient
          id="hero-foundlab-grad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="var(--accent-primary)" />
          <stop offset="100%" stopColor="var(--accent-secondary)" />
        </linearGradient>
      </defs>
      <path
        d="M50 5 L93.3 27.5 V 72.5 L50 95 L6.7 72.5 V 27.5 Z"
        fill="none"
        stroke="url(#hero-foundlab-grad)"
        strokeWidth="6"
      />
      <text
        x="50%"
        y="55%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="50"
        fontWeight="700"
        fill="url(#hero-foundlab-grad)"
      >
        F
      </text>
    </svg>
  </div>
);

const TrustedByInstitutionsIcon: React.FC = () => (
  <div className="h-12 w-12 mx-auto flex items-center justify-center text-4xl">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-10 w-10 gradient-text"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z"
      />
    </svg>
  </div>
);

const poweredByItems = [
  { key: 'foundlab', Icon: FoundlabIcon },
  { key: 'gcp', Icon: GcpIcon },
  { key: 'nvidia', Icon: NvidiaIcon },
  { key: 'trustedBy', Icon: TrustedByInstitutionsIcon },
];

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState({
    logo: false,
    title: false,
    subtitle: false,
    pillars: false,
    cta: false,
  });

  // Effect for initial entrance animations
  useEffect(() => {
    const timers = [
      setTimeout(() => setIsVisible((p) => ({ ...p, logo: true })), 100),
      setTimeout(() => setIsVisible((p) => ({ ...p, title: true })), 400),
      setTimeout(() => setIsVisible((p) => ({ ...p, subtitle: true })), 600),
      setTimeout(() => setIsVisible((p) => ({ ...p, pillars: true })), 900),
      setTimeout(() => setIsVisible((p) => ({ ...p, cta: true })), 1200), // Shortened delay for snappier feel
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  // Effect for parallax background on scroll
  useEffect(() => {
    const handleScroll = () => {
      const offsetY = window.pageYOffset;
      if (parallaxRef.current) {
        // The multiplier (0.3) controls the speed of the parallax effect.
        parallaxRef.current.style.transform = `translateY(${offsetY * 0.3}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 pt-24 pb-12 overflow-hidden"
    >
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 30%, var(--accent-primary-alpha) 0%, transparent 40%), radial-gradient(circle at 20% 70%, var(--accent-secondary-alpha) 0%, transparent 30%), radial-gradient(circle at 80% 60%, var(--accent-primary-alpha) 0%, transparent 30%)`,
        }}
      ></div>

      <div
        className={`transition-all duration-1000 ease-out ${isVisible.logo ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-24 w-24 mx-auto mb-8"
          viewBox="0 0 100 100"
        >
          <path
            d="M50 5 L93.3 27.5 V 72.5 L50 95 L6.7 72.5 V 27.5 Z"
            fill="none"
            stroke="url(#hero-foundlab-grad)"
            strokeWidth="4"
          />
        </svg>
      </div>

      <h1
        className={`text-6xl md:text-8xl font-black tracking-tighter uppercase font-family-prata transition-all duration-1000 ease-out ${isVisible.title ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ fontFamily: "'Prata', serif" }}
      >
        {t('hero.title')}
      </h1>

      <p
        className={`max-w-3xl mx-auto mt-4 md:text-xl text-[var(--text-secondary)] transition-all duration-1000 ease-out ${isVisible.subtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        style={{ transitionDelay: '200ms' }}
      >
        {t('hero.subtitle')}
      </p>

      <div className="mt-12 mb-12 min-h-[112px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 max-w-4xl mx-auto">
          {poweredByItems.map((item, index) => (
            <div
              key={item.key}
              className={`flex flex-col items-center text-center transition-all duration-500 ease-out ${isVisible.pillars ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <item.Icon />
              <p className="text-xs text-[var(--text-subtle)] mt-2">
                {t(`hero.poweredBy.${item.key}`)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isVisible.cta ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4'}`}
      >
        <AnimatedCtaButton />
      </div>
    </section>
  );
};

export default Hero;
