import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO, VETERINARY_SERVICES } from '../data/clinicData';
import { ClinicLogoMark } from './ClinicArtwork';

export const Footer: React.FC = () => {
  const featuredFooterServices = VETERINARY_SERVICES.slice(0, 8);

  return (
    <footer className="bg-[#0A2463] text-[#EBEEEB] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-white/12">
          {/* Clinic Brand & Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <ClinicLogoMark inverted className="w-10 h-10" />
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                Everwell Vet
              </span>
            </Link>
            <p className="text-[#EBEEEB]/80 text-[15px] leading-relaxed max-w-sm">
              A modern boutique veterinary hospital pairing unhurried preventive medicine, in-house
              diagnostics, and gentle surgical care for Portland’s dogs and cats.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Book an Appointment
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={CLINIC_INFO.urgentPhoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#01BEFE]/45 text-[#01BEFE] hover:bg-[#01BEFE] hover:text-[#0A2463] font-display text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
              >
                Urgent Line
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#FFD166]">
              Clinic Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBEEEB]/80">
              <li><Link to="/" className="hover:text-[#01BEFE] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#01BEFE] transition-colors">About Us</Link></li>
              <li><Link to="/doctors" className="hover:text-[#01BEFE] transition-colors">Our Doctors</Link></li>
              <li><Link to="/facilities" className="hover:text-[#01BEFE] transition-colors">Facilities &amp; Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-[#01BEFE] transition-colors">Pet Health Blog</Link></li>
              <li><Link to="/faq" className="hover:text-[#01BEFE] transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-[#01BEFE] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Veterinary Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#FFD166]">
              Veterinary Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EBEEEB]/80">
              {featuredFooterServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#01BEFE] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/services"
                  className="text-[#01BEFE] hover:text-[#FFD166] font-medium inline-flex items-center gap-1 transition-colors"
                >
                  View all 12 services
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#FFD166]">
              Visit &amp; Opening Hours
            </h3>
            <ul className="space-y-3.5 text-sm text-[#EBEEEB]/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#01BEFE] shrink-0 mt-0.5" />
                <span>
                  {CLINIC_INFO.addressLine1}
                  <br />
                  {CLINIC_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#01BEFE] shrink-0" />
                <a href={CLINIC_INFO.phoneHref} className="hover:text-[#01BEFE] transition-colors tabular-nums">
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#01BEFE] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-[#01BEFE] transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3 pt-1">
                <Clock className="w-4 h-4 text-[#FFD166] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-[#EBEEEB]/80 tabular-nums">
                  {CLINIC_INFO.hours.map((row) => (
                    <div key={row.days}>
                      <span className="text-white font-medium">{row.days}:</span> {row.time}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet legal bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EBEEEB]/65">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#01BEFE] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#01BEFE] transition-colors">
              Terms and Conditions
            </Link>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#01BEFE] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#01BEFE] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
