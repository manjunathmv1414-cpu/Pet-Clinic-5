import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { FAQ_ENTRIES, type FaqEntry } from '../data/clinicData';
import { FaqAccordion } from '../components/FaqAccordion';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';

const FAQ_CATEGORIES: ('All' | FaqEntry['category'])[] = [
  'All',
  'Appointments & Visits',
  'Preventive & Diagnostics',
  'Urgent Care & Surgery',
  'First-Time Pet Parents',
];

export const FaqPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqEntry['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ENTRIES.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const queryMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-[#EBEEEB]">
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 paw-grid-bg">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
          <p className="text-sm font-medium text-[#605F5E]">
            Frequently Asked Questions · Pet Parent Help Centre
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A2463] leading-[1.08]">
            Clear Answers for Calm, Informed Visits
          </h1>
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-[#605F5E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions about vaccines, fasting, urgent care..."
              aria-label="Search frequently asked questions"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-[#0A2463]/15 text-sm text-[#0A2463] focus:border-[#01BEFE] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {FAQ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#0A2463] text-white'
                    : 'bg-white text-[#0A2463] hover:bg-[#01BEFE]/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl bg-[#EBEEEB] p-10 text-center space-y-3">
              <p className="font-display text-xl font-bold text-[#0A2463]">
                No matching questions found
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0A2463] text-white text-sm font-semibold"
              >
                Show All Questions
              </button>
            </div>
          ) : (
            <FaqAccordion items={filteredFaqs} defaultOpenIndex={0} />
          )}
        </div>
      </section>

      <AppointmentCtaBand />
    </div>
  );
};
