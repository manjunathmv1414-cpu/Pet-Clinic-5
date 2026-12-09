import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { CLINIC_IMAGES } from '../data/images';
import { CLINIC_INFO } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface AppointmentCtaBandProps {
  headline?: string;
  description?: string;
  preselectedService?: string;
}

export const AppointmentCtaBand: React.FC<AppointmentCtaBandProps> = ({
  headline = "Your Pet's Health Can't Wait. Let's Take the First Step.",
  description = 'Give your furry companion the attention and care they deserve. Connect with our veterinary team to schedule a consultation.',
  preselectedService,
}) => {
  const bookingUrl = preselectedService
    ? `/book-appointment?service=${encodeURIComponent(preselectedService)}`
    : '/book-appointment';

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[32px] bg-[#0A2463] min-h-[420px] flex items-center">
        {/* Background photography with measured deep-navy contrast scrim */}
        <SafeImage
          src={CLINIC_IMAGES.ctaVetCompanion}
          alt="Caring veterinarian kneeling beside a happy Border Collie and owner in a bright clinic atrium"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/95 via-[#0A2463]/82 to-[#0A2463]/35"
          aria-hidden="true"
        />

        {/* Subtle geometric accent */}
        <div
          className="hidden lg:block absolute -right-14 -bottom-14 w-64 h-64 rounded-full border-[18px] border-[#FFD166]/25 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl px-7 sm:px-12 lg:px-16 py-14 lg:py-20">
          <p className="text-sm font-medium text-[#FFD166] mb-4">
            Everwell Veterinary Clinic · Accepting New Patients
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-5">
            {headline}
          </h2>
          <p className="text-base sm:text-lg text-[#EBEEEB]/88 leading-relaxed mb-9 max-w-xl">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to={bookingUrl}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm sm:text-base font-semibold transition-all duration-150 hover:-translate-y-0.5 shadow-md whitespace-nowrap"
            >
              Book an Appointment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-[#01BEFE] hover:bg-[#2CCAFF] text-[#0A2463] font-display text-sm sm:text-base font-semibold transition-all duration-150 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4" />
              Call Our Clinic
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
