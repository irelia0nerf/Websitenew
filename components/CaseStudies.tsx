import React, { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import Modal from './Modal';
import { useLanguage } from './LanguageContext';
import {
  caseStudiesData,
  CaseStudy,
  CaseStudyId,
} from '../data/caseStudiesData';

const CaseStudyCard: React.FC<{
  title: string;
  description: string;
  delay?: string;
  onClick: () => void;
}> = React.memo(({ title, description, delay = '0s', onClick }) => {
  const cardClasses =
    'case-study-card glass-effect rounded-2xl p-8 scroll-reveal cursor-pointer hover:border-[var(--accent-secondary)] transition-all duration-300 transform hover:-translate-y-1';

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      onClick();
    }
  };

  return (
    <div
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={'button'}
      tabIndex={0}
      className={cardClasses}
      style={{ transitionDelay: delay }}
    >
      <div className="w-12 h-12 mb-4 bg-gradient-to-br from-[#00A8FF]/20 to-[#00FFD1]/20 rounded-lg flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 gradient-text"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      </div>
      <h4 className="text-xl font-bold mb-2">{title}</h4>
      <p className="text-[var(--text-subtle)] text-base">{description}</p>
    </div>
  );
});

const CaseStudies: React.FC = () => {
  useScrollReveal();
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(
    null
  );

  const openModal = (caseStudy: CaseStudy) => {
    setActiveCaseStudy(caseStudy);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => setActiveCaseStudy(null), 300);
  };

  const getModalContent = (studyId: CaseStudyId) => {
    const baseKey = `caseStudies.${studyId}.modalContent`;
    return (
      <>
        <p className="text-[var(--text-subtle)] mb-6">{t(`${baseKey}.p1`)}</p>
        <h4 className="font-bold text-[var(--text-primary)] mb-2">
          {t(`${baseKey}.h4_1`)}
        </h4>
        <ul className="list-disc list-inside text-[var(--text-subtle)] space-y-2 mb-6">
          <li dangerouslySetInnerHTML={{ __html: t(`${baseKey}.li1`) }}></li>
          <li dangerouslySetInnerHTML={{ __html: t(`${baseKey}.li2`) }}></li>
          <li dangerouslySetInnerHTML={{ __html: t(`${baseKey}.li3`) }}></li>
          <li dangerouslySetInnerHTML={{ __html: t(`${baseKey}.li4`) }}></li>
        </ul>
        <h4 className="font-bold text-[var(--text-primary)] mb-2">
          {t(`${baseKey}.h4_2`)}
        </h4>
        <blockquote className="border-l-4 border-teal-500 pl-4 py-2 mt-2 bg-white/5 rounded-r-lg text-[var(--text-secondary)] italic">
          <p dangerouslySetInnerHTML={{ __html: t(`${baseKey}.quote`) }}></p>
        </blockquote>
      </>
    );
  };

  return (
    <>
      <section
        id="casos-de-uso"
        className="section-container bg-[var(--background-secondary)] py-20 md:py-32"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 scroll-reveal">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent-primary)] mb-4">
              {t('caseStudies.supertitle')}
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">
              {t('caseStudies.title')}
            </h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {caseStudiesData.map((study) => (
              <CaseStudyCard
                key={study.id}
                title={t(`caseStudies.${study.id}.cardTitle`)}
                description={t(`caseStudies.${study.id}.cardDescription`)}
                delay={study.delay}
                onClick={() => openModal(study)}
              />
            ))}
          </div>
        </div>
      </section>
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={
          activeCaseStudy
            ? t(`caseStudies.${activeCaseStudy.id}.modalTitle`)
            : ''
        }
      >
        {activeCaseStudy && getModalContent(activeCaseStudy.id)}
      </Modal>
    </>
  );
};

export default CaseStudies;
