import React, { useState } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { FACILITY_ITEMS, type FacilityItem } from '../data/clinicData';
import { SafeImage } from '../components/SafeImage';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';

const FACILITY_FILTERS: ('All' | FacilityItem['category'])[] = [
  'All',
  'Reception',
  'Consultation',
  'Diagnostics',
  'Surgery & Dental',
  'Recovery',
];

export const FacilitiesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FacilityItem['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? FACILITY_ITEMS
      : FACILITY_ITEMS.filter((f) => f.category === selectedCategory);

  const openItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <div className="bg-[#EBEEEB]">
      {/* Page Hero */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 paw-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-medium text-[#605F5E]">
              Facilities &amp; Clinic Gallery · Hospital Architecture
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#0A2463] leading-[1.06]">
              Designed for Quiet Comfort and Clinical Precision
            </h1>
            <p className="text-base sm:text-lg text-[#605F5E] leading-relaxed">
              Every room inside Everwell Veterinary Clinic balances daylight, acoustic softness,
              and modern diagnostic and surgical equipment—so dogs and cats relax while our doctors
              work with complete clarity.
            </p>
          </div>

          {/* Interactive facility filter controls */}
          <div className="mt-10 flex flex-wrap gap-2">
            {FACILITY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveIndex(null);
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#0A2463] text-white'
                    : 'bg-white text-[#0A2463] hover:bg-[#01BEFE]/20'
                }`}
              >
                {cat === 'All' ? `All Spaces (${FACILITY_ITEMS.length})` : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric Gallery Mosaic */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
            {visibleItems.map((facility, idx) => {
              const colSpan =
                facility.aspect === 'wide'
                  ? 'md:col-span-8'
                  : idx % 3 === 1
                    ? 'md:col-span-4'
                    : 'md:col-span-6';

              return (
                <article
                  key={facility.id}
                  className={`${colSpan} group rounded-[26px] overflow-hidden bg-[#EBEEEB] border border-[#0A2463]/8 flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Inspect ${facility.title}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A2463] text-left"
                  >
                    <SafeImage
                      src={facility.image}
                      alt={facility.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0A2463]/75 text-white group-hover:bg-[#01BEFE] group-hover:text-[#0A2463] flex items-center justify-center transition-colors">
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs font-medium text-[#605F5E] mb-1.5">
                        {facility.category}
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A2463]">
                        {facility.title}
                      </h2>
                      <p className="text-sm text-[#605F5E] leading-relaxed mt-2">
                        {facility.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#0A2463]/10 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-[#0A2463]/80">
                      {facility.highlights.map((hl, i) => (
                        <span key={hl}>
                          {hl}
                          {i < facility.highlights.length - 1 && (
                            <span aria-hidden="true" className="ml-4 text-[#01BEFE]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Image Viewer Modal */}
      {openItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openItem.title}
          className="fixed inset-0 z-50 bg-[#0A2463]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#0A2463]">
              <SafeImage
                src={openItem.image}
                alt={openItem.imageAlt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setActiveIndex(null)}
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#0A2463]/85 text-white hover:bg-[#FB3640] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous facility photograph"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null || prev === 0 ? visibleItems.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0A2463]/80 text-white hover:bg-[#01BEFE] hover:text-[#0A2463] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next facility photograph"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % visibleItems.length
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0A2463]/80 text-white hover:bg-[#01BEFE] hover:text-[#0A2463] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#605F5E] tabular-nums">
                  {openItem.category} · {activeIndex + 1} / {visibleItems.length}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0A2463] mt-0.5">
                  {openItem.title}
                </h3>
                <p className="text-sm text-[#605F5E] mt-1 max-w-2xl">{openItem.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <AppointmentCtaBand />
    </div>
  );
};
