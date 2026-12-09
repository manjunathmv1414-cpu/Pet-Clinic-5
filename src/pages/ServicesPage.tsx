import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { VETERINARY_SERVICES, type VeterinaryService } from '../data/clinicData';
import { SafeImage } from '../components/SafeImage';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';

const SERVICE_CATEGORIES: ('All' | VeterinaryService['category'])[] = [
  'All',
  'Primary & Preventive',
  'Diagnostics & Surgery',
  'Specialised Care',
  'Life-Stage Care',
];

export const ServicesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | VeterinaryService['category']>('All');

  const visibleServices =
    activeCategory === 'All'
      ? VETERINARY_SERVICES
      : VETERINARY_SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-[#EBEEEB]">
      {/* Page Hero */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 paw-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-medium text-[#605F5E]">
              Veterinary Services · 12 Comprehensive Care Disciplines
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#0A2463] leading-[1.06]">
              Modern Pet Healthcare Tailored to Every Chapter of Life
            </h1>
            <p className="text-base sm:text-lg text-[#605F5E] leading-relaxed">
              Every service at Everwell Veterinary Clinic pairs gentle handling with transparent
              diagnostics and individualised treatment plans. Select any service below to explore
              the consultation process, facilities, and FAQs in detail.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div className="mt-10 flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  activeCategory === category
                    ? 'bg-[#0A2463] text-white'
                    : 'bg-white text-[#0A2463] hover:bg-[#01BEFE]/20'
                }`}
              >
                {category === 'All' ? `All Services (${VETERINARY_SERVICES.length})` : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Editorial Service Rows (avoiding repetitive card grid monotony) */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 divide-y divide-[#0A2463]/10">
          {visibleServices.map((service, index) => {
            const reversed = index % 2 === 1;
            const maskClass =
              index % 3 === 0
                ? 'editorial-arch-mask'
                : index % 3 === 1
                  ? 'editorial-organic-mask'
                  : 'editorial-soft-cut';

            return (
              <article
                key={service.slug}
                className="py-12 lg:py-16 first:pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <Link
                    to={`/services/${service.slug}`}
                    className={`block overflow-hidden ${maskClass} aspect-[4/3] bg-[#0A2463] group`}
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                </div>

                <div className={`lg:col-span-7 space-y-4 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 text-xs font-medium text-[#605F5E]">
                    <span className="font-display text-base font-bold text-[#01BEFE] tabular-nums">
                      {service.number}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{service.category}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A2463]">
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#01BEFE] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h2>

                  <p className="text-base text-[#605F5E] leading-relaxed max-w-2xl">
                    {service.introduction}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-[#0A2463]/85">
                    {service.whatItInvolves.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#FB3640] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A2463] hover:bg-[#133587] text-white font-display text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      Explore Full Service Details
                      <ArrowRight className="w-4 h-4 text-[#01BEFE]" />
                    </Link>
                    <Link
                      to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB3640] hover:text-[#0A2463] transition-colors whitespace-nowrap"
                    >
                      Book {service.shortTitle}
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <AppointmentCtaBand />
    </div>
  );
};
