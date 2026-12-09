import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-[#EBEEEB] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[28px] border border-[#0A2463]/10 p-8 sm:p-12 lg:p-14 space-y-8">
          <header className="space-y-3 border-b border-[#0A2463]/12 pb-6">
            <p className="text-xs font-medium text-[#605F5E]">
              Legal &amp; Client Privacy · Last Updated November 2026
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2463]">
              Privacy Policy
            </h1>
          </header>

          <section className="space-y-3 text-[15px] text-[#605F5E] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0A2463]">
              1. Information We Collect
            </h2>
            <p>
              When you request a veterinary appointment, submit a clinic enquiry, or bring your
              companion to {CLINIC_INFO.name}, we collect contact details (such as your name, email
              address, and phone number) together with pet health details needed to deliver safe
              clinical care.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[#605F5E] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0A2463]">
              2. How We Use Client &amp; Patient Information
            </h2>
            <p>
              We use your information exclusively to schedule consultations, coordinate preventive
              reminders, maintain accurate veterinary medical records, communicate diagnostic
              results, and coordinate specialist or emergency hospital referrals when requested. We
              never sell or rent client contact data to third parties.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[#605F5E] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0A2463]">
              3. Embedded Google Maps Services
            </h2>
            <p>
              Our Contact Us page integrates Google Maps Platform features to help you locate our
              clinic and plan directions. Use of Google Maps features on this site is governed by
              the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0A2463] font-semibold underline decoration-[#01BEFE]"
              >
                Google Maps/Google Earth Additional Terms of Service
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0A2463] font-semibold underline decoration-[#01BEFE]"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[#605F5E] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0A2463]">
              4. Access &amp; Record Requests
            </h2>
            <p>
              Pet parents may request copies of their companion’s vaccination certificates or
              medical history at any time by contacting{' '}
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="text-[#0A2463] font-semibold underline decoration-[#01BEFE]"
              >
                {CLINIC_INFO.email}
              </a>{' '}
              or calling {CLINIC_INFO.phone}.
            </p>
          </section>

          <div className="pt-4 border-t border-[#0A2463]/10">
            <Link
              to="/contact"
              className="text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
            >
              Contact our clinic desk with privacy questions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TermsConditionsPage: React.FC = () => {
  return (
    <div className="bg-[#EBEEEB] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[28px] border border-[#0A2463]/10 p-8 sm:p-12 lg:p-14 space-y-8">
          <header className="space-y-3 border-b border-[#0A2463]/12 pb-6">
            <p className="text-xs font-medium text-[#605F5E]">
              Clinic Service Terms · Last Updated November 2026
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A2463]">
              Terms and Conditions
            </h1>
          </header>

          <section className="space-y-3 text-[15px] text-[#605F5E] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0A2463]">
              1. Educational Website Content
            </h2>
            <p>
              Articles, FAQs, and service descriptions published on the {CLINIC_INFO.name} website
              are intended for general pet-health education and do not substitute for an in-person
              physical examination or diagnosis by a licensed veterinarian.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[#605F5E] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0A2463]">
              2. Appointments &amp; Rescheduling
            </h2>
            <p>
              Online appointment requests represent preferred visit windows until confirmed by our
              reception team. If you need to reschedule or cancel a confirmed appointment, we kindly
              ask for at least 24 hours’ notice so another pet in need of care can be seen.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[#605F5E] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0A2463]">
              3. Treatment Estimates &amp; Consent
            </h2>
            <p>
              Written clinical estimates are provided prior to diagnostic testing, dental
              procedures, and surgery. Informed consent is obtained from the pet’s authorised owner
              or guardian before anaesthesia or hospital admission.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[#605F5E] leading-relaxed">
            <h2 className="font-display text-xl font-bold text-[#0A2463]">
              4. Third-Party Map Features
            </h2>
            <p>
              Interactive location maps displayed on this website utilize Google Maps Platform and
              are subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0A2463] font-semibold underline decoration-[#01BEFE]"
              >
                Google Maps End User Additional Terms of Service
              </a>
              .
            </p>
          </section>

          <div className="pt-4 border-t border-[#0A2463]/10">
            <Link
              to="/book-appointment"
              className="text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
            >
              Proceed to Appointment Booking
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
