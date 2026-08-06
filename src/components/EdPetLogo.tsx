import React from 'react';

interface EdPetLogoProps {
  className?: string;
  size?: number | string;
  showCircleBackground?: boolean;
}

export const EdPetLogo: React.FC<EdPetLogoProps> = ({
  className = '',
  size = 48,
  showCircleBackground = true,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
    >
      {/* Background Circle (Teal) with transparent surroundings */}
      {showCircleBackground && (
        <circle cx="100" cy="100" r="98" fill="#134954" />
      )}

      {/* 2x2 Animal Grid Container */}
      <g transform="translate(42, 22)">
        {/* TOP LEFT: Bird (Cyan / Light Blue) */}
        <g transform="translate(0, 0)">
          {/* Bird Head & Crest */}
          <path
            d="M 28 6 C 24 0 16 -1 12 3 C 14 8 18 10 20 12 C 12 12 5 18 5 26 C 5 36 12 42 22 42 C 26 42 30 40 33 37 C 36 32 38 24 38 18 C 38 12 34 8 28 6 Z"
            fill="#45a9be"
          />
          {/* Bird Beak */}
          <path
            d="M 35 20 L 46 22 L 35 27 Z"
            fill="#f3b738"
          />
          {/* Bird Eye */}
          <circle cx="28" cy="20" r="2.5" fill="#134954" />
        </g>

        {/* TOP RIGHT: Dog (Orange-Red) */}
        <g transform="translate(60, 2)">
          {/* Dog Head */}
          <path
            d="M 2 8 C 2 3 8 0 16 0 C 26 0 34 5 38 10 L 48 11 C 52 11 55 14 55 18 C 55 23 50 26 44 26 L 38 26 L 38 40 C 38 42 36 44 32 44 L 2 44 Z"
            fill="#e23c22"
          />
          {/* Dark Ear Accent */}
          <path
            d="M 12 0 C 18 0 24 6 24 16 L 10 16 C 8 10 8 4 12 0 Z"
            fill="#1e1e1e"
          />
          {/* Dog Eye */}
          <circle cx="28" cy="15" r="2.5" fill="#ffffff" />
          {/* Dog Nose */}
          <path
            d="M 52 16 C 55 16 55 20 52 20 Z"
            fill="#1e1e1e"
          />
        </g>

        {/* BOTTOM LEFT: Cat (Golden Yellow) */}
        <g transform="translate(2, 54)">
          {/* Ears */}
          <path d="M 4 22 L 12 2 L 20 18 Z" fill="#f3b738" />
          <path d="M 32 18 L 40 2 L 48 22 Z" fill="#f3b738" />
          {/* Head */}
          <path
            d="M 2 20 C 2 15 10 15 26 15 C 42 15 50 15 50 20 L 50 38 C 50 44 42 46 26 46 C 10 46 2 44 2 38 Z"
            fill="#f3b738"
          />
          {/* Cat Eyes */}
          <circle cx="16" cy="27" r="2" fill="#134954" />
          <circle cx="36" cy="27" r="2" fill="#134954" />
          {/* Cat Nose & Mouth */}
          <path d="M 24 33 L 28 33 L 26 36 Z" fill="#134954" />
          {/* Whiskers */}
          <line x1="4" y1="32" x2="12" y2="33" stroke="#134954" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="4" y1="37" x2="12" y2="36" stroke="#134954" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="33" x2="48" y2="32" stroke="#134954" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="36" x2="48" y2="37" stroke="#134954" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* BOTTOM RIGHT: Mouse / Rodent (Grey) */}
        <g transform="translate(62, 58)">
          {/* Body & Nose */}
          <path
            d="M 2 28 C 2 20 10 16 22 16 L 36 16 C 44 16 52 24 55 28 C 52 32 42 36 30 36 L 2 36 Z"
            fill="#9ba3a9"
          />
          {/* Pink Round Ear */}
          <circle cx="36" cy="18" r="7" fill="#e89bb0" />
          <circle cx="36" cy="18" r="4" fill="#f4c2d0" />
          {/* Eye */}
          <circle cx="22" cy="24" r="2" fill="#134954" />
          {/* Tail */}
          <path
            d="M 2 34 C -6 34 -10 38 -12 40"
            stroke="#9ba3a9"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </g>

      {/* Typography: ed.pet */}
      <text
        x="100"
        y="166"
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="bold"
        fontSize="38"
        letterSpacing="-0.5px"
      >
        ed.pet
      </text>
    </svg>
  );
};
