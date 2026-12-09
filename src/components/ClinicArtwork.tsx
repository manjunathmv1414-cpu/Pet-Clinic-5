import React from 'react';

export const ClinicLogoMark: React.FC<{ className?: string; inverted?: boolean }> = ({
  className = 'w-9 h-9',
  inverted = false,
}) => (
  <svg
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="2"
      y="2"
      width="40"
      height="40"
      rx="12"
      fill={inverted ? '#01BEFE' : '#0A2463'}
    />
    {/* Medical cross integrated with organic paw geometry */}
    <path
      d="M22 10.5C23.9 10.5 25.4 12.1 25.4 14C25.4 15.9 23.9 17.5 22 17.5C20.1 17.5 18.6 15.9 18.6 14C18.6 12.1 20.1 10.5 22 10.5Z"
      fill={inverted ? '#0A2463' : '#FFD166'}
    />
    <circle cx="13.5" cy="17.8" r="2.9" fill={inverted ? '#0A2463' : '#01BEFE'} />
    <circle cx="30.5" cy="17.8" r="2.9" fill={inverted ? '#0A2463' : '#01BEFE'} />
    <path
      d="M14.8 29.2C14.8 24.8 18 21.6 22 21.6C26 21.6 29.2 24.8 29.2 29.2C29.2 31.8 27 33.4 24.6 32.8C22.9 32.4 21.1 32.4 19.4 32.8C17 33.4 14.8 31.8 14.8 29.2Z"
      fill={inverted ? '#FFFFFF' : '#EBEEEB'}
    />
    <path
      d="M22 25.1V29.5M19.8 27.3H24.2"
      stroke={inverted ? '#0A2463' : '#FB3640'}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const DimensionalPawAccent: React.FC<{ className?: string }> = ({
  className = 'w-24 h-24',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="pawPadDepth" x1="25" y1="48" x2="95" y2="108" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#01BEFE" />
        <stop offset="100%" stopColor="#0A2463" />
      </linearGradient>
      <linearGradient id="toeMustard" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE194" />
        <stop offset="100%" stopColor="#FFD166" />
      </linearGradient>
    </defs>
    {/* Subtle 3D shadow offset layer */}
    <ellipse cx="64" cy="84" rx="28" ry="22" fill="#0A2463" opacity="0.14" />
    {/* Dimensional toes */}
    <ellipse cx="29" cy="52" rx="11" ry="14" transform="rotate(-18 29 52)" fill="url(#toeMustard)" />
    <ellipse cx="49" cy="34" rx="11" ry="15" transform="rotate(-6 49 34)" fill="#01BEFE" />
    <ellipse cx="73" cy="34" rx="11" ry="15" transform="rotate(6 73 34)" fill="#01BEFE" />
    <ellipse cx="92" cy="52" rx="11" ry="14" transform="rotate(18 92 52)" fill="url(#toeMustard)" />
    {/* Specular rim highlights for subtle 3D depth */}
    <ellipse cx="46" cy="29" rx="3.5" ry="5" transform="rotate(-10 46 29)" fill="#FFFFFF" opacity="0.45" />
    <ellipse cx="70" cy="29" rx="3.5" ry="5" transform="rotate(10 70 29)" fill="#FFFFFF" opacity="0.45" />
    {/* Main pad */}
    <path
      d="M34 80C34 65 45.5 55 60 55C74.5 55 86 65 86 80C86 90.5 77.5 96.5 68.5 94.2C63 92.8 57 92.8 51.5 94.2C42.5 96.5 34 90.5 34 80Z"
      fill="url(#pawPadDepth)"
    />
    <path
      d="M46 66C52 61.5 63 61 70 64.5"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinecap="round"
      opacity="0.35"
    />
  </svg>
);

export const CareEcosystemIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto',
}) => (
  <svg
    viewBox="0 0 520 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Illustration showing Everwell Veterinary Clinic connected care pillars: Consultation, Preventive Screening, Diagnostics, and Parent Communication"
  >
    <defs>
      <linearGradient id="ecoNavy" x1="40" y1="40" x2="480" y2="380" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0A2463" />
        <stop offset="100%" stopColor="#123487" />
      </linearGradient>
      <linearGradient id="ecoBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3DD2FF" />
        <stop offset="100%" stopColor="#01BEFE" />
      </linearGradient>
    </defs>

    {/* Architectural backdrop card */}
    <rect x="16" y="16" width="488" height="388" rx="28" fill="url(#ecoNavy)" />

    {/* Geometric clinical rings */}
    <circle cx="260" cy="210" r="142" stroke="#01BEFE" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="6 6" />
    <circle cx="260" cy="210" r="96" stroke="#EBEEEB" strokeOpacity="0.16" strokeWidth="1.5" />

    {/* Connecting orbital paths */}
    <path d="M126 116 L216 174" stroke="#01BEFE" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    <path d="M394 116 L304 174" stroke="#FFD166" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    <path d="M126 304 L216 246" stroke="#FFD166" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    <path d="M394 304 L304 246" stroke="#FB3640" strokeWidth="2" strokeLinecap="round" opacity="0.85" />

    {/* Center dimensional clinical hub */}
    <circle cx="260" cy="214" r="56" fill="#071B4B" />
    <circle cx="260" cy="210" r="54" fill="url(#ecoBlue)" />
    <circle cx="260" cy="210" r="44" fill="#EBEEEB" />
    {/* Heartbeat + Paw precision mark */}
    <path
      d="M236 212H248L254 198L263 224L270 207L275 212H284"
      stroke="#0A2463"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="260" cy="186" r="4.5" fill="#FB3640" />

    {/* Node 1: Preventive Care */}
    <rect x="48" y="64" width="144" height="72" rx="16" fill="#102F7A" stroke="#01BEFE" strokeOpacity="0.4" />
    <circle cx="76" cy="100" r="14" fill="#01BEFE" />
    <path d="M76 93V107M69 100H83" stroke="#0A2463" strokeWidth="2.4" strokeLinecap="round" />
    <text x="100" y="96" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Outfit, sans-serif">
      Preventive
    </text>
    <text x="100" y="113" fill="#B8D4FF" fontSize="11" fontFamily="DM Sans, sans-serif">
      Annual baselines
    </text>

    {/* Node 2: Diagnostics */}
    <rect x="328" y="64" width="144" height="72" rx="16" fill="#102F7A" stroke="#FFD166" strokeOpacity="0.45" />
    <circle cx="356" cy="100" r="14" fill="#FFD166" />
    <circle cx="356" cy="100" r="5.5" stroke="#0A2463" strokeWidth="2.2" />
    <path d="M360 104L365 109" stroke="#0A2463" strokeWidth="2.2" strokeLinecap="round" />
    <text x="380" y="96" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Outfit, sans-serif">
      Diagnostics
    </text>
    <text x="380" y="113" fill="#B8D4FF" fontSize="11" fontFamily="DM Sans, sans-serif">
      In-house clarity
    </text>

    {/* Node 3: Calm Handling */}
    <rect x="48" y="284" width="144" height="72" rx="16" fill="#102F7A" stroke="#FFD166" strokeOpacity="0.45" />
    <circle cx="76" cy="320" r="14" fill="#FFD166" />
    <path
      d="M71 321C71 317.8 73.2 315.5 76 315.5C78.8 315.5 81 317.8 81 321C81 323.2 79 324.8 76 324.8C73 324.8 71 323.2 71 321Z"
      fill="#0A2463"
    />
    <text x="100" y="316" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Outfit, sans-serif">
      Gentle Rooms
    </text>
    <text x="100" y="333" fill="#B8D4FF" fontSize="11" fontFamily="DM Sans, sans-serif">
      Dog &amp; cat zones
    </text>

    {/* Node 4: Clear Guidance */}
    <rect x="328" y="284" width="144" height="72" rx="16" fill="#102F7A" stroke="#FB3640" strokeOpacity="0.5" />
    <circle cx="356" cy="320" r="14" fill="#FB3640" />
    <path d="M350 320L354.2 324.2L362.5 315.8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <text x="380" y="316" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Outfit, sans-serif">
      Clear Plans
    </text>
    <text x="380" y="333" fill="#B8D4FF" fontSize="11" fontFamily="DM Sans, sans-serif">
      Written follow-up
    </text>
  </svg>
);

export const StethoscopeVectorGraphic: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="6" width="60" height="60" rx="18" fill="#0A2463" />
    <path
      d="M23 19V31C23 37.6 28.4 43 35 43C41.6 43 47 37.6 47 31V19"
      stroke="#01BEFE"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path d="M35 43V51C35 54.3 37.7 57 41 57H46C49.3 57 52 54.3 52 51V45" stroke="#EBEEEB" strokeWidth="3.2" strokeLinecap="round" />
    <circle cx="52" cy="40" r="6" fill="#FFD166" />
    <circle cx="52" cy="40" r="2.2" fill="#0A2463" />
    <circle cx="23" cy="19" r="3" fill="#FB3640" />
    <circle cx="47" cy="19" r="3" fill="#FB3640" />
  </svg>
);

export const NotFoundPetIllustration: React.FC<{ className?: string }> = ({
  className = 'w-72 h-56',
}) => (
  <svg
    viewBox="0 0 320 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Playful architectural veterinary illustration of paw prints leading back home"
  >
    {/* Ground arch */}
    <path d="M36 184C72 152 248 152 284 184" stroke="#0A2463" strokeOpacity="0.14" strokeWidth="2.5" strokeLinecap="round" />
    {/* Dotted trail */}
    <path
      d="M52 156C98 124 148 164 198 118C226 92 252 86 276 88"
      stroke="#01BEFE"
      strokeWidth="3"
      strokeDasharray="7 8"
      strokeLinecap="round"
    />
    {/* 3D Stylized Clinic Compass / Collar Tag */}
    <circle cx="160" cy="96" r="54" fill="#0A2463" />
    <circle cx="160" cy="92" r="48" fill="#FFD166" />
    <circle cx="160" cy="92" r="38" fill="#EBEEEB" />
    {/* Curious paw icon inside */}
    <circle cx="145" cy="82" r="5.5" fill="#0A2463" />
    <circle cx="160" cy="75" r="5.5" fill="#01BEFE" />
    <circle cx="175" cy="82" r="5.5" fill="#0A2463" />
    <path
      d="M146 102C146 95.5 152.2 91 160 91C167.8 91 174 95.5 174 102C174 106.8 169.5 109.5 164.5 108.5C161.5 107.9 158.5 107.9 155.5 108.5C150.5 109.5 146 106.8 146 102Z"
      fill="#FB3640"
    />
    {/* Small accent paw steps */}
    <circle cx="64" cy="148" r="7" fill="#0A2463" opacity="0.85" />
    <circle cx="268" cy="88" r="9" fill="#01BEFE" />
    <path d="M264 88L267 91L273 85" stroke="#0A2463" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
