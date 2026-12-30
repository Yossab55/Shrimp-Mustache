import React from 'react';

interface ShrimpMascotProps {
  className?: string;
  size?: number;
}

/**
 * Custom side-profile inline SVG mascot:
 * A dapper scholar shrimp seen from the side, wearing a tilted graduation cap
 * and monocle, with his articulated pincer claw playfully twirling his handlebar mustache!
 */
export const ShrimpMascot: React.FC<ShrimpMascotProps> = ({ className = '', size = 56 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Side-profile Shrimp Mascot twirling its mustache"
      role="img"
    >
      {/* Warm circular badge backdrop */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="var(--bg-callout)"
        stroke="var(--border-subtle)"
        strokeWidth="2.8"
      />

      {/* Subtle inner glow ring */}
      <circle
        cx="60"
        cy="60"
        r="50"
        stroke="var(--accent-secondary)"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.35"
      />

      {/* Long Sweeping Shrimp Antennae (Whiskers) */}
      <path
        d="M84 44 C101 35, 107 24, 96 16"
        stroke="var(--accent-primary)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M86 47 C106 43, 111 33, 105 23"
        stroke="var(--accent-secondary)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Small Walking Legs (Pereiopods) tucked on belly curve */}
      <path
        d="M52 72 L59 76 L56 81"
        stroke="var(--accent-secondary)"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 79 L54 83 L51 87"
        stroke="var(--accent-secondary)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tail Fan (Uropods) */}
      <path
        d="M47 93 L62 94 C66 96, 65 101, 58 101 L46 97 Z"
        fill="var(--accent-secondary)"
        stroke="#241411"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M45 95 L56 102 C57 106, 51 108, 46 104 L41 97 Z"
        fill="var(--accent-tertiary)"
        stroke="#241411"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M42 94 L43 105 C39 107, 34 103, 36 97 L40 92 Z"
        fill="var(--accent-primary)"
        stroke="#241411"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Side-Profile Curved Shrimp Body + Pointed Rostrum */}
      <path
        d="M48 31
           C61 25, 79 29, 86 41
           L95 43
           L86 48
           C85 57, 75 63, 62 64
           C53 65, 50 72, 51 80
           C52 87, 50 93, 45 96
           C36 94, 28 84, 26 70
           C24 52, 33 37, 48 31 Z"
        fill="var(--accent-primary)"
        stroke="#241411"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Soft Highlight Belly / Back Sheen */}
      <path
        d="M35 48 C30 58, 30 72, 37 83"
        stroke="#FFF8F3"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Segmented Shrimp Shell Plates (contained cleanly inside body contour) */}
      <path
        d="M32 54 C40 52, 49 54, 56 59"
        stroke="#FFF8F3"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.82"
      />
      <path
        d="M28.5 66 C37 64, 44 66, 49.5 71"
        stroke="#FFF8F3"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M31.5 78 C38 77, 44 79, 48.5 83"
        stroke="#FFF8F3"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.76"
      />
      <path
        d="M36 87 C40 87, 44 88, 47 90.5"
        stroke="#FFF8F3"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Tilted Graduation Cap (Scholar Vibe) */}
      <g transform="rotate(-12 60 28)">
        <path
          d="M37 22 L61 13 L84 22 L61 31 Z"
          fill="#241411"
          stroke="#FFF8F3"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M47 26 V32 C47 34.5, 53 36.5, 61 36.5 C69 36.5, 75 34.5, 75 32 V26"
          fill="#3E241E"
          stroke="#FFF8F3"
          strokeWidth="1"
        />
        {/* Tassel hanging gracefully on left */}
        <path d="M41 23.5 L39 35" stroke="var(--accent-tertiary)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="39" cy="36.5" r="2.6" fill="var(--accent-tertiary)" />
      </g>

      {/* Side-Profile Eye + Confident Brow + Scholar Monocle */}
      <path
        d="M65.5 34.5 C70 32.5, 76 33.2, 79 35.8"
        stroke="#241411"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="72" cy="42" r="6" fill="#FFFFFF" stroke="#241411" strokeWidth="2" />
      <circle cx="73.8" cy="41.8" r="2.8" fill="#241411" />
      <circle cx="74.8" cy="40.6" r="1.05" fill="#FFFFFF" />
      {/* Gold Monocle Ring & Chain */}
      <circle cx="72" cy="42" r="7.4" stroke="var(--accent-tertiary)" strokeWidth="1.8" />
      <path
        d="M66 47 C62 52, 61 57, 63 62"
        stroke="var(--accent-tertiary)"
        strokeWidth="1.3"
        strokeDasharray="2 2"
        strokeLinecap="round"
      />

      {/* Upper Pincer Finger (Behind Mustache Curl) */}
      <path
        d="M93.5 61.5 C95.5 55.5, 98.5 51, 102 47.5 C104 50, 103 54.5, 99 58"
        fill="var(--accent-primary)"
        stroke="#241411"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bold Dapper Side-Profile Handlebar Mustache (Curled tip held between pincers!) */}
      <path
        d="M78 52
           C84 48.5, 92 50, 96 53.5
           C99 56, 103 53.8, 102.5 50
           C106 51.5, 105.8 57.5, 100 59.2
           C94.5 60.8, 86.5 57.5, 79.5 56.5
           C73 57.8, 67.5 60, 62.5 58.2
           C59 56.9, 59 53.5, 62 52.8
           C61.5 55, 64 55.6, 67 54.2
           C71 52.4, 74.5 50.5, 78 52 Z"
        fill="#241411"
        stroke="#FFF8F3"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Articulated Shrimp Arm & Lower Pincer Finger (Front) Twirling the Mustache Tip */}
      <path
        d="M59 63 C71 69, 85 71, 95 62"
        stroke="#241411"
        strokeWidth="5.4"
        strokeLinecap="round"
      />
      <path
        d="M59 63 C71 69, 85 71, 95 62"
        stroke="var(--accent-secondary)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M94.5 62.5 C99 62, 104.5 59.2, 106.5 55.5 C104 54.5, 100.5 56.5, 97.5 59.5"
        fill="var(--accent-tertiary)"
        stroke="#241411"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle twirl motion sparkle near the mustache curl */}
      <path
        d="M107 45 C110 47.5, 110.5 51, 108.5 53"
        stroke="var(--accent-primary)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
};
