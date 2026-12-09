import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, GraduationCap, Calendar, Languages } from 'lucide-react';
import { VETERINARY_DOCTORS } from '../data/clinicData';
import { SafeImage } from '../components/SafeImage';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';
import { NotFoundPage } from './NotFoundPage';

export const DoctorDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const doctor = VETERINARY_DOCTORS.find((d) => d.slug === slug);

  if (!doctor) {
    return <NotFoundPage />;
  }

  const otherDoctors = VETERINARY_DOCTORS.filter((d) => d.slug !== doctor.slug);

  return (
    <div className="bg-[#EBEEEB]">
      {/* Doctor Hero Profile */}
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-24 bg-[#0A2463] navy-grid-bg text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#01BEFE] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            All Veterinary Doctors
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] aspect-[3/4] bg-[#112F7A] border border-white/12 shadow-xl">
                <SafeImage
                  src={doctor.image}
                  alt={`${doctor.name}, ${doctor.designation}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-[#FFD166]">
                {doctor.experience} · Everwell Medical Team
              </p>
              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
                  {doctor.name}, <span className="text-[#01BEFE]">{doctor.credentials}</span>
                </h1>
                <p className="font-display text-xl text-[#EBEEEB]/90 mt-2">
                  {doctor.designation}
                </p>
              </div>

              <blockquote className="py-5 border-y border-white/15">
                <p className="font-display text-lg sm:text-xl text-[#EBEEEB] italic leading-relaxed">
                  “{doctor.clinicalPhilosophy}”
                </p>
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#01BEFE] font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    Qualification
                  </span>
                  <p className="text-[#EBEEEB]/90">{doctor.education}</p>
                </div>
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#01BEFE] font-semibold">
                    <Calendar className="w-4 h-4" />
                    Consultation Days
                  </span>
                  <p className="text-[#EBEEEB]/90">{doctor.availability}</p>
                </div>
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#01BEFE] font-semibold">
                    <Languages className="w-4 h-4" />
                    Languages
                  </span>
                  <p className="text-[#EBEEEB]/90">{doctor.languages.join(' · ')}</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={`/book-appointment?doctor=${encodeURIComponent(doctor.name)}`}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  Book a Consultation with {doctor.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography & Areas of Expertise */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#0A2463]">
              Professional Biography
            </h2>
            {doctor.fullBio.map((paragraph) => (
              <p key={paragraph} className="text-base text-[#605F5E] leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#EBEEEB] p-8 space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#0A2463]">
                Areas of Expertise
              </h2>
              <ul className="space-y-3.5 text-[15px] text-[#0A2463]">
                {doctor.areasOfExpertise.map((area) => (
                  <li key={area} className="flex items-start gap-3">
                    <span
                      className="w-2 h-2 rounded-full bg-[#01BEFE] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Other Colleagues */}
      <section className="py-16 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463] mb-8">
            Meet Our Other Veterinarians
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherDoctors.map((other) => (
              <Link
                key={other.slug}
                to={`/doctors/${other.slug}`}
                className="group bg-white rounded-2xl p-5 border border-[#0A2463]/10 hover:border-[#01BEFE] transition-colors flex items-center gap-4"
              >
                <SafeImage
                  src={other.image}
                  alt={other.name}
                  className="w-16 h-20 rounded-xl object-cover object-top shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors truncate">
                    {other.name}, {other.credentials}
                  </h3>
                  <p className="text-xs text-[#605F5E] truncate">{other.designation}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCtaBand
        headline={`Schedule a Visit with ${doctor.name}`}
        description="Reserve a calm 30-minute consultation window with our clinical team."
      />
    </div>
  );
};
