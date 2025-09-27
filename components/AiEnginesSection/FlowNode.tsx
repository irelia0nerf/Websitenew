import React from 'react';
import styles from './AiEngines.module.css';

export const FlowNode: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: string;
  className?: string;
}> = ({ icon, title, description, delay = '0s', className = '' }) => (
  <div
    className={`${styles.architectureNode} glass-effect p-6 rounded-2xl text-center border border-[var(--glass-border)] scroll-reveal z-10 ${className}`}
    style={{ animationDelay: `${delay}, 0s` }}
  >
    <div className="w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center text-[var(--accent-primary)]">
      {icon}
    </div>
    <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">
      {title}
    </h4>
    <p className="text-[var(--text-subtle)] text-sm">{description}</p>
  </div>
);

export default FlowNode;
