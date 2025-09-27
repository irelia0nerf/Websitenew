import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../LanguageContext';
import { AiEngine, ModalId } from '../../data/aiEngineData';
import { FiChevronLeft, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import styles from './AiEngines.module.css';

const AiEnginesCarousel: React.FC<{
  engines: AiEngine[];
  onEngineClick: (id: ModalId) => void;
}> = ({ engines, onEngineClick }) => {
  const { t } = useLanguage();
  const [currIndex, setCurrIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const intervalRef = useRef<number | null>(null);
  const itemWidthRef = useRef(0);

  const move = useCallback(
    (index: number) => {
      const numItems = engines.length;
      let newIndex = index;
      if (index < 0) {
        newIndex = numItems - 1;
      } else if (index >= numItems) {
        newIndex = 0;
      }
      setCurrIndex(newIndex);
    },
    [engines.length]
  );

  const resetTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = window.setInterval(() => {
      setCurrIndex((prevIndex) => (prevIndex + 1) % engines.length);
    }, 5000);
  }, [engines.length]);

  const pauseTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, []);

  const resumeTimer = useCallback(() => {
    resetTimer();
  }, [resetTimer]);

  const handlePrev = () => {
    move(currIndex - 1);
    resetTimer();
  };

  const handleNext = () => {
    move(currIndex + 1);
    resetTimer();
  };

  useEffect(() => {
    const resize = () => {
      const itemMargin = 20;
      const newWidth = Math.max(window.innerWidth * 0.25, 280);
      const newHeight = Math.min(window.innerHeight * 0.4, 320);

      itemWidthRef.current = newWidth;

      itemsRef.current.forEach((item) => {
        if (item) {
          item.style.width = newWidth - itemMargin * 2 + 'px';
          item.style.height = newHeight + 'px';
        }
      });
    };

    window.addEventListener('resize', resize);
    resize();
    move(Math.floor(engines.length / 2));
    resetTimer();

    return () => {
      window.removeEventListener('resize', resize);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [engines.length, move, resetTimer]);

  useEffect(() => {
    const width = itemWidthRef.current;
    if (!sliderRef.current || width === 0) return;

    const scrollPos = -currIndex * width + window.innerWidth / 2 - width / 2;
    sliderRef.current.style.transform = `translateX(${scrollPos}px)`;

    itemsRef.current.forEach((item, i) => {
      if (!item) return;
      const box = item.querySelector(
        `.${styles.item3dFrame}`
      ) as HTMLDivElement | null;
      if (!box) return;

      if (i === currIndex) {
        item.classList.add(styles.carouselSliderItemActive);
        box.style.transform = 'perspective(1200px) rotateY(0deg) scale(1.25)';
      } else {
        item.classList.remove(styles.carouselSliderItemActive);
        const angle = i < currIndex ? 45 : -45;
        const zTranslate =
          i === currIndex - 1 || i === currIndex + 1 ? -50 : -100;
        box.style.transform = `perspective(1200px) rotateY(${angle}deg) translateZ(${zTranslate}px)`;
      }
    });
  }, [currIndex, engines.length]);

  return (
    <div
      className={`${styles.carousel} scroll-reveal`}
      onMouseEnter={pauseTimer}
      onMouseLeave={resumeTimer}
    >
      <div className={styles.carouselBody}>
        <div ref={sliderRef} className={styles.carouselSlider}>
          {engines.map((engine, index) => (
            <div
              key={engine.id}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className={`${styles.carouselSliderItem} group`}
              onClick={() => {
                if (index === currIndex) onEngineClick(engine.id);
              }}
              onKeyDown={(e) => {
                if (index === currIndex && (e.key === 'Enter' || e.key === ' '))
                  onEngineClick(engine.id);
              }}
              role={index === currIndex ? 'button' : undefined}
              tabIndex={index === currIndex ? 0 : -1}
              aria-label={
                index === currIndex
                  ? `Saiba mais sobre ${t(`aiEngineModal.${engine.id}.title`)}`
                  : undefined
              }
            >
              <div className={styles.item3dFrame}>
                <div
                  className={`${styles.item3dFrameBox} ${styles.item3dFrameBoxFront} flex flex-col p-8`}
                >
                  <div className="text-center">
                    <div className={styles.engineIcon}>
                      <engine.icon />
                    </div>
                    <h4 className="text-xl">
                      {t(`aiEngineModal.${engine.id}.title`)}
                    </h4>
                    <p className="text-sm leading-relaxed">
                      {t(engine.shortDescriptionKey)}
                    </p>
                  </div>
                  <div
                    className={`${styles.activeCardPromptWrapper} mt-auto pt-6 text-center`}
                  >
                    <div
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-full bg-[var(--accent-secondary-alpha)] text-[var(--accent-secondary)] border border-transparent transition-transform group-hover:scale-105"
                      aria-hidden="true"
                    >
                      {t('aiEngineCarousel.clickToLearnMore')}
                      <FiArrowRight />
                    </div>
                  </div>
                </div>
                <div
                  className={`${styles.item3dFrameBox} ${styles.item3dFrameBoxLeft}`}
                ></div>
                <div
                  className={`${styles.item3dFrameBox} ${styles.item3dFrameBoxRight}`}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.carouselNav}>
        <button onClick={handlePrev} aria-label="Previous engine">
          <FiChevronLeft />
        </button>
        <button onClick={handleNext} aria-label="Next engine">
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
};

export default AiEnginesCarousel;
