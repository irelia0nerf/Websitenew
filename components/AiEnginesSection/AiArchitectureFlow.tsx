import React from 'react';
import { useLanguage } from '../LanguageContext';
import { aiEnginesData } from '../../data/aiEngineData';
import FlowNode from './FlowNode';
import { InputIcon, GeminiIcon, OutputIcon } from './icons';
import styles from './AiEngines.module.css';

const AiArchitectureFlow: React.FC = () => {
  const { t } = useLanguage();
  const coreEngines = aiEnginesData;

  return (
    <div className="my-20 md:my-32">
      <div
        className="text-center mb-16 scroll-reveal"
        style={{ transitionDelay: '0s' }}
      >
        <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">
          {t('aiEngines.architecture.title')}
        </h3>
        <p className="max-w-3xl mx-auto text-lg text-[var(--text-subtle)] mt-4">
          {t('aiEngines.architecture.subtitle')}
        </p>
      </div>

      {/* Desktop Architecture */}
      <div className="hidden md:block relative h-[450px]">
        <svg
          width="100%"
          height="100%"
          className="absolute top-0 left-0"
          style={{ pointerEvents: 'none' }}
        >
          <defs>
            <linearGradient
              id="flowGradientPath"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop
                offset="0%"
                stopColor="var(--accent-primary)"
                stopOpacity="0.8"
              />
              <stop
                offset="100%"
                stopColor="var(--accent-secondary)"
                stopOpacity="0.8"
              />
            </linearGradient>
          </defs>
          <path
            d="M 12.5% 150 C 25% 150, 30% 150, 40% 225"
            stroke="url(#flowGradientPath)"
            strokeWidth="2"
            fill="none"
            strokeOpacity="0.3"
            className={styles.flowPath}
          />
          <path
            d="M 60% 225 C 70% 150, 75% 150, 87.5% 150"
            stroke="url(#flowGradientPath)"
            strokeWidth="2"
            fill="none"
            strokeOpacity="0.3"
            className={styles.flowPath}
          />
          <path
            d="M 50% 300 C 40% 350, 35% 420, 30% 450"
            stroke="url(#flowGradientPath)"
            strokeWidth="1.5"
            fill="none"
            strokeOpacity="0.2"
            className={styles.flowPath}
          />
          <path
            d="M 50% 300 C 50% 350, 50% 420, 50% 450"
            stroke="url(#flowGradientPath)"
            strokeWidth="1.5"
            fill="none"
            strokeOpacity="0.2"
            className={styles.flowPath}
          />
          <path
            d="M 50% 300 C 60% 350, 65% 420, 70% 450"
            stroke="url(#flowGradientPath)"
            strokeWidth="1.5"
            fill="none"
            strokeOpacity="0.2"
            className={styles.flowPath}
          />
        </svg>

        <div className="absolute top-[150px] left-[12.5%] -translate-x-1/2 -translate-y-1/2 w-1/4 max-w-[250px]">
          <FlowNode
            icon={<InputIcon />}
            title={t('aiEngines.architecture.nodes.input.title')}
            description={t('aiEngines.architecture.nodes.input.description')}
            delay="0.1s"
          />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 max-w-[320px]">
          <div
            className={`${styles.architectureNode} glass-effect p-6 rounded-2xl border border-[var(--glass-border)] scroll-reveal`}
            style={{ animationDelay: '0.3s, 0.2s' }}
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center text-[var(--accent-primary)]">
                <GeminiIcon />
              </div>
              <h4 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                {t('aiEngines.architecture.nodes.gemini.title')}
              </h4>
              <p className="text-[var(--text-subtle)] text-sm mb-4">
                {t('aiEngines.architecture.nodes.gemini.description')}
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--glass-border)]">
              <h5 className="text-center font-semibold text-sm text-[var(--text-primary)] mb-3">
                {t('aiEngines.architecture.nodes.engines.title')}
              </h5>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {coreEngines.slice(0, 3).map((engine) => (
                  <a
                    href={`#engine-${engine.id}`}
                    key={engine.id}
                    className={`${styles.engineLink} text-xs text-center text-[var(--text-subtle)] p-1 rounded`}
                  >
                    {t(`aiEngineModal.${engine.id}.title`)}
                  </a>
                ))}
                <div
                  className={`${styles.engineLink} text-xs text-center text-[var(--text-subtle)] p-1 rounded opacity-75`}
                >
                  ...and more
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-[150px] right-[12.5%] translate-x-1/2 -translate-y-1/2 w-1/4 max-w-[250px]">
          <FlowNode
            icon={<OutputIcon />}
            title={t('aiEngines.architecture.nodes.output.title')}
            description={t('aiEngines.architecture.nodes.output.description')}
            delay="0.5s"
          />
        </div>
      </div>

      {/* Mobile Architecture */}
      <div className="md:hidden flex flex-col items-center space-y-8">
        <FlowNode
          icon={<InputIcon />}
          title={t('aiEngines.architecture.nodes.input.title')}
          description={t('aiEngines.architecture.nodes.input.description')}
          delay="0.1s"
          className="w-full max-w-md"
        />
        <div className="h-16 w-1 rounded-full bg-gradient-to-b from-[var(--accent-primary)] to-[var(--accent-secondary)] opacity-50"></div>
        <div
          className={`w-full max-w-md ${styles.architectureNode} glass-effect p-6 rounded-2xl border border-[var(--glass-border)] scroll-reveal`}
          style={{ animationDelay: '0.3s, 0.2s' }}
        >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center text-[var(--accent-primary)]">
              <GeminiIcon />
            </div>
            <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">
              {t('aiEngines.architecture.nodes.gemini.title')}
            </h4>
            <p className="text-[var(--text-subtle)] text-sm mb-4">
              {t('aiEngines.architecture.nodes.gemini.description')}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--glass-border)]">
            <h5 className="text-center font-semibold text-sm text-[var(--text-primary)] mb-3">
              {t('aiEngines.architecture.nodes.engines.title')}
            </h5>
            <div className="flex flex-col space-y-2">
              {coreEngines.map((engine) => (
                <a
                  href={`#engine-${engine.id}`}
                  key={engine.id}
                  className={`${styles.engineLink} text-sm text-center text-[var(--text-subtle)] p-1 rounded`}
                >
                  {t(`aiEngineModal.${engine.id}.title`)}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="h-16 w-1 rounded-full bg-gradient-to-b from-[var(--accent-primary)] to-[var(--accent-secondary)] opacity-50"></div>
        <FlowNode
          icon={<OutputIcon />}
          title={t('aiEngines.architecture.nodes.output.title')}
          description={t('aiEngines.architecture.nodes.output.description')}
          delay="0.5s"
          className="w-full max-w-md"
        />
      </div>
    </div>
  );
};

export default AiArchitectureFlow;
