'use client';

import React from 'react';

interface HathorMarkProps {
  className?: string;
}

export const HathorMark: React.FC<HathorMarkProps> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hathor-mark-bg" x1="12" y1="10" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1f1030" />
          <stop offset="1" stopColor="#0b0612" />
        </linearGradient>
        <linearGradient id="hathor-mark-stroke" x1="18" y1="16" x2="46" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e9d5ff" />
          <stop offset="0.5" stopColor="#c084fc" />
          <stop offset="1" stopColor="#7e22ce" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill="url(#hathor-mark-bg)" stroke="url(#hathor-mark-stroke)" strokeWidth="2" />
      <path
        d="M14 35C16.5 24 23.5 18 32 18C40.5 18 47.5 24 50 35"
        stroke="url(#hathor-mark-stroke)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="28" r="5.5" fill="#f5d0fe" />
      <path
        d="M19 40C23 44 27.2 46 32 46C36.8 46 41 44 45 40"
        stroke="#c084fc"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M25 48H39"
        stroke="#f5d0fe"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M22 20C24.5 16.5 28 14.5 32 14.5C36 14.5 39.5 16.5 42 20"
        stroke="#e9d5ff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
};
