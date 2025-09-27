import React from 'react';

// Wrapper for consistent icon sizing
const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="h-12 w-12 mx-auto flex items-center justify-center">
    {children}
  </div>
);

// New SVG Icon for Governança & Compliance (Scale Icon)
export const GovernanceIcon: React.FC = () => (
  <IconWrapper>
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
        d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-6.866 0c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-6.866 0c-.483-.174-.711-.703-.59-1.202L5.25 4.971z"
      />
    </svg>
  </IconWrapper>
);

// New SVG Icon for Validação Institucional (Badge/Seal Icon)
export const ValidationIcon: React.FC = () => (
  <IconWrapper>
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
        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.135 3.135 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.135 3.135 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.135-3.135 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.135-3.135z"
      />
    </svg>
  </IconWrapper>
);

// New SVG Icon for Elitte Capital
export const ElitteCapitalIcon: React.FC = () => (
  <IconWrapper>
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
        d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 11.25h6m-6 4.5h6M3.75 6.75h1.5m-1.5 4.5h1.5m-1.5 4.5h1.5m13.5-9h1.5m-1.5 4.5h1.5m-1.5 4.5h1.5"
      />
    </svg>
  </IconWrapper>
);

// New SVG Icon for SA LAW
export const SaLawIcon: React.FC = () => (
  <IconWrapper>
    <div className="h-10 w-10 flex items-center justify-center">
      <span className="font-bold text-xl gradient-text">S|A</span>
    </div>
  </IconWrapper>
);
