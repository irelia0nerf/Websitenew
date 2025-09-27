import React from 'react';
import { useLoading } from './LoadingContext';
import styles from './GlobalLoadingIndicator.module.css';

const GlobalLoadingIndicator: React.FC = () => {
  const { isLoading } = useLoading();

  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 h-1 z-[9998] transition-opacity duration-300 ease-in-out ${
          isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        role="progressbar"
        aria-busy={isLoading}
        aria-valuetext="Loading"
      >
        <div className={`h-full w-full ${styles.loadingBarInner}`} />
      </div>
    </>
  );
};

export default GlobalLoadingIndicator;
