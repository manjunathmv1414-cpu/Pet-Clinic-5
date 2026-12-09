import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0A2463] text-[#EBEEEB] p-6 text-center ${className}`}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#01BEFE]"
        >
          <circle cx="15" cy="17" r="4.5" fill="currentColor" opacity="0.9" />
          <circle cx="24" cy="12" r="4.5" fill="currentColor" />
          <circle cx="33" cy="17" r="4.5" fill="currentColor" opacity="0.9" />
          <path
            d="M15.5 31.5C15.5 26.2 19.3 22 24 22C28.7 22 32.5 26.2 32.5 31.5C32.5 35.1 29.6 37 26.5 36.2C24.9 35.8 23.1 35.8 21.5 36.2C18.4 37 15.5 35.1 15.5 31.5Z"
            fill="#FFD166"
          />
        </svg>
        <span className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
