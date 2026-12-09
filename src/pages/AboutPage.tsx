import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CLINIC_IMAGES } from '../data/images';
import { VETERINARY_DOCTORS, FACILITY_ITEMS } from '../data/clinicData';
import { SafeImage } from '../components/SafeImage';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';

const CLINIC_VALUES = [
  {
    number: '01',
    title: 'Fear-Free, Respectful Handling',
    description:
      'Every clinical choice considers emotional comfort alongside medical precision—using quiet rooms, unhurried introductions, and gentle restraint alternatives.',
  },
  {
    number: '02',
    title: 'Preventive-First Medicine',
    description:
      'Consistent wellness baselines, oral care, and nutritional guidance keep companions thriving longer and minimise avoidable emergency interventions.',
  },
  {
    number: '03',
    title: 'Honest, Transparent Communication',
    description:
      'We explain diagnostic findings visually, outline realistic treatment paths, and share clear cost estimates before performing any procedure.',
  },
  {
    number: '04',
    title: 'Collaborative Clinical Excellence',
    description:
      'Our doctors consult with one another across internal medicine, surgery, and dentistry so your pet benefits from collective clinical insight.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#EBEEEB]">
      {/* Page Hero */}
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-24 paw-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-[#605F5E]">
                About Everwell Veterinary Clinic · Our Mission &amp; Philosophy
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#0A2463] leading-[1.06]">
                More Than Veterinary Care. A Lifelong Commitment to Your Pet.
              </h1>
              <p className="text-base sm:text-lg text-[#605F5E] leading-relaxed max-w-2xl">
                Everwell Veterinary Clinic was built around a clear promise: combine rigorous modern
                veterinary medicine with a calm, luminous hospital environment where dogs, cats, and
                their families feel genuinely known.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden editorial-arch-mask aspect-[4/3] bg-[#0A2463] shadow-lg">
                <SafeImage
                  src={CLINIC_IMAGES.aboutClinicCare}
                  alt="Veterinarian gently listening to a ginger tabby cat alongside its smiling owner"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Split */}
      <section className="py-16 lg:py-24 bg-[#0A2463] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-semibold text-[#01BEFE] uppercase tracking-wider">
                Our Mission
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Delivering Clear, Compassionate Medicine at Every Life Stage
              </h2>
              <p className="text-[#EBEEEB]/82 leading-relaxed text-base">
                From a puppy’s first welcome checkup to thoughtful senior mobility care, our mission
                is to protect animal welfare through proactive screening, modern in-house
                diagnostics, and transparent communication with pet parents.
              </p>
            </div>
            <div className="lg:col-span-6 space-y-4 lg:border-l lg:border-white/15 lg:pl-12">
              <span className="text-xs font-semibold text-[#FFD166] uppercase tracking-wider">
                Our Vision
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Redefining How Families Experience a Veterinary Hospital
              </h2>
              <p className="text-[#EBEEEB]/82 leading-relaxed text-base">
                We envision veterinary care where pets walk in calmly, doctors have generous time to
                investigate root causes, and every family leaves with clarity, confidence, and an
                active partner in their companion’s longevity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Values */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#605F5E] mb-2">How We Practise</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2463]">
              Four Principles That Guide Every Consultation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CLINIC_VALUES.map((val, idx) => (
              <div
                key={val.number}
                className={`rounded-3xl p-8 sm:p-10 ${
                  idx === 1
                    ? 'bg-[#0A2463] text-white'
                    : idx === 2
                      ? 'bg-[#EBEEEB] text-[#0A2463]'
                      : 'bg-[#F7F8F7] text-[#0A2463] border border-[#0A2463]/10'
                }`}
              >
                <span
                  className={`font-display text-4xl font-extrabold tabular-nums ${
                    idx === 1 ? 'text-[#01BEFE]' : 'text-[#0A2463]/25'
                  }`}
                >
                  {val.number}
                </span>
                <h3 className="font-display text-2xl font-bold mt-4 mb-3">{val.title}</h3>
                <p
                  className={`text-[15px] leading-relaxed ${
                    idx === 1 ? 'text-[#EBEEEB]/85' : 'text-[#605F5E]'
                  }`}
                >
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Overview Preview */}
      <section className="py-20 lg:py-24 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-medium text-[#605F5E] mb-2">Veterinary Leadership</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2463]">
                Meet the Clinicians Caring for Your Pet
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
            >
              View All Doctor Profiles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VETERINARY_DOCTORS.map((doc) => (
              <Link
                key={doc.slug}
                to={`/doctors/${doc.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-[#0A2463]/10 hover:border-[#01BEFE] transition-colors"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#0A2463]">
                  <SafeImage
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-104"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors">
                    {doc.name}, {doc.credentials}
                  </h3>
                  <p className="text-xs text-[#605F5E] mt-1">{doc.designation}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-[#605F5E]">Hospital Architecture</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2463]">
                Purpose-Built Spaces for Quiet Comfort and Precision Care
              </h2>
              <p className="text-[15px] text-[#605F5E] leading-relaxed">
                Explore our sunlit reception lobby, dedicated feline consultation suites, digital
                imaging bay, and sterile surgical theatre.
              </p>
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
              >
                Explore Clinic Facilities &amp; Gallery
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {FACILITY_ITEMS.slice(0, 2).map((fac) => (
                <div key={fac.id} className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#0A2463]">
                  <SafeImage
                    src={fac.image}
                    alt={fac.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AppointmentCtaBand />
    </div>
  );
};
