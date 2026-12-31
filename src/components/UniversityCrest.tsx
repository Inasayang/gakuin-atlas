import React from 'react';

interface UniversityCrestProps {
  slug: string;
  shortCode: string;
  className?: string;
}

/**
 * Minimalist Japanese architectural mon / geometric crest for each of the 7 Former Imperial Universities.
 * Strictly flat solid strokes with zero gradients and zero purple hues.
 */
export const UniversityCrest: React.FC<UniversityCrestProps> = ({ slug, shortCode, className = 'w-10 h-10' }) => {
  switch (slug) {
    case 'utokyo':
      // Twin ginkgo architectural motif
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 30V18M20 18C15 17 11 13 12 9C16 9 19 13 20 18ZM20 18C25 17 29 13 28 9C24 9 21 13 20 18Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'kyoto':
      // Camphor & clock tower octagonal frame
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon points="12,3 28,3 37,12 37,28 28,37 12,37 3,28 3,12" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 14V18L23 20M14 29H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'tohoku':
      // Bush clover (hagi) 3-petal geometric balance
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="13.5" cy="24.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="26.5" cy="24.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'kyushu':
      // Pine needle geometric diamond
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 8L31 20L20 32L9 20L20 8Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 13V27M14 20H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'hokkaido':
      // Trillium / Northern Star 6-point geometry
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 8V32M9.6 14L30.4 26M30.4 14L9.6 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
        </svg>
      );
    case 'osaka':
      // Stylized ginkgo / wave symmetry
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 25C13 15 17 11 20 11C23 11 27 15 30 25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13 28H27M20 11V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'nagoya':
      // Precision interlocking geometric square
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="11" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 25V15L25 25V15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <div className={`${className} flex items-center justify-center border border-current rounded-md font-mono text-xs font-semibold`}>
          {shortCode}
        </div>
      );
  }
};
