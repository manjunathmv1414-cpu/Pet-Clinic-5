import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, Phone, Clock, CalendarDays, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO, VETERINARY_SERVICES, VETERINARY_DOCTORS } from '../data/clinicData';

const TIME_SLOTS = [
  '08:30 AM',
  '09:30 AM',
  '11:00 AM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '05:45 PM',
];

const PET_TYPES = ['Dog', 'Cat', 'Puppy', 'Kitten', 'Multiple Pets'];

interface BookingFormState {
  parentName: string;
  phone: string;
  email: string;
  petName: string;
  petType: string;
  preferredDoctor: string;
  appointmentDate: string;
  preferredTime: string;
  reason: string;
  notes: string;
}

export const BookingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const initialService = searchParams.get('service') || VETERINARY_SERVICES[0].title;
  const initialDoctor = searchParams.get('doctor') || 'First Available Doctor';

  const [form, setForm] = useState<BookingFormState>({
    parentName: '',
    phone: '',
    email: '',
    petName: '',
    petType: 'Dog',
    preferredDoctor: initialDoctor,
    appointmentDate: '',
    preferredTime: TIME_SLOTS[1],
    reason: initialService,
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the pet parent’s full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.petName.trim().length < 1) {
      nextErrors.petName = 'Please enter your pet’s name.';
    }
    if (!form.appointmentDate) {
      nextErrors.appointmentDate = 'Please select a preferred appointment date.';
    } else if (form.appointmentDate < todayIso) {
      nextErrors.appointmentDate = 'Appointment date cannot be in the past.';
    }
    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please choose a preferred time window.';
    }
    if (!form.reason) {
      nextErrors.reason = 'Please select a reason for consultation.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setConfirmationRef(`EVW-${randomCode}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateField = <K extends keyof BookingFormState>(key: K, value: BookingFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <div className="bg-[#EBEEEB] min-h-screen py-12 lg:py-20 paw-grid-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context & Reassurance Column */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <p className="text-sm font-medium text-[#605F5E]">
              Appointment Request · Everwell Veterinary Clinic
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A2463] leading-[1.08]">
              Book a Veterinary Consultation
            </h1>
            <p className="text-[15px] text-[#605F5E] leading-relaxed">
              Reserve an unhurried 30–45 minute appointment window. Our reception nurses confirm
              every request promptly and prepare a calm dog or feline room ahead of your arrival.
            </p>

            <div className="rounded-2xl bg-[#0A2463] text-white p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#FFD166] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-bold text-[#FFD166]">
                    Need Same-Day Urgent Care?
                  </p>
                  <p className="text-xs text-[#EBEEEB]/85 mt-1 leading-relaxed">
                    For sudden injuries, acute vomiting, or suspected toxin exposure, please call
                    our urgent triage desk directly rather than waiting for online confirmation.
                  </p>
                  <a
                    href={CLINIC_INFO.urgentPhoneHref}
                    className="inline-block mt-2 font-display text-base font-bold text-[#01BEFE] hover:text-white tabular-nums"
                  >
                    {CLINIC_INFO.urgentPhone}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#0A2463]/10 p-6 space-y-3 text-sm">
              <div className="flex items-center gap-2.5 text-[#0A2463] font-semibold">
                <Clock className="w-4 h-4 text-[#01BEFE]" />
                <span>Clinic Hours</span>
              </div>
              <div className="space-y-1.5 text-xs text-[#605F5E] tabular-nums">
                {CLINIC_INFO.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-3">
                    <span className="font-medium text-[#0A2463]">{row.days}</span>
                    <span className="text-right">{row.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Form or Confirmation Card */}
          <div className="lg:col-span-8">
            {confirmationRef ? (
              <div className="rounded-[28px] bg-white border border-[#0A2463]/12 p-8 sm:p-12 space-y-8 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#01BEFE]/20 text-[#0A2463] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-[#0A2463]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#01BEFE] uppercase tracking-wider">
                      Booking Request Confirmed · Reference {confirmationRef}
                    </p>
                    <h2 className="font-display text-3xl font-bold text-[#0A2463] mt-1">
                      We Look Forward to Welcoming {form.petName}!
                    </h2>
                    <p className="text-[15px] text-[#605F5E] mt-2 leading-relaxed">
                      A confirmation copy has been prepared for{' '}
                      <span className="font-medium text-[#0A2463]">{form.email}</span>. Our
                      reception team will confirm any pre-visit notes via phone or email shortly.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#EBEEEB] p-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div>
                    <span className="block text-xs text-[#605F5E]">Pet Parent</span>
                    <span className="font-semibold text-[#0A2463]">{form.parentName}</span>
                    <span className="block text-xs text-[#605F5E] tabular-nums">{form.phone}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#605F5E]">Patient Details</span>
                    <span className="font-semibold text-[#0A2463]">
                      {form.petName} ({form.petType})
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#605F5E]">Preferred Date &amp; Time</span>
                    <span className="font-semibold text-[#0A2463] tabular-nums">
                      {form.appointmentDate} · {form.preferredTime}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#605F5E]">Consultation &amp; Clinician</span>
                    <span className="font-semibold text-[#0A2463]">{form.reason}</span>
                    <span className="block text-xs text-[#605F5E]">{form.preferredDoctor}</span>
                  </div>
                  {form.notes.trim() && (
                    <div className="sm:col-span-2 pt-2 border-t border-[#0A2463]/10">
                      <span className="block text-xs text-[#605F5E]">Additional Notes</span>
                      <span className="text-[#0A2463]">{form.notes}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmationRef(null);
                      setForm((prev) => ({
                        ...prev,
                        petName: '',
                        appointmentDate: '',
                        notes: '',
                      }));
                    }}
                    className="px-6 py-3 rounded-xl bg-[#0A2463] text-white font-display text-sm font-semibold hover:bg-[#133587] transition-colors"
                  >
                    Book Another Pet
                  </button>
                  <Link
                    to="/"
                    className="px-6 py-3 rounded-xl border border-[#0A2463]/15 text-[#0A2463] font-display text-sm font-semibold hover:border-[#01BEFE] transition-colors"
                  >
                    Return to Homepage
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[28px] bg-white border border-[#0A2463]/10 p-7 sm:p-10 space-y-8 shadow-sm"
              >
                {/* Pet Parent Contact Info */}
                <fieldset className="space-y-5">
                  <legend className="font-display text-xl font-bold text-[#0A2463] pb-3 border-b border-[#0A2463]/10 w-full">
                    01. Pet Parent Contact Details
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="parentName" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Pet Parent&apos;s Full Name *
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        required
                        value={form.parentName}
                        onChange={(e) => updateField('parentName', e.target.value)}
                        placeholder="e.g., Claire Bennett"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2463] bg-[#F7F8F7] focus:bg-white focus:outline-none ${
                          errors.parentName ? 'border-[#FB3640]' : 'border-[#0A2463]/15 focus:border-[#01BEFE]'
                        }`}
                      />
                      {errors.parentName && (
                        <p role="alert" className="text-xs text-[#FB3640] font-medium mt-1">
                          {errors.parentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="(503) 555-0142"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2463] bg-[#F7F8F7] focus:bg-white focus:outline-none ${
                          errors.phone ? 'border-[#FB3640]' : 'border-[#0A2463]/15 focus:border-[#01BEFE]'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="text-xs text-[#FB3640] font-medium mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="claire@example.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2463] bg-[#F7F8F7] focus:bg-white focus:outline-none ${
                          errors.email ? 'border-[#FB3640]' : 'border-[#0A2463]/15 focus:border-[#01BEFE]'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="text-xs text-[#FB3640] font-medium mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                </fieldset>

                {/* Pet Information */}
                <fieldset className="space-y-5">
                  <legend className="font-display text-xl font-bold text-[#0A2463] pb-3 border-b border-[#0A2463]/10 w-full">
                    02. About Your Pet
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="petName" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Pet&apos;s Name *
                      </label>
                      <input
                        id="petName"
                        type="text"
                        required
                        value={form.petName}
                        onChange={(e) => updateField('petName', e.target.value)}
                        placeholder="e.g., Milo"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2463] bg-[#F7F8F7] focus:bg-white focus:outline-none ${
                          errors.petName ? 'border-[#FB3640]' : 'border-[#0A2463]/15 focus:border-[#01BEFE]'
                        }`}
                      />
                      {errors.petName && (
                        <p role="alert" className="text-xs text-[#FB3640] font-medium mt-1">
                          {errors.petName}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Pet Type *
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {PET_TYPES.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => updateField('petType', type)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                              form.petType === type
                                ? 'bg-[#0A2463] text-white'
                                : 'bg-[#EBEEEB] text-[#0A2463] hover:bg-[#01BEFE]/25'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </fieldset>

                {/* Appointment Schedule & Reason */}
                <fieldset className="space-y-5">
                  <legend className="font-display text-xl font-bold text-[#0A2463] pb-3 border-b border-[#0A2463]/10 w-full">
                    03. Consultation &amp; Schedule Preferences
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="reason" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Reason for Consultation *
                      </label>
                      <select
                        id="reason"
                        value={form.reason}
                        onChange={(e) => updateField('reason', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#0A2463]/15 text-sm text-[#0A2463] bg-[#F7F8F7] focus:bg-white focus:border-[#01BEFE] focus:outline-none"
                      >
                        {VETERINARY_SERVICES.map((svc) => (
                          <option key={svc.slug} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="preferredDoctor" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Preferred Veterinarian
                      </label>
                      <select
                        id="preferredDoctor"
                        value={form.preferredDoctor}
                        onChange={(e) => updateField('preferredDoctor', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#0A2463]/15 text-sm text-[#0A2463] bg-[#F7F8F7] focus:bg-white focus:border-[#01BEFE] focus:outline-none"
                      >
                        <option value="First Available Doctor">First Available Doctor</option>
                        {VETERINARY_DOCTORS.map((doc) => (
                          <option key={doc.slug} value={doc.name}>
                            {doc.name}, {doc.credentials} — {doc.shortBio.split(' ')[0] === 'Leads' ? 'Surgery' : doc.designation.split('&')[0].trim()}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="appointmentDate" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Appointment Date *
                      </label>
                      <div className="relative">
                        <input
                          id="appointmentDate"
                          type="date"
                          min={todayIso}
                          required
                          value={form.appointmentDate}
                          onChange={(e) => updateField('appointmentDate', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border text-sm text-[#0A2463] bg-[#F7F8F7] focus:bg-white focus:outline-none tabular-nums ${
                            errors.appointmentDate
                              ? 'border-[#FB3640]'
                              : 'border-[#0A2463]/15 focus:border-[#01BEFE]'
                          }`}
                        />
                      </div>
                      {errors.appointmentDate && (
                        <p role="alert" className="text-xs text-[#FB3640] font-medium mt-1">
                          {errors.appointmentDate}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <span className="block text-sm font-semibold text-[#0A2463] mb-2">
                        Preferred Time Window *
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => updateField('preferredTime', slot)}
                            className={`px-4 py-2.5 rounded-xl text-xs font-semibold tabular-nums transition-colors ${
                              form.preferredTime === slot
                                ? 'bg-[#01BEFE] text-[#0A2463]'
                                : 'bg-[#EBEEEB] text-[#0A2463] hover:bg-[#0A2463]/10'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="notes" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Additional Notes or Symptoms (Optional)
                      </label>
                      <textarea
                        id="notes"
                        rows={4}
                        value={form.notes}
                        onChange={(e) => updateField('notes', e.target.value)}
                        placeholder="Share any symptoms, anxiety cues, favourite treats, or questions you would like your doctor to know in advance..."
                        className="w-full px-4 py-3 rounded-xl border border-[#0A2463]/15 text-sm text-[#0A2463] bg-[#F7F8F7] focus:bg-white focus:border-[#01BEFE] focus:outline-none"
                      />
                    </div>
                  </div>
                </fieldset>

                <div className="pt-4 border-t border-[#0A2463]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#605F5E] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#01BEFE] shrink-0" />
                    No upfront payment required to request your visit.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-base font-semibold transition-all duration-150 shadow-sm whitespace-nowrap"
                  >
                    <CalendarDays className="w-4 h-4" />
                    Confirm Appointment Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
