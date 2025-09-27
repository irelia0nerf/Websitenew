import React, { useState } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import Modal from '../Modal';
import { aiEnginesData, ModalId } from '../../data/aiEngineData';
import { useLanguage } from '../LanguageContext';
import AiArchitectureFlow from './AiArchitectureFlow';
import AiEnginesCarousel from './AiEnginesCarousel';

const AiEngines: React.FC = () => {
  useScrollReveal();
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);

  const openModal = (modalId: ModalId) => {
    setActiveModal(modalId);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => setActiveModal(null), 300);
  };

  const getModalContent = (modalId: ModalId) => {
    const contentBlocks = t(`aiEngineModal.${modalId}.content`);

    if (!Array.isArray(contentBlocks)) {
      return <p>Content is loading or could not be found for this engine.</p>;
    }

    return (
      <div className="text-[var(--text-subtle)] space-y-4 text-sm md:text-base">
        {contentBlocks.map((block, index) => {
          switch (block.type) {
            case 'p':
              return (
                <p
                  key={index}
                  dangerouslySetInnerHTML={{ __html: block.text }}
                ></p>
              );
            case 'h4':
              return (
                <h4
                  key={index}
                  className="font-bold text-[var(--text-primary)] mt-6 mb-2 text-base md:text-lg"
                >
                  {block.text}
                </h4>
              );
            case 'ul':
              return (
                <ul key={index} className="list-disc list-inside space-y-2">
                  {block.items.map((item: string, i: number) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: item }}></li>
                  ))}
                </ul>
              );
            case 'code':
              return (
                <pre
                  key={index}
                  className="bg-black/50 p-4 rounded-lg text-xs text-[var(--text-primary)] font-mono overflow-x-auto my-4 whitespace-pre-wrap"
                >
                  <code>{block.text}</code>
                </pre>
              );
            case 'quote':
              return (
                <blockquote
                  key={index}
                  className="border-l-4 border-[var(--accent-secondary)] pl-4 py-2 bg-white/5 rounded-r-lg italic space-y-3"
                >
                  <p dangerouslySetInnerHTML={{ __html: block.text }}></p>
                  {block.text2 && (
                    <p dangerouslySetInnerHTML={{ __html: block.text2 }}></p>
                  )}
                </blockquote>
              );
            default:
              return null;
          }
        })}
      </div>
    );
  };

  return (
    <section
      id="motores-ia"
      className="section-container bg-[var(--background-secondary)] py-20 md:py-32 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 scroll-reveal">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent-primary)] mb-4">
            {t('aiEngines.supertitle')}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
            {t('aiEngines.title')}
          </h3>
          <p
            className="max-w-3xl mx-auto text-lg text-[var(--text-subtle)] mt-4"
            dangerouslySetInnerHTML={{ __html: t('aiEngines.subtitle') }}
          />
        </div>

        <AiArchitectureFlow />

        <div className="text-center mt-20 md:mt-32 mb-16 scroll-reveal">
          <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">
            {t('aiEngines.coreEngines.title')}
          </h3>
        </div>

        <AiEnginesCarousel engines={aiEnginesData} onEngineClick={openModal} />
      </div>

      {/* NEW SECTION: Resilience */}
      <div className="container mx-auto px-6 mt-20 md:mt-32">
        <div className="max-w-5xl mx-auto scroll-reveal">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tighter text-center mb-12">
            {t('aiEngines.resilience.title')}
          </h3>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="scroll-reveal" style={{ transitionDelay: '0.1s' }}>
              <h4 className="font-bold text-xl text-[var(--text-primary)] mb-3">
                {t('aiEngines.resilience.techIndependence.title')}
              </h4>
              <p className="text-[var(--text-subtle)]">
                {t('aiEngines.resilience.techIndependence.text')}
              </p>
            </div>
            <div className="scroll-reveal" style={{ transitionDelay: '0.2s' }}>
              <h4 className="font-bold text-xl text-[var(--text-primary)] mb-3">
                {t('aiEngines.resilience.fallback.title')}
              </h4>
              <p className="text-[var(--text-subtle)]">
                {t('aiEngines.resilience.fallback.text')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* NEW SECTION: Predictive */}
      <div className="container mx-auto px-6 mt-20 md:mt-24">
        <div className="max-w-3xl mx-auto text-center scroll-reveal">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">
            {t('aiEngines.predictive.title')}
          </h3>
          <p className="text-[var(--text-subtle)]">
            {t('aiEngines.predictive.text')}
          </p>
        </div>
      </div>

      {/* NEW SECTION: Conclusion */}
      <div className="container mx-auto px-6 mt-20 md:mt-24">
        <div className="max-w-3xl mx-auto text-center scroll-reveal border-t border-[var(--border-color)] pt-12">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">
            {t('aiEngines.conclusion.title')}
          </h3>
          <p className="text-[var(--text-subtle)] mb-6">
            {t('aiEngines.conclusion.p1')}
          </p>
          <p className="text-[var(--text-secondary)] text-lg">
            {t('aiEngines.conclusion.p2')}
          </p>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={activeModal ? t(`aiEngineModal.${activeModal}.title`) : ''}
      >
        {activeModal && getModalContent(activeModal)}
      </Modal>
    </section>
  );
};

export default AiEngines;
