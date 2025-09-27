import React, { Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/HeroSection/Hero';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import AnimatedBackground from './components/AnimatedBackground';
import { ThemeProvider } from './components/ThemeContext';
import { LanguageProvider } from './components/LanguageContext';
import useScrollReveal from './hooks/useScrollReveal';
import { LoadingProvider } from './components/LoadingContext';
import GlobalLoadingIndicator from './components/GlobalLoadingIndicator';

import ErrorBoundary from './components/ErrorBoundary';

// Use React.lazy to import sections that are not immediately visible
const PainPoints = React.lazy(() => import('./components/PainPoints'));
const CustomerJourney = React.lazy(
  () => import('./components/CustomerJourney')
);
const WhyFoundlab = React.lazy(() => import('./components/WhyFoundlab'));
const AiTrust = React.lazy(() => import('./components/AiTrust'));
const PerformanceChart = React.lazy(
  () => import('./components/PerformanceChart')
);
const Results = React.lazy(() => import('./components/Results'));
const AiEngines = React.lazy(
  () => import('./components/AiEnginesSection/AiEngines')
);
const CaseStudies = React.lazy(() => import('./components/CaseStudies'));
const VeritasProtocolDemo = React.lazy(
  () => import('./components/VeritasProtocolDemo')
);
const Technology = React.lazy(
  () => import('./components/TechnologySection/Technology')
);
const Partners = React.lazy(
  () => import('./components/PartnersSection/Partners')
);

// A simple component to display while content is loading
const SectionLoader: React.FC = () => (
  <div
    className="section-container"
    style={{
      minHeight: '50vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <p className="text-[var(--text-subtle)]">Carregando...</p>
  </div>
);

const App: React.FC = () => {
  // For existing item animations (trigger once, default behavior)
  useScrollReveal();

  // For new section fade-in/out animations
  useScrollReveal('.section-container', {
    triggerOnce: false,
    threshold: 0.1,
    rootMargin: '0px 0px -10% 0px',
  });

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <LoadingProvider>
            <div className="w-full overflow-x-hidden bg-[var(--background-primary)]">
              <AnimatedBackground />
              <CustomCursor />
              <Header />
              <GlobalLoadingIndicator />
              <main>
                <Hero />
                <Suspense fallback={<SectionLoader />}>
                  <PainPoints />
                  <CustomerJourney />
                  <WhyFoundlab />
                  <AiTrust />
                  <PerformanceChart />
                  <Results />
                  <AiEngines />
                  <CaseStudies />
                  <VeritasProtocolDemo />
                  <Technology />
                  <Partners />
                </Suspense>
              </main>
              <Footer />
            </div>
          </LoadingProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
