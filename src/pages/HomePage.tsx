import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { CLINIC_IMAGES } from '../data/images';
import {
  CLINIC_INFO,
  VETERINARY_SERVICES,
  VETERINARY_DOCTORS,
  FACILITY_ITEMS,
  HEALTHCARE_JOURNEY_STEPS,
  PET_PARENT_TESTIMONIALS,
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  FAQ_ENTRIES,
  type BlogCategory,
} from '../data/clinicData';
import {
  DimensionalPawAccent,
  CareEcosystemIllustration,
  StethoscopeVectorGraphic,
} from '../components/ClinicArtwork';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';

const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    title: 'Compassionate, Low-Stress Handling',
    body: 'Every consultation suite is designed for calm greetings—with separated dog and cat zones, warm non-slip tables, and unhurried exam pacing.',
  },
  {
    num: '02',
    title: 'Individual Attention for Every Patient',
    body: 'We book dedicated 30-minute standard appointments so your veterinarian listens closely to daily home habits rather than rushing through a checklist.',
  },
  {
    num: '03',
    title: 'Modern In-House Veterinary Facilities',
    body: 'Digital X-rays, abdominal ultrasound, clinical pathology analysers, and a sterile surgical theatre operate under one coordinated roof.',
  },
  {
    num: '04',
    title: 'Preventive Healthcare Focus',
    body: 'We track year-over-year lab baselines, dental grading, and nutrition adjustments to keep small changes from turning into urgent crises.',
  },
  {
    num: '05',
    title: 'Clear Communication with Pet Parents',
    body: 'Findings, diagnostic images, care options, and written cost estimates are always shared transparently in everyday language before proceeding.',
  },
  {
    num: '06',
    title: 'Coordinated Veterinary Guidance',
    body: 'Our doctors collaborate internally across internal medicine, dentistry, and soft-tissue surgery so your pet receives seamless continuity of care.',
  },
];

export const HomePage: React.FC = () => {
  const [activeServiceSlug, setActiveServiceSlug] = useState(VETERINARY_SERVICES[0].slug);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [selectedBlogCategory, setSelectedBlogCategory] = useState<'All' | BlogCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeService =
    VETERINARY_SERVICES.find((s) => s.slug === activeServiceSlug) || VETERINARY_SERVICES[0];

  const galleryPreview = FACILITY_ITEMS.slice(0, 4);
  const homepageFaqs = FAQ_ENTRIES.filter((f) => f.homepage);

  const filteredArticles =
    selectedBlogCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedBlogCategory);
  const featuredArticle = filteredArticles[0] || BLOG_ARTICLES[0];
  const sideArticles = filteredArticles.slice(1, 4);

  const activeTestimonial = PET_PARENT_TESTIMONIALS[activeTestimonialIdx];

  return (
    <div className="overflow-x-clip">
      {/* SECTION 2: CREATIVE ASYMMETRICAL EDITORIAL HERO */}
      <section className="relative bg-[#EBEEEB] paw-grid-bg pt-10 sm:pt-14 lg:pt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Editorial top eyebrow & oversized asymmetrical headline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="text-sm font-medium text-[#0A2463]/75 mb-4 flex items-center gap-2.5">
                <span className="inline-block w-7 h-[2px] bg-[#01BEFE]" aria-hidden="true" />
                <span>Portland Boutique Veterinary Hospital</span>
                <span aria-hidden="true">·</span>
                <span>Dogs &amp; Cats</span>
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-tight text-[#0A2463] leading-[1.04]">
                Because Every Paw Deserves{' '}
                <span className="relative inline-block text-[#0A2463]">
                  Exceptional Care.
                  <svg
                    viewBox="0 0 280 14"
                    fill="none"
                    className="w-full h-3 -mt-1 text-[#01BEFE]"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10C72 3 196 2 277 9"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </motion.div>

            {/* Right editorial deck & subtle 3D paw artwork */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 lg:pb-2 flex flex-col justify-end"
            >
              <p className="text-base sm:text-[17px] text-[#605F5E] leading-relaxed">
                Compassionate veterinary care, modern medical facilities and personalised attention
                to keep your beloved companions healthy and happy.
              </p>
            </motion.div>
          </div>

          {/* Asymmetric overlapping visual stage extending into the Deep Royal Navy band below */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">
            {/* Left vertical action & clinical highlight column */}
            <div className="lg:col-span-4 space-y-8 lg:pt-4 pb-6 lg:pb-16">
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm sm:text-base font-semibold transition-all duration-150 hover:-translate-y-0.5 shadow-sm whitespace-nowrap"
                >
                  Book an Appointment
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-[#0A2463] text-[#0A2463] hover:text-white border border-[#0A2463]/15 font-display text-sm sm:text-base font-semibold transition-all duration-150 whitespace-nowrap"
                >
                  Explore Our Services
                </Link>
              </div>

              {/* Anchored care highlight panel */}
              <div className="bg-white rounded-2xl p-6 border border-[#0A2463]/10 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-base font-bold text-[#0A2463]">
                    Clinic Care Access
                  </span>
                  <DimensionalPawAccent className="w-11 h-11 shrink-0" />
                </div>
                <div className="divide-y divide-[#0A2463]/8 text-sm">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[#605F5E]">Consultation Window</span>
                    <span className="font-semibold text-[#0A2463] tabular-nums">30–45 Minutes</span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-[#605F5E]">Waiting Environment</span>
                    <span className="font-semibold text-[#0A2463]">Separate Dog &amp; Cat Zones</span>
                  </div>
                  <div className="pt-2.5 flex items-center justify-between gap-4">
                    <span className="text-[#605F5E]">Same-Day Urgent Desk</span>
                    <a
                      href={CLINIC_INFO.urgentPhoneHref}
                      className="font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors tabular-nums"
                    >
                      {CLINIC_INFO.urgentPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right asymmetric hero photograph breaking beyond container into navy zone */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 relative lg:-mb-20"
            >
              {/* Mustard & electric blue geometric framing accents */}
              <div
                className="hidden sm:block absolute -top-5 -right-5 w-28 h-28 rounded-[28px] bg-[#FFD166] -z-10"
                aria-hidden="true"
              />
              <div
                className="hidden sm:block absolute -bottom-5 left-10 w-44 h-16 rounded-2xl bg-[#01BEFE]/30 -z-10"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden editorial-arch-mask bg-[#0A2463] aspect-[4/3] sm:aspect-[16/11] shadow-xl">
                <SafeImage
                  src={CLINIC_IMAGES.heroVetExam}
                  alt="Veterinarian gently examining a joyful golden retriever inside Everwell Veterinary Clinic"
                  className="w-full h-full object-cover object-center"
                />
                {/* Subtle bottom clinical caption integrated cleanly */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A2463]/85 via-[#0A2463]/35 to-transparent p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#FFD166]">
                      Low-Stress Examination Suite
                    </p>
                    <p className="font-display text-lg sm:text-xl font-semibold text-white">
                      Unhurried preventive exams, diagnostics &amp; surgical care under one roof.
                    </p>
                  </div>
                  <Link
                    to="/facilities"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01BEFE] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Tour Our Clinic
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VETERINARY CARE HIGHLIGHTS — ASYMMETRIC EDITORIAL RIBBON */}
      <section className="bg-[#0A2463] navy-grid-bg text-[#EBEEEB] pt-16 lg:pt-32 pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/12">
            <div>
              <p className="text-sm font-medium text-[#01BEFE] mb-2">
                Core Clinical Foundations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Thoughtful Medicine Built Around Animal Comfort
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#EBEEEB]/75 max-w-md">
              Four distinct pillars shape every appointment—from routine puppy checkups to complex
              diagnostic workups.
            </p>
          </div>

          {/* Distinct asymmetrical composition (NOT 4 identical icon cards) */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Highlight 1: Oversized typographic editorial lead */}
            <div className="lg:col-span-5 rounded-3xl bg-[#112F7A] border border-white/10 p-8 sm:p-10 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-6xl sm:text-7xl font-extrabold text-[#01BEFE]/30 leading-none tabular-nums">
                  01
                </span>
                <StethoscopeVectorGraphic className="w-14 h-14 shrink-0" />
              </div>
              <div className="mt-10">
                <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white mb-3">
                  Experienced Veterinary Team
                </h3>
                <p className="text-[#EBEEEB]/80 leading-relaxed text-[15px]">
                  Four dedicated doctors spanning preventive medicine, soft-tissue surgery, feline
                  internal care, and veterinary dentistry collaborate closely on every patient’s
                  medical record.
                </p>
              </div>
            </div>

            {/* Middle stack: Highlights 2 & 3 */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="flex-1 rounded-3xl bg-[#01BEFE] text-[#0A2463] p-7 sm:p-8 flex flex-col justify-between">
                <span className="font-display text-xs font-bold tracking-wider uppercase text-[#0A2463]/70">
                  02 · Proactive Wellness
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-2xl font-bold mb-2.5">
                    Preventive Pet Healthcare
                  </h3>
                  <p className="text-[#0A2463]/85 text-[15px] leading-relaxed">
                    Annual lab baselines, tailored immunisations, dental grading, and nutrition
                    guidance built to spot subtle changes years earlier.
                  </p>
                </div>
              </div>

              <div className="flex-1 rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-8 flex flex-col justify-between">
                <span className="font-display text-xs font-semibold text-[#FFD166]">
                  03 · Same-Visit Clarity
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2.5">
                    Modern Diagnostic Support
                  </h3>
                  <p className="text-[#EBEEEB]/80 text-[15px] leading-relaxed">
                    Low-dose digital X-rays, point-of-care ultrasound, and an in-house clinical lab
                    deliver clear answers without anxious multi-day waits.
                  </p>
                </div>
              </div>
            </div>

            {/* Highlight 4: Warm off-white architectural contrast block */}
            <div className="lg:col-span-3 rounded-3xl bg-[#EBEEEB] text-[#0A2463] p-7 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-extrabold text-[#0A2463]/20 tabular-nums">
                  04
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#FFD166] flex items-center justify-center font-display font-bold text-[#0A2463] text-sm">
                  Care
                </span>
              </div>
              <div className="mt-8 space-y-3">
                <h3 className="font-display text-2xl font-bold leading-snug">
                  Compassionate Pet Care
                </h3>
                <p className="text-[#605F5E] text-[15px] leading-relaxed">
                  Quiet feline-only suites, floor-level mats for arthritic seniors, and patient,
                  fear-free handling every single visit.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
                >
                  Our Care Philosophy
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ABOUT THE VETERINARY CLINIC — EDITORIAL SPREAD */}
      <section className="py-20 lg:py-28 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Layered overlapping photographs */}
            <div className="lg:col-span-6 relative">
              <div className="relative overflow-hidden editorial-organic-mask bg-white shadow-lg aspect-[4/3]">
                <SafeImage
                  src={CLINIC_IMAGES.aboutClinicCare}
                  alt="Veterinarian gently examining a ginger tabby cat held by its smiling owner"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Layered architectural inset */}
              <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-10 sm:-right-6 w-full sm:w-64 rounded-2xl overflow-hidden border-4 border-[#EBEEEB] shadow-lg bg-white">
                <SafeImage
                  src={CLINIC_IMAGES.facilityReception}
                  alt="Sunlit Everwell Veterinary Clinic reception interior"
                  className="w-full h-36 object-cover"
                />
                <div className="p-3.5 bg-white">
                  <p className="font-display text-xs font-bold text-[#0A2463]">
                    Designed for Calm Visits
                  </p>
                  <p className="text-xs text-[#605F5E] mt-0.5">
                    Acoustic separation &amp; warm natural light throughout every suite.
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial philosophy narrative */}
            <div className="lg:col-span-6 lg:pl-4 space-y-6">
              <p className="text-sm font-medium text-[#605F5E]">
                About Everwell Veterinary Clinic · Our Story &amp; Ethos
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0A2463] leading-[1.1]">
                More Than Veterinary Care. A Lifelong Commitment to Your Pet.
              </h2>

              <p className="text-base text-[#605F5E] leading-relaxed">
                We founded Everwell Veterinary Clinic to bridge the gap between clinical medical
                excellence and genuinely gentle animal care. Rather than a loud, rushed clinic
                experience, every touchpoint—from quiet feline alcoves to 30-minute doctor
                consultations—is thoughtfully built to lower anxiety and deepen trust.
              </p>

              {/* Oversized philosophy statement framed by clean top/bottom hairlines (no thick left border) */}
              <blockquote className="py-6 my-2 border-y border-[#0A2463]/15">
                <span
                  aria-hidden="true"
                  className="block font-display text-4xl leading-none text-[#01BEFE] mb-2"
                >
                  “
                </span>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#0A2463] leading-snug">
                  Preventive medicine works best when pet parents feel heard, unhurried, and
                  empowered to make calm decisions at every stage of their companion’s life.
                </p>
                <footer className="mt-3 text-sm text-[#605F5E]">
                  Dr. Hannah Lindstrom, DVM · Chief Veterinary Officer
                </footer>
              </blockquote>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0A2463] hover:bg-[#133587] text-white font-display text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Discover Our Clinic
                  <ArrowRight className="w-4 h-4 text-[#01BEFE]" />
                </Link>
                <Link
                  to="/doctors"
                  className="text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors inline-flex items-center gap-1"
                >
                  Meet our 4 veterinary doctors
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: VETERINARY SERVICES — ASYMMETRIC SPOTLIGHTS + INTERACTIVE 12-SERVICE DIRECTORY */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#605F5E] mb-3">
                Comprehensive Medical Capabilities · 12 Specialised Disciplines
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2463] leading-[1.08]">
                Veterinary Care Shaped Around Every Stage of Life
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors whitespace-nowrap"
            >
              Explore All Services Directory
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Part A: 3 Marquee Asymmetric Editorial Features */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            {/* Large Primary Spotlight */}
            <Link
              to={`/services/${VETERINARY_SERVICES[0].slug}`}
              className="lg:col-span-7 group relative rounded-[28px] overflow-hidden bg-[#0A2463] min-h-[380px] flex flex-col justify-end p-8 sm:p-10"
            >
              <SafeImage
                src={VETERINARY_SERVICES[0].image}
                alt={VETERINARY_SERVICES[0].imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/95 via-[#0A2463]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 max-w-lg">
                <p className="text-xs font-medium text-[#FFD166] mb-2">
                  01 · Primary &amp; Preventive
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2.5 group-hover:text-[#01BEFE] transition-colors">
                  {VETERINARY_SERVICES[0].title}
                </h3>
                <p className="text-sm sm:text-base text-[#EBEEEB]/85 leading-relaxed mb-4">
                  {VETERINARY_SERVICES[0].shortDescription}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#01BEFE]">
                  View consultation details
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            {/* Right Asymmetric Diptych */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {[VETERINARY_SERVICES[3], VETERINARY_SERVICES[4]].map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="group flex-1 grid grid-cols-12 gap-5 items-center rounded-[24px] bg-[#EBEEEB] hover:bg-[#0A2463] p-5 transition-colors duration-200"
                >
                  <div className="col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                    <SafeImage
                      src={svc.image}
                      alt={svc.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="col-span-7 space-y-2">
                    <p className="text-xs font-medium text-[#605F5E] group-hover:text-[#FFD166] transition-colors">
                      {svc.number} · {svc.category}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0A2463] group-hover:text-white transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#605F5E] group-hover:text-[#EBEEEB]/80 line-clamp-2 transition-colors">
                      {svc.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Part B: Interactive Editorial Showcase of All 12 Veterinary Services */}
          <div className="rounded-[28px] bg-[#EBEEEB] p-6 sm:p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Interactive list of all 12 services */}
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between pb-5 border-b border-[#0A2463]/12 mb-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A2463]">
                    Complete Clinical Service Index
                  </h3>
                  <span className="text-xs font-medium text-[#605F5E]">
                    Select to preview · Click to open page
                  </span>
                </div>

                <div className="divide-y divide-[#0A2463]/10">
                  {VETERINARY_SERVICES.map((service) => {
                    const isSelected = service.slug === activeService.slug;
                    return (
                      <div
                        key={service.slug}
                        onMouseEnter={() => setActiveServiceSlug(service.slug)}
                        className={`py-3.5 px-3 -mx-3 rounded-xl transition-colors duration-150 flex items-center justify-between gap-4 ${
                          isSelected ? 'bg-white' : 'hover:bg-white/60'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveServiceSlug(service.slug)}
                          className="flex items-baseline gap-4 text-left flex-1 min-w-0"
                        >
                          <span
                            className={`font-display text-sm font-bold tabular-nums shrink-0 ${
                              isSelected ? 'text-[#FB3640]' : 'text-[#0A2463]/45'
                            }`}
                          >
                            {service.number}
                          </span>
                          <div className="min-w-0">
                            <span className="font-display text-base sm:text-lg font-semibold text-[#0A2463] block truncate">
                              {service.title}
                            </span>
                            <span className="text-xs text-[#605F5E]">
                              {service.category}
                            </span>
                          </div>
                        </button>
                        <Link
                          to={`/services/${service.slug}`}
                          aria-label={`Open ${service.title} page`}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            isSelected
                              ? 'bg-[#0A2463] text-white hover:bg-[#01BEFE] hover:text-[#0A2463]'
                              : 'text-[#0A2463] hover:text-[#01BEFE]'
                          }`}
                        >
                          Details
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sticky visual spotlight panel */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <div className="bg-white rounded-3xl overflow-hidden border border-[#0A2463]/10 shadow-sm">
                  <div className="aspect-[4/3] overflow-hidden bg-[#0A2463]">
                    <SafeImage
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-7 space-y-4">
                    <p className="text-xs font-medium text-[#605F5E]">
                      {activeService.number} · {activeService.category}
                    </p>
                    <h4 className="font-display text-2xl font-bold text-[#0A2463]">
                      {activeService.title}
                    </h4>
                    <p className="text-sm text-[#605F5E] leading-relaxed">
                      {activeService.heroSummary}
                    </p>
                    <ul className="space-y-2 pt-1 text-sm text-[#0A2463]/85">
                      {activeService.whatItInvolves.slice(0, 2).map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#01BEFE] mt-2 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 flex flex-wrap gap-3">
                      <Link
                        to={`/services/${activeService.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0A2463] hover:bg-[#133587] text-white font-display text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        Explore Service Page
                        <ArrowRight className="w-4 h-4 text-[#01BEFE]" />
                      </Link>
                      <Link
                        to={`/book-appointment?service=${encodeURIComponent(activeService.title)}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        Book Visit
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: MEET OUR VETERINARY DOCTORS — NAVY MEDICAL DIRECTORY */}
      <section className="py-20 lg:py-28 bg-[#0A2463] navy-grid-bg text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#01BEFE] mb-3">
                Our Veterinary Medical Team
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                The People Behind Every Healthy Paw.
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD166] hover:text-[#01BEFE] transition-colors whitespace-nowrap"
            >
              View Full Medical Directory
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Staggered editorial medical portraits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 items-start">
            {VETERINARY_DOCTORS.map((doctor, index) => (
              <Link
                key={doctor.slug}
                to={`/doctors/${doctor.slug}`}
                className={`group block ${index % 2 === 1 ? 'lg:mt-10' : ''}`}
              >
                <div className="relative overflow-hidden rounded-[26px] bg-[#112F7A] aspect-[3/4] mb-5 border border-white/10">
                  <SafeImage
                    src={doctor.image}
                    alt={`${doctor.name}, ${doctor.designation}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-104"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/75 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#EBEEEB]">
                    <span className="font-medium text-[#FFD166]">{doctor.experience}</span>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#01BEFE] group-hover:text-[#0A2463] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[#01BEFE] transition-colors">
                    {doctor.name}, <span className="font-medium text-[#01BEFE]">{doctor.credentials}</span>
                  </h3>
                  <p className="text-sm font-medium text-[#EBEEEB]/90">
                    {doctor.designation}
                  </p>
                  <p className="text-xs text-[#EBEEEB]/65 leading-relaxed">
                    {doctor.specialisation}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE OUR VETERINARY CLINIC — EDITORIAL INFOGRAPHIC STORYTELLING */}
      <section className="py-20 lg:py-28 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <p className="text-sm font-medium text-[#605F5E]">
                Why Pet Parents Trust Everwell
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2463] leading-[1.1]">
                Clinical Depth Without the Clinical Coldness
              </h2>
              <p className="text-base text-[#605F5E] leading-relaxed">
                Every workflow in our hospital is designed around two connected priorities: accurate
                modern veterinary medicine and a calm, transparent experience for the people who
                love their pets most.
              </p>
              <div className="pt-2">
                <CareEcosystemIllustration className="w-full h-auto drop-shadow-sm" />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#0A2463]/12 border-t border-b border-[#0A2463]/12">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-display text-3xl sm:text-4xl font-extrabold text-[#01BEFE] tabular-nums">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A2463]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-[#605F5E] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: VETERINARY FACILITIES & CLINIC GALLERY — ASYMMETRIC ARCHITECTURAL MOSAIC */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#605F5E] mb-2">
                Hospital Spaces &amp; Equipment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2463]">
                Built to Look and Feel Calm From the First Step Inside
              </h2>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EBEEEB] hover:bg-[#0A2463] text-[#0A2463] hover:text-white font-display text-sm font-semibold transition-colors whitespace-nowrap"
            >
              View All 8 Clinic Spaces
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Asymmetrical architectural gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Wide Reception Feature */}
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="lg:col-span-8 group relative overflow-hidden rounded-[28px] aspect-[16/10] bg-[#0A2463] text-left"
            >
              <SafeImage
                src={galleryPreview[0].image}
                alt={galleryPreview[0].imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-[#FFD166]">
                    {galleryPreview[0].category}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {galleryPreview[0].title}
                  </h3>
                </div>
                <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center group-hover:bg-[#01BEFE] group-hover:text-[#0A2463] transition-colors shrink-0">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </button>

            {/* Tall Right Consultation Suite */}
            <button
              type="button"
              onClick={() => setLightboxIndex(2)}
              className="lg:col-span-4 group relative overflow-hidden rounded-[28px] aspect-[4/3] lg:aspect-auto lg:h-full bg-[#0A2463] text-left"
            >
              <SafeImage
                src={galleryPreview[2].image}
                alt={galleryPreview[2].imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-[#01BEFE]">
                    {galleryPreview[2].category}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {galleryPreview[2].title}
                  </h3>
                </div>
                <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center group-hover:bg-[#01BEFE] group-hover:text-[#0A2463] transition-colors shrink-0">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </button>

            {/* Bottom Asymmetric Pair: Diagnostics + Surgery */}
            {[FACILITY_ITEMS[3], FACILITY_ITEMS[4]].map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx === 0 ? 3 : 4)}
                className={`${
                  idx === 0 ? 'lg:col-span-5' : 'lg:col-span-7'
                } group relative overflow-hidden rounded-[28px] aspect-[16/10] bg-[#0A2463] text-left`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/85 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium text-[#FFD166]">{item.category}</span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center group-hover:bg-[#01BEFE] group-hover:text-[#0A2463] transition-colors shrink-0">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: PET HEALTHCARE JOURNEY — INTERACTIVE 5-STEP HORIZONTAL TIMELINE */}
      <section className="py-20 lg:py-28 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#605F5E] mb-2">
              Your Visit Step by Step
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2463]">
              A Calm, Predictable Healthcare Journey
            </h2>
          </div>

          {/* Connected interactive step rail */}
          <div className="relative">
            <div
              className="hidden lg:block absolute top-7 left-8 right-8 h-[2px] bg-[#0A2463]/15"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              {HEALTHCARE_JOURNEY_STEPS.map((item, idx) => {
                const isActive = idx === activeJourneyIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveJourneyIdx(idx)}
                    className={`text-left rounded-2xl p-6 transition-all duration-200 border ${
                      isActive
                        ? 'bg-[#0A2463] text-white border-[#0A2463] shadow-md -translate-y-1'
                        : 'bg-white text-[#0A2463] border-[#0A2463]/10 hover:border-[#01BEFE]'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-xl font-display text-sm font-bold tabular-nums mb-4 ${
                        isActive
                          ? 'bg-[#FFD166] text-[#0A2463]'
                          : 'bg-[#EBEEEB] text-[#0A2463]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3
                      className={`font-display text-lg font-bold leading-snug mb-2 ${
                        isActive ? 'text-white' : 'text-[#0A2463]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isActive ? 'text-[#EBEEEB]/85' : 'text-[#605F5E]'
                      }`}
                    >
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active step detail strip */}
          <div className="mt-8 rounded-2xl bg-white border border-[#0A2463]/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-semibold text-[#01BEFE] tabular-nums">
                Step {HEALTHCARE_JOURNEY_STEPS[activeJourneyIdx].step} of 05 · What to Expect
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A2463]">
                {HEALTHCARE_JOURNEY_STEPS[activeJourneyIdx].title}
              </h3>
              <p className="text-[15px] text-[#605F5E] leading-relaxed">
                {HEALTHCARE_JOURNEY_STEPS[activeJourneyIdx].detail}
              </p>
            </div>
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Start Step 01 Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10: PET PARENT TESTIMONIALS — EDITORIAL STORY SPOTLIGHT */}
      <section className="py-20 lg:py-28 bg-[#0A2463] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-sm font-medium text-[#FFD166] mb-2">
                Voices From Our Community
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Happy Pets. Reassured Pet Parents.
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous pet parent story"
                onClick={() =>
                  setActiveTestimonialIdx((prev) =>
                    prev === 0 ? PET_PARENT_TESTIMONIALS.length - 1 : prev - 1
                  )
                }
                className="w-11 h-11 rounded-xl border border-white/20 hover:border-[#01BEFE] hover:text-[#01BEFE] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next pet parent story"
                onClick={() =>
                  setActiveTestimonialIdx((prev) => (prev + 1) % PET_PARENT_TESTIMONIALS.length)
                }
                className="w-11 h-11 rounded-xl border border-white/20 hover:border-[#01BEFE] hover:text-[#01BEFE] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Editorial spotlight testimonial */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden editorial-soft-cut aspect-[4/3] bg-[#112F7A]">
                <SafeImage
                  src={activeTestimonial.image}
                  alt={activeTestimonial.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <span
                aria-hidden="true"
                className="block font-display text-6xl leading-none text-[#01BEFE]"
              >
                “
              </span>
              <blockquote className="font-display text-2xl sm:text-3xl font-medium text-white leading-snug -mt-4">
                {activeTestimonial.quote}
              </blockquote>
              <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-bold text-white">
                    {activeTestimonial.parentName}
                  </p>
                  <p className="text-sm text-[#EBEEEB]/75">{activeTestimonial.petDetails}</p>
                </div>
                <p className="text-xs font-medium text-[#FFD166]">
                  {activeTestimonial.visitContext}
                </p>
              </div>
            </div>
          </div>

          {/* Story selector tabs */}
          <div className="mt-10 pt-8 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {PET_PARENT_TESTIMONIALS.map((story, idx) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setActiveTestimonialIdx(idx)}
                className={`text-left px-4 py-3 rounded-xl transition-colors ${
                  idx === activeTestimonialIdx
                    ? 'bg-white/12 text-white'
                    : 'text-[#EBEEEB]/60 hover:bg-white/6 hover:text-white'
                }`}
              >
                <span className="block font-display text-sm font-semibold truncate">
                  {story.parentName}
                </span>
                <span className="block text-xs text-[#01BEFE] truncate mt-0.5">
                  {story.petDetails.replace('Pet parent to ', '').replace('Pet parents to ', '')}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: PET HEALTH BLOG — MAGAZINE EDITORIAL LAYOUT */}
      <section className="py-20 lg:py-28 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-sm font-medium text-[#605F5E] mb-2">
                Veterinary Education &amp; Guides
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2463]">
                Better Pet Care Starts with Better Knowledge.
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors whitespace-nowrap"
            >
              Visit Pet Health Blog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive category filter controls */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
            <button
              type="button"
              onClick={() => setSelectedBlogCategory('All')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedBlogCategory === 'All'
                  ? 'bg-[#0A2463] text-white'
                  : 'bg-white text-[#0A2463]/80 hover:text-[#0A2463]'
              }`}
            >
              All Topics
            </button>
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedBlogCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedBlogCategory === category
                    ? 'bg-[#0A2463] text-white'
                    : 'bg-white text-[#0A2463]/80 hover:text-[#0A2463]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Magazine layout: 1 large featured story + structured editorial list */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Link
              to={`/blog/${featuredArticle.slug}`}
              className="lg:col-span-7 group block bg-white rounded-[28px] overflow-hidden border border-[#0A2463]/10"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0A2463]">
                <SafeImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                />
              </div>
              <div className="p-7 sm:p-9 space-y-3.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#605F5E]">
                  <span className="text-[#0A2463] font-semibold">{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors leading-snug">
                  {featuredArticle.title}
                </h3>
                <p className="text-[15px] text-[#605F5E] leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <div className="pt-3 flex items-center justify-between border-t border-[#0A2463]/8">
                  <span className="text-sm font-medium text-[#0A2463]">
                    {featuredArticle.authorName}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB3640]">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>

            <div className="lg:col-span-5 divide-y divide-[#0A2463]/12 border-t border-b border-[#0A2463]/12">
              {(sideArticles.length > 0 ? sideArticles : BLOG_ARTICLES.slice(1, 4)).map((article) => (
                <Link
                  key={article.slug}
                  to={`/blog/${article.slug}`}
                  className="group py-6 first:pt-2 block space-y-2"
                >
                  <div className="flex items-center gap-2 text-xs text-[#605F5E]">
                    <span className="font-semibold text-[#0A2463]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#605F5E] line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <p className="text-xs font-medium text-[#0A2463]/75 pt-1">
                    By {article.authorName}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: APPOINTMENT BOOKING CTA */}
      <AppointmentCtaBand />

      {/* SECTION 13: FAQ SECTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <p className="text-sm font-medium text-[#605F5E]">
                Common Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2463] leading-tight">
                Helpful Answers Before Your Visit
              </h2>
              <p className="text-[15px] text-[#605F5E] leading-relaxed">
                Preparing for your pet’s first consultation or wondering how our preventive and
                urgent services work? Explore our most frequent questions or speak directly with our
                team.
              </p>
              <div className="pt-2 flex flex-col gap-3 items-start">
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
                >
                  Browse Full Searchable FAQ
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] tabular-nums hover:text-[#01BEFE] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FB3640]" />
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={homepageFaqs} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Clinic facility image viewer"
          className="fixed inset-0 z-50 bg-[#0A2463]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#0A2463]">
              <SafeImage
                src={FACILITY_ITEMS[lightboxIndex].image}
                alt={FACILITY_ITEMS[lightboxIndex].imageAlt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close gallery viewer"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0A2463]/80 text-white hover:bg-[#FB3640] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#605F5E]">
                  {FACILITY_ITEMS[lightboxIndex].category}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A2463]">
                  {FACILITY_ITEMS[lightboxIndex].title}
                </h3>
                <p className="text-sm text-[#605F5E] mt-1 max-w-2xl">
                  {FACILITY_ITEMS[lightboxIndex].description}
                </p>
              </div>
              <Link
                to="/facilities"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0A2463] text-white font-display text-sm font-semibold whitespace-nowrap shrink-0"
              >
                All Facilities
                <ArrowRight className="w-4 h-4 text-[#01BEFE]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
