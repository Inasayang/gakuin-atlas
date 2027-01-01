import React, { useEffect, useState } from 'react';

interface UniversityCrestProps {
  slug: string;
  shortCode: string;
  logoUrl?: string;
  officialUrl?: string;
  name?: string;
  className?: string;
  linkToOfficial?: boolean;
}

function getFallbackDomainIconUrl(officialUrl?: string, logoUrl?: string): string | null {
  const source = officialUrl || logoUrl;
  if (!source) return null;
  try {
    const host = new URL(source).hostname;
    if (!host) return null;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`;
  } catch {
    return null;
  }
}

/**
 * Geometric SVG / monogram fallback crest used only when both the university's
 * direct official logo URL and domain icon fallback are unavailable (e.g., offline).
 */
const FallbackGeometricCrest: React.FC<{ slug: string; shortCode: string; className: string }> = ({
  slug,
  shortCode,
  className,
}) => {
  switch (slug) {
    case 'utokyo':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 30V18M20 18C15 17 11 13 12 9C16 9 19 13 20 18ZM20 18C25 17 29 13 28 9C24 9 21 13 20 18Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'kyoto':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon points="12,3 28,3 37,12 37,28 28,37 12,37 3,28 3,12" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 14V18L23 20M14 29H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'tohoku':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="13.5" cy="24.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="26.5" cy="24.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'kyushu':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 8L31 20L20 32L9 20L20 8Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 13V27M14 20H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'hokkaido':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 8V32M9.6 14L30.4 26M30.4 14L9.6 26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
        </svg>
      );
    case 'osaka':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 25C13 15 17 11 20 11C23 11 27 15 30 25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13 28H27M20 11V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'nagoya':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="11" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 25V15L25 25V15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <div className={`${className} flex items-center justify-center rounded-md border border-current font-mono text-xs font-semibold`}>
          {shortCode}
        </div>
      );
  }
};

/**
 * Displays each university's official logo via a direct external reference URL
 * hosted on the university's official website, with automatic domain-icon fallback
 * and offline geometric crest fallback. Clicking opens the university's official website.
 */
export const UniversityCrest: React.FC<UniversityCrestProps> = React.memo(
  ({ slug, shortCode, logoUrl, officialUrl, name, className = 'w-10 h-10', linkToOfficial = true }) => {
    const fallbackIconUrl = getFallbackDomainIconUrl(officialUrl, logoUrl);
    const primaryUrl = logoUrl || fallbackIconUrl;

    // 0 = direct official logoUrl, 1 = Google high-res domain icon fallback, 2 = SVG/monogram fallback
    const [stage, setStage] = useState<0 | 1 | 2>(primaryUrl ? 0 : 2);

    useEffect(() => {
      setStage(primaryUrl ? 0 : 2);
    }, [primaryUrl]);

    const currentSrc =
      stage === 0 ? primaryUrl : stage === 1 && fallbackIconUrl && fallbackIconUrl !== primaryUrl ? fallbackIconUrl : null;

    const handleError = () => {
      if (stage === 0 && fallbackIconUrl && fallbackIconUrl !== primaryUrl) {
        setStage(1);
      } else {
        setStage(2);
      }
    };

    const visual =
      !currentSrc || stage === 2 ? (
        <FallbackGeometricCrest slug={slug} shortCode={shortCode} className={className} />
      ) : (
        <span
          className={`${className} inline-flex items-center justify-center overflow-hidden rounded-md border border-[#E5E2DC] bg-white p-1 dark:border-[#343844]`}
        >
          <img
            src={currentSrc}
            alt={name ? `${name} logo` : `${shortCode} logo`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleError}
            className="h-full w-full object-contain"
          />
        </span>
      );

    if (linkToOfficial && officialUrl) {
      return (
        <a
          href={officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={officialUrl}
          aria-label={name ? `${name} (${officialUrl})` : officialUrl}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex shrink-0 transition-opacity hover:opacity-80"
        >
          {visual}
        </a>
      );
    }

    return visual;
  }
);
