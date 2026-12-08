import React from 'react';

interface CineSphereLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CineSphereLogo: React.FC<CineSphereLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const heightClass =
    size === 'sm' ? 'h-7' : size === 'lg' ? 'h-10' : 'h-8';

  return (
    <span
      className={`inline-flex items-center select-none whitespace-nowrap ${heightClass} ${className}`}
      aria-label="CineSphere"
    >
      <svg
        viewBox="0 0 226 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        role="img"
        aria-label="CineSphere Logo"
      >
        <defs>
          <linearGradient id="cs-purple-arc" x1="2" y1="6" x2="34" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A94DFF" />
            <stop offset="55%" stopColor="#8500FF" />
            <stop offset="100%" stopColor="#5C00B8" />
          </linearGradient>
          <linearGradient id="cs-purple-inner" x1="10" y1="12" x2="28" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C88BFF" />
            <stop offset="100%" stopColor="#7200DB" />
          </linearGradient>
          <filter id="cs-subtle-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Stylized purple crescent "C" emblem matching reference */}
        <g filter="url(#cs-subtle-glow)">
          {/* Outer dramatic crescent C */}
          <path
            d="M30.5 11.2C27.5 7.7 23.1 5.6 18.2 5.8C9.4 6.1 2.8 13.7 3 23.8C3.2 33.8 10.1 41.8 19 41.8C24.1 41.8 28.2 39.6 31.1 35.9C28.5 37.9 25.4 38.9 22.1 38.8C14.3 38.6 8.3 32.1 8.2 23.8C8.1 15.6 13.9 9.1 21.7 8.9C25 8.8 28.1 9.7 30.5 11.2Z"
            fill="url(#cs-purple-arc)"
          />
          {/* Inner thin orbital arc */}
          <path
            d="M27.2 14.8C25.4 13.1 23 12.1 20.4 12.2C14.7 12.4 10.4 17.3 10.5 23.8C10.6 30.2 15 35.2 20.8 35.2C23.5 35.2 25.8 34.2 27.6 32.5C25.9 33.4 23.9 33.8 21.9 33.7C17.2 33.5 13.7 29.2 13.7 23.8C13.7 18.4 17.2 14.1 21.9 13.9C23.8 13.8 25.6 14.1 27.2 14.8Z"
            fill="url(#cs-purple-inner)"
            opacity="0.92"
          />
        </g>

        {/* Elegant white serif wordmark paired cleanly with stylized C */}
        <text
          x="29"
          y="30.5"
          fill="#FFFFFF"
          fontFamily="'Cormorant Garamond', 'Cinzel', Georgia, serif"
          fontSize="24"
          fontWeight="600"
          letterSpacing="0.4"
        >
          ine
        </text>
        <text
          x="59"
          y="31.5"
          fill="#FFFFFF"
          fontFamily="'Cormorant Garamond', 'Cinzel', Georgia, serif"
          fontSize="27.5"
          fontWeight="700"
          letterSpacing="0.3"
        >
          S
        </text>
        <text
          x="74"
          y="30.5"
          fill="#FFFFFF"
          fontFamily="'Cormorant Garamond', 'Cinzel', Georgia, serif"
          fontSize="24"
          fontWeight="600"
          letterSpacing="0.4"
        >
          phere
        </text>
      </svg>
    </span>
  );
};
