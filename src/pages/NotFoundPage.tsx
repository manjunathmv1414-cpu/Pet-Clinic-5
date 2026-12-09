import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { NotFoundPetIllustration } from '../components/ClinicArtwork';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="bg-[#EBEEEB] paw-grid-bg py-20 lg:py-28 min-h-[70vh] flex items-center">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="flex justify-center">
          <NotFoundPetIllustration className="w-72 sm:w-80 h-auto" />
        </div>
        <p className="font-display text-sm font-bold text-[#FB3640] uppercase tracking-wider tabular-nums">
          Error 404 · Trail Interrupted
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A2463]">
          Looks Like This Paw Trail Wandered Off.
        </h1>
        <p className="text-base sm:text-lg text-[#605F5E] max-w-xl mx-auto leading-relaxed">
          The page you are looking for may have moved or no longer exists. Let’s guide you right
          back to our veterinary care home or help you schedule an appointment.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0A2463] hover:bg-[#133587] text-white font-display text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-[#01BEFE]" />
            Return to Homepage
          </Link>
          <Link
            to="/book-appointment"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
          >
            <CalendarDays className="w-4 h-4" />
            Book an Appointment
          </Link>
        </div>
      </div>
    </section>
  );
};
