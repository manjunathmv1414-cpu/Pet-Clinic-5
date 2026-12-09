import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export interface AccordionItemData {
  id?: string;
  question: string;
  answer: string;
  category?: string;
}

interface FaqAccordionProps {
  items: AccordionItemData[];
  defaultOpenIndex?: number;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  defaultOpenIndex = 0,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="divide-y divide-[#0A2463]/12 border-t border-b border-[#0A2463]/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${item.id || idx}`;
        const buttonId = `faq-trigger-${item.id || idx}`;

        return (
          <div key={item.id || item.question} className="py-5">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-start justify-between gap-6 text-left group"
            >
              <div>
                {item.category && (
                  <span className="block text-xs font-medium text-[#605F5E] mb-1">
                    {item.category}
                  </span>
                )}
                <span className="font-display text-lg sm:text-xl font-semibold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors">
                  {item.question}
                </span>
              </div>
              <span
                className={`mt-1 shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#0A2463] text-white'
                    : 'bg-white text-[#0A2463] border border-[#0A2463]/15 group-hover:border-[#01BEFE] group-hover:text-[#01BEFE]'
                }`}
                aria-hidden="true"
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 mt-3.5' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-[15px] leading-relaxed text-[#605F5E] max-w-2xl pr-10">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
