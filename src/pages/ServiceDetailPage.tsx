import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { VETERINARY_SERVICES } from '../data/clinicData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';
import { NotFoundPage } from './NotFoundPage';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = VETERINARY_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedServices = VETERINARY_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-[#EBEEEB]">
      {/* Service-Specific Hero */}
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-24 paw-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            All Veterinary Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#605F5E]">
                <span className="font-display font-bold text-[#01BEFE] tabular-nums">
                  {service.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{service.category}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A2463] leading-[1.08]">
                {service.title}
              </h1>
              <p className="text-lg text-[#605F5E] leading-relaxed">
                {service.heroSummary}
              </p>
              <div className="pt-3 flex flex-wrap gap-3.5">
                <Link
                  to={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  Book {service.shortTitle}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white text-[#0A2463] border border-[#0A2463]/15 hover:border-[#01BEFE] font-display text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  Ask Our Team
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden editorial-arch-mask aspect-[4/3] bg-[#0A2463] shadow-lg">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction + What It Involves + When Needed */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463]">
              Clinical Overview
            </h2>
            <p className="text-base sm:text-lg text-[#605F5E] leading-relaxed">
              {service.introduction}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-3xl bg-[#EBEEEB] p-8 sm:p-10 space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#0A2463]">
                What This Service Involves
              </h3>
              <ul className="space-y-4">
                {service.whatItInvolves.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#0A2463]/90">
                    <CheckCircle2 className="w-5 h-5 text-[#01BEFE] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#0A2463] text-white p-8 sm:p-10 space-y-5">
              <h3 className="font-display text-2xl font-bold text-white">
                When Pet Parents May Need It
              </h3>
              <ul className="space-y-4">
                {service.whenNeeded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#EBEEEB]/88">
                    <span
                      className="w-2 h-2 rounded-full bg-[#FFD166] shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Process & Relevant Facilities */}
      <section className="py-16 lg:py-24 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-16">
          <div>
            <p className="text-sm font-medium text-[#605F5E] mb-2">Step-by-Step Care</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2463] mb-10">
              Our Veterinary Consultation Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.consultationProcess.map((proc, i) => (
                <div
                  key={proc.step}
                  className="bg-white rounded-2xl p-6 border border-[#0A2463]/10 space-y-3"
                >
                  <span className="font-display text-3xl font-extrabold text-[#01BEFE] tabular-nums">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A2463]">
                    {proc.step}
                  </h3>
                  <p className="text-sm text-[#605F5E] leading-relaxed">{proc.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 sm:p-10 border border-[#0A2463]/10">
            <h3 className="font-display text-2xl font-bold text-[#0A2463] mb-5">
              Dedicated Facilities &amp; Clinical Equipment
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.facilitiesUsed.map((fac) => (
                <div key={fac} className="pt-4 border-t border-[#0A2463]/15 text-[15px] text-[#605F5E]">
                  {fac}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service-specific FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-[#0A2463] mb-8">
              Frequently Asked Questions About {service.shortTitle}
            </h2>
            <FaqAccordion items={service.faqs} defaultOpenIndex={0} />
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="py-16 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463]">
              Explore Related Services
            </h2>
            <Link
              to="/services"
              className="text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
            >
              All 12 Services
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group bg-white rounded-2xl p-6 border border-[#0A2463]/10 hover:border-[#01BEFE] transition-colors space-y-2.5"
              >
                <p className="text-xs font-medium text-[#605F5E]">
                  {rel.number} · {rel.category}
                </p>
                <h3 className="font-display text-xl font-bold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors">
                  {rel.title}
                </h3>
                <p className="text-sm text-[#605F5E] line-clamp-2">{rel.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCtaBand
        headline={`Schedule ${service.shortTitle} for Your Companion`}
        description="Select a comfortable appointment window online or call our clinic desk to speak with our veterinary nurses."
        preselectedService={service.title}
      />
    </div>
  );
};
