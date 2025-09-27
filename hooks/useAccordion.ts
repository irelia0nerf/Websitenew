import { useState, useId } from 'react';

/**
 * Custom hook to manage the state and accessibility of an Accordion component.
 * @param {number | null} initialOpenIndex - The index of the item that should be open by default.
 * @returns An object with a function to get the necessary props for each accordion item.
 */
export const useAccordion = (initialOpenIndex: number | null = 0) => {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpenIndex);
  const baseId = useId();

  const handleToggle = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  /**
   * Generates the state and accessibility props for a given accordion item.
   * @param {number} index - The index of the accordion item.
   * @returns An object containing the item's state (`isOpen`) and props for its button and panel elements.
   */
  const getAccordionItemProps = (index: number) => {
    const isOpen = openIndex === index;
    const buttonId = `${baseId}-button-${index}`;
    const panelId = `${baseId}-panel-${index}`;

    return {
      isOpen,
      buttonProps: {
        id: buttonId,
        'aria-expanded': isOpen,
        'aria-controls': panelId,
        onClick: () => handleToggle(index),
      },
      panelProps: {
        id: panelId,
        role: 'region',
        'aria-labelledby': buttonId,
      },
    };
  };

  return { getAccordionItemProps };
};
