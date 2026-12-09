import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ClinicMap } from '../components/ClinicMap';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    subject: 'General Clinic Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-[#EBEEEB]">
      {/* Page Hero */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 paw-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-medium text-[#605F5E]">
              Contact Us · Portland Veterinary Hospital
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#0A2463] leading-[1.06]">
              Here Whenever Your Companion Needs Guidance
            </h1>
            <p className="text-base sm:text-lg text-[#605F5E] leading-relaxed">
              Reach our reception nurses by phone, send a non-urgent question below, or find easy
              step-free parking right beside our Pearl District clinic entrance.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Map + Form */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-16">
          {/* Top Contact Strip & Urgent Notice */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 rounded-3xl bg-[#EBEEEB] p-8 space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#0A2463]">Clinic Details</h2>
              <ul className="space-y-5 text-sm text-[#605F5E]">
                <li className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#01BEFE] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-[#0A2463]">Clinic Location</span>
                    <span>{CLINIC_INFO.addressLine1}</span>
                    <br />
                    <span>{CLINIC_INFO.addressLine2}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#01BEFE] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-[#0A2463]">Main Reception</span>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="text-[#0A2463] hover:text-[#01BEFE] font-semibold tabular-nums"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#01BEFE] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-[#0A2463]">Email</span>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-[#0A2463] hover:text-[#01BEFE] font-medium"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#01BEFE] shrink-0 mt-0.5" />
                  <div className="space-y-1 tabular-nums">
                    <span className="block font-semibold text-[#0A2463]">Opening Hours</span>
                    {CLINIC_INFO.hours.map((h) => (
                      <p key={h.days} className="text-xs">
                        <span className="font-medium text-[#0A2463]">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-[#0A2463]/12">
                <p className="text-xs font-semibold text-[#FB3640] uppercase tracking-wider mb-1">
                  Urgent Medical Attention
                </p>
                <p className="text-xs text-[#605F5E] leading-relaxed mb-2">
                  Call our urgent care desk immediately during operating hours so our doctors can
                  prepare before arrival.
                </p>
                <a
                  href={CLINIC_INFO.urgentPhoneHref}
                  className="inline-flex items-center gap-2 font-display text-base font-bold text-[#0A2463] hover:text-[#FB3640] tabular-nums"
                >
                  {CLINIC_INFO.urgentPhone}
                </a>
              </div>
            </div>

            {/* Interactive Google Map */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0A2463]">
                    Interactive Clinic Map
                  </h2>
                  <p className="text-sm text-[#605F5E]">
                    Dedicated ground-floor pet drop-off &amp; complimentary 90-minute client parking.
                  </p>
                </div>
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FB3640] hover:text-[#0A2463] whitespace-nowrap"
                >
                  Book a Visit Online
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <ClinicMap />
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-[#0A2463]/12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="font-display text-3xl font-bold text-[#0A2463]">
                Send Our Team a Message
              </h2>
              <p className="text-[15px] text-[#605F5E] leading-relaxed">
                Questions about transferring prior records, vaccine schedules, dental estimates, or
                cat-friendly arrival options? Write to us and a client-care nurse will respond
                within one business day.
              </p>
            </div>

            <div className="lg:col-span-8">
              {submitted ? (
                <div className="rounded-3xl bg-[#EBEEEB] p-8 sm:p-10 space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#01BEFE]" />
                  <h3 className="font-display text-2xl font-bold text-[#0A2463]">
                    Thank You, {form.name}
                  </h3>
                  <p className="text-[15px] text-[#605F5E]">
                    Your enquiry regarding <span className="font-semibold text-[#0A2463]">{form.subject}</span> has been
                    received. Our clinic reception team will reply to{' '}
                    <span className="font-semibold text-[#0A2463]">{form.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        subject: 'General Clinic Enquiry',
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#0A2463] text-white font-display text-sm font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-3xl bg-[#EBEEEB] p-7 sm:p-10 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#0A2463]/15 text-sm text-[#0A2463] focus:border-[#01BEFE] focus:outline-none"
                        placeholder="Full name"
                      />
                      {errors.name && <p className="text-xs text-[#FB3640] mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#0A2463]/15 text-sm text-[#0A2463] focus:border-[#01BEFE] focus:outline-none"
                        placeholder="you@example.com"
                      />
                      {errors.email && <p className="text-xs text-[#FB3640] mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#0A2463]/15 text-sm text-[#0A2463] focus:border-[#01BEFE] focus:outline-none"
                        placeholder="(503) 555-0142"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                        Topic
                      </label>
                      <select
                        id="contact-subject"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#0A2463]/15 text-sm text-[#0A2463] focus:border-[#01BEFE] focus:outline-none"
                      >
                        <option>General Clinic Enquiry</option>
                        <option>Transferring Medical Records</option>
                        <option>Preventive &amp; Vaccination Question</option>
                        <option>Surgical or Dental Estimate Request</option>
                        <option>Prescription &amp; Nutrition Refill</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0A2463] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can our veterinary team help you and your pet?"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#0A2463]/15 text-sm text-[#0A2463] focus:border-[#01BEFE] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="text-xs text-[#FB3640] mt-1">{errors.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0A2463] hover:bg-[#133587] text-white font-display text-sm font-semibold transition-colors"
                  >
                    Send Enquiry
                    <ArrowRight className="w-4 h-4 text-[#01BEFE]" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
