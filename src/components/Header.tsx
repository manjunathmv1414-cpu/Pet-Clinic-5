import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ClinicLogoMark } from './ClinicArtwork';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Veterinary Services', to: '/services' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Pet Health Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Compact urgent & hours utility strip — hidden on small screens to respect mobile sticky height budget */}
      <div className="hidden md:block bg-[#0A2463] text-[#EBEEEB] text-xs">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-[#EBEEEB]/85 whitespace-nowrap">
            <span>{CLINIC_INFO.fullAddress}</span>
            <span aria-hidden="true" className="text-[#01BEFE]">·</span>
            <span className="tabular-nums">Mon–Fri 08:00–19:00 · Sat 09:00–17:00</span>
          </div>
          <div className="flex items-center gap-5 whitespace-nowrap">
            <a
              href={CLINIC_INFO.phoneHref}
              className="hover:text-[#01BEFE] transition-colors font-medium tabular-nums"
            >
              Clinic Desk: {CLINIC_INFO.phone}
            </a>
            <span aria-hidden="true" className="text-white/25">|</span>
            <a
              href={CLINIC_INFO.urgentPhoneHref}
              className="text-[#FFD166] hover:text-white transition-colors font-semibold tabular-nums"
            >
              Same-Day Urgent Care: {CLINIC_INFO.urgentPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar */}
      <div
        className={`transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#0A2463]/10 shadow-sm'
            : 'bg-[#EBEEEB]/95 backdrop-blur-sm border-[#0A2463]/8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Zone 1: Brand lockup (single-line wordmark) */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
            aria-label="Everwell Veterinary Clinic home"
          >
            <ClinicLogoMark className="w-9 h-9 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display text-lg lg:text-xl font-bold tracking-tight text-[#0A2463]">
              Everwell Vet
            </span>
          </Link>

          {/* Zone 2: Clean typographic navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6 text-[14px] font-medium text-[#0A2463]"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0A2463] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[#01BEFE]'
                      : 'text-[#0A2463]/80 hover:text-[#01BEFE]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Compact desktop nav for lg screens (1024-1279px) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex xl:hidden items-center gap-4 text-[13px] font-medium text-[#0A2463]"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0A2463] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[#01BEFE]'
                      : 'text-[#0A2463]/80 hover:text-[#01BEFE]'
                  }`
                }
              >
                {item.label === 'Veterinary Services'
                  ? 'Services'
                  : item.label === 'Pet Health Blog'
                    ? 'Blog'
                    : item.label === 'Contact Us'
                      ? 'Contact'
                      : item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book-appointment"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#FB3640] hover:bg-[#E12731] text-white font-display text-sm font-semibold tracking-tight transition-all duration-150 shadow-sm hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Book an Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#0A2463]/15 text-[#0A2463] hover:border-[#01BEFE] hover:text-[#01BEFE] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#0A2463]/12 shadow-lg">
          <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-3 px-3 rounded-xl font-display text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EBEEEB] text-[#0A2463] font-semibold'
                      : 'text-[#0A2463]/85 hover:bg-[#EBEEEB]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-4 pt-4 border-t border-[#0A2463]/10 flex flex-col gap-3">
              <Link
                to="/book-appointment"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-[#FB3640] text-white font-display text-sm font-semibold"
              >
                Book an Appointment
              </Link>
              <a
                href={CLINIC_INFO.urgentPhoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A2463] text-white text-sm font-medium tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FFD166]" />
                Urgent Care: {CLINIC_INFO.urgentPhone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
