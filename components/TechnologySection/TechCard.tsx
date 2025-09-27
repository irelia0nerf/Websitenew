import React from 'react';

const TechCard: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div className="glass-effect p-6 rounded-lg">
    <h4 className="font-bold text-[var(--text-primary)] mb-2">{title}</h4>
    <p
      className="text-[var(--text-subtle)]"
      dangerouslySetInnerHTML={{ __html: children as string }}
    ></p>
  </div>
);

export default TechCard;
