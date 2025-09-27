import React from 'react';
import { TechTabId } from './Technology';

const TabButton: React.FC<{
  tabId: TechTabId;
  activeTab: TechTabId;
  onClick: (tabId: TechTabId) => void;
  children: React.ReactNode;
}> = ({ tabId, activeTab, onClick, children }) => (
  <button
    onClick={() => onClick(tabId)}
    className={`tab-button px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${activeTab === tabId ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-alpha)] text-[var(--text-primary)]' : 'border-transparent text-[var(--text-secondary)] hover:bg-white/5'}`}
  >
    {children}
  </button>
);

export default TabButton;
