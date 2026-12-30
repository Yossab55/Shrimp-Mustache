import React from 'react';

interface ShrimpMascotProps {
  className?: string;
  size?: number;
}

/**
 * Custom inline SVG mascot: a cool shrimp wearing a bold handlebar mustache
 * (شنب الجمبري!) and scholar graduation cap + glasses.
 */
export const ShrimpMascot: React.FC<ShrimpMascotProps> = ({ className = '', size = 56 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Shrimp Mascot with Mustache"
      role="img"
    >
      {/* Warm outer halo */}
      <circle cx="48" cy="48" r="45" fill="var(--bg-callout)" stroke="var(--border-subtle)" strokeWidth="2.5" />

      {/* Graduation Cap (Scholar Vibe) */}
      <path d="M48 11L74 21.5L48 32L22 21.5L48 11Z" fill="var(--ink-primary)" />
      <path
        d="M34 26.5V35C34 38 40.2 40.5 48 40.5C55.8 40.5 62 38 62 35V26.5"
        fill="var(--ink-secondary)"
      />
      {/* Cap Gold/Coral Tassel */}
      <path d="M69 23.5V36" stroke="var(--accent-tertiary)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="69" cy="37.5" r="3" fill="var(--accent-primary)" />

      {/* Shrimp Antennae */}
      <path
        d="M35 39C25 33 17 36 14 43"
        stroke="var(--accent-primary)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M61 39C71 33 79 36 82 43"
        stroke="var(--accent-primary)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M37 42C29 39 23 42 20 47"
        stroke="var(--accent-secondary)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M59 42C67 39 73 42 76 47"
        stroke="var(--accent-secondary)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Curved Shrimp Shell Body + Tail */}
      <path
        d="M30 53C30 41 38 35 48 35C58 35 66 41 66 53C66 64.5 58.5 73 48.5 76.5C39.5 79.5 32 84.5 25.5 83C28.5 78.5 31 74 35.5 72C31 67.5 30 60 30 53Z"
        fill="var(--accent-primary)"
      />
      {/* Tail Fins */}
      <path d="M25.5 83L17.5 86.5L22.5 76.5L28.5 78.5L25.5 83Z" fill="var(--accent-secondary)" />
      <path d="M35.5 73L29.5 84.5L38.5 81L40.5 75L35.5 73Z" fill="var(--accent-tertiary)" />

      {/* Shell Segment Highlights */}
      <path
        d="M33.5 62C41 65 55 65 62.5 62"
        stroke="#FFF8F3"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M36 69C42.5 71.5 52.5 71.5 59 69"
        stroke="#FFF8F3"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Scholar Glasses */}
      <circle cx="40.5" cy="46.5" r="5.5" fill="#FFFFFF" stroke="var(--ink-primary)" strokeWidth="2.2" />
      <circle cx="55.5" cy="46.5" r="5.5" fill="#FFFFFF" stroke="var(--ink-primary)" strokeWidth="2.2" />
      <line x1="46" y1="46.5" x2="50" y2="46.5" stroke="var(--ink-primary)" strokeWidth="2.2" />
      {/* Pupils */}
      <circle cx="41.5" cy="46.5" r="2.2" fill="#241411" />
      <circle cx="56.5" cy="46.5" r="2.2" fill="#241411" />
      {/* Eye Sparkle */}
      <circle cx="42.4" cy="45.6" r="0.8" fill="#FFFFFF" />
      <circle cx="57.4" cy="45.6" r="0.8" fill="#FFFFFF" />

      {/* Bold Signature Handlebar Mustache (شنب الجمبري!) */}
      <path
        d="M48 53.5C44.2 50.8 38.2 51.2 34 54.4C31 56.8 27.6 55.9 27 53.2C26.7 58 32 60.4 37.6 58.6C42.2 57.1 45.8 56.4 48 57.4C50.2 56.4 53.8 57.1 58.4 58.6C64 60.4 69.3 58 69 53.2C68.4 55.9 65 56.8 62 54.4C57.8 51.2 51.8 50.8 48 53.5Z"
        fill="#241411"
        stroke="#FFF8F3"
        strokeWidth="0.9"
      />
    </svg>
  );
};
