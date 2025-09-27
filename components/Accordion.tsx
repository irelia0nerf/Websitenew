import React from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { useAccordion } from '../hooks/useAccordion';

export interface AccordionItemData {
  title: string;
  children: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItemData[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const { getAccordionItemProps } = useAccordion(0); // Default first item open

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const { isOpen, buttonProps, panelProps } =
          getAccordionItemProps(index);

        return (
          <div
            key={index}
            className="glass-effect rounded-lg overflow-hidden border border-[var(--border-color)] transition-all duration-300 has-[button[aria-expanded=true]]:border-[var(--accent-primary)] has-[button[aria-expanded=true]]:shadow-[0_0_20px_var(--accent-primary-shadow)]"
          >
            <h5 className="m-0 font-bold">
              <button
                {...buttonProps}
                className="w-full flex justify-between items-center text-left p-6"
              >
                <span className="gradient-text">{item.title}</span>
                <FiChevronDown
                  className={`w-5 h-5 text-[var(--text-secondary)] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h5>
            <div
              {...panelProps}
              className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <div
                  className="px-6 pb-6 text-sm text-[var(--text-subtle)]"
                  dangerouslySetInnerHTML={{ __html: item.children as string }}
                ></div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
