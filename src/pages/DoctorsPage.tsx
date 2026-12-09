import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { VETERINARY_DOCTORS } from '../data/clinicData';
import { SafeImage } from '../components/SafeImage';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';

export const DoctorsPage: React.FC = () => {
  return (
    <div className="bg-[#EBEEEB]">
      {/* Page Hero */}
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-20 paw-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-medium text-[#605F5E]">
              Our Veterinary Doctors · Medical Directory
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#0A2463] leading-[1.06]">
              The People Behind Every Healthy Paw.
            </h1>
            <p className="text-base sm:text-lg text-[#605F5E] leading-relaxed">
              Our clinicians unite advanced training across internal medicine, soft-tissue surgery,
              feline care, and veterinary dentistry with an unhurried, compassionate bedside manner.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Medical Directory */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
          {VETERINARY_DOCTORS.map((doctor, idx) => (
            <article
              key={doctor.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[28px] bg-[#EBEEEB] p-6 sm:p-8 lg:p-10"
            >
              <div className={`lg:col-span-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Link
                  to={`/doctors/${doctor.slug}`}
                  className="block overflow-hidden rounded-[22px] aspect-[3/4] bg-[#0A2463] group"
                >
                  <SafeImage
                    src={doctor.image}
                    alt={`${doctor.name}, ${doctor.designation}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-104"
                  />
                </Link>
              </div>

              <div className={`lg:col-span-8 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#605F5E]">
                  <span className="text-[#0A2463] font-semibold">{doctor.experience}</span>
                  <span aria-hidden="true">·</span>
                  <span>{doctor.education}</span>
                </div>

                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2463]">
                    <Link
                      to={`/doctors/${doctor.slug}`}
                      className="hover:text-[#01BEFE] transition-colors"
                    >
                      {doctor.name},{' '}
                      <span className="text-[#01BEFE]">{doctor.credentials}</span>
                    </Link>
                  </h2>
                  <p className="font-display text-lg font-medium text-[#0A2463]/80 mt-1">
                    {doctor.designation}
                  </p>
                </div>

                <p className="text-[15px] sm:text-base text-[#605F5E] leading-relaxed max-w-2xl">
                  {doctor.shortBio}
                </p>

                <div className="pt-2 border-t border-[#0A2463]/10">
                  <p className="text-xs font-semibold text-[#0A2463] mb-2">
                    Primary Areas of Clinical Focus
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#605F5E]">
                    {doctor.areasOfExpertise.map((area) => (
                      <span key={area} className="flex items-start gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#01BEFE] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/doctors/${doctor.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A2463] hover:bg-[#133587] text-white font-display text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    Read Full Profile
                    <ArrowRight className="w-4 h-4 text-[#01BEFE]" />
                  </Link>
                  <Link
                    to={`/book-appointment?doctor=${encodeURIComponent(doctor.name)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB3640] hover:text-[#0A2463] transition-colors whitespace-nowrap"
                  >
                    Request Appointment with {doctor.name.split(' ')[1]}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AppointmentCtaBand />
    </div>
  );
};
