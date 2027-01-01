import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  type MapCameraChangedEvent,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers,
  MapPin,
  RotateCcw,
  Search,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { UIStrings } from '../i18n/translations';
import { aggregateLabStats, filterAndSortUniversities, tText } from '../shared/analytics';
import {
  formatCoordPair,
  getBeaconScale,
  getTierMarkerColor,
  getUniversityCoords,
  JAPAN_DEFAULT_CENTER,
  JAPAN_DEFAULT_ZOOM,
  type LatLng,
  MAP_REGION_PRESETS,
  type MapDisplayMode,
  sortUniversitiesByLatitudeDesc,
  TIER_MARKER_COLORS,
} from '../shared/geo';
import { getOrderedRankings } from '../shared/rankings';
import type { Locale, Major, OwnershipType, Professor, University, UniversityTier } from '../shared/types';
import { Ruby } from './FuriganaContext';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { NationalityBar } from './NationalityBar';
import { UniversityCrest } from './UniversityCrest';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

const Z_INDEX_HOVER = 900;
const Z_INDEX_SELECTED = 1000;

const TIER_KEYS: (UniversityTier | 'all')[] = [
  'all',
  'teidai',
  'top_national',
  'sokeijori',
  'kankandoritsu',
  'march',
  'regional_national',
  'seiseimeigaku',
  'nittokomasen',
  'national_other',
  'public_uni',
  'private_uni',
];

const OWNERSHIP_KEYS: (OwnershipType | 'all')[] = ['all', 'national', 'public', 'private'];

interface CameraTarget {
  center: LatLng;
  zoom: number;
  nonce: number;
}

interface JapanMapViewProps {
  universities: University[];
  majors: Major[];
  professors: Professor[];
  onSelectUniversity: (slug: string) => void;
  onInspectProfessor: (prof: Professor) => void;
  isDark: boolean;
  locale: Locale;
  t: UIStrings;
}

/**
 * Imperatively flies the Google Map camera when a region preset or campus is selected.
 */
const MapCameraController: React.FC<{ target: CameraTarget | null }> = ({ target }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !target) return;
    map.panTo(target.center);
    map.setZoom(target.zoom);
  }, [map, target]);

  return null;
};

interface ViewportBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

interface UniversityMapMarkerProps {
  slug: string;
  lat: number;
  lng: number;
  title: string;
  displayName: string;
  modeTag: string;
  acceptanceRatio: number;
  displayMode: MapDisplayMode;
  color: string;
  accentRing: string;
  dotSize: string;
  haloSize: string;
  zIndex: number;
  isSelected: boolean;
  isHovered: boolean;
  isTeidai: boolean;
  showLabel: boolean;
  showPulse: boolean;
  showOrbitalRing: boolean;
  onSelectSlug: (slug: string) => void;
  onHoverSlug: (slug: string | null) => void;
}

const UniversityMapMarker: React.FC<UniversityMapMarkerProps> = React.memo(
  ({
    slug,
    lat,
    lng,
    title,
    displayName,
    modeTag,
    acceptanceRatio,
    displayMode,
    color,
    accentRing,
    dotSize,
    haloSize,
    zIndex,
    isSelected,
    isHovered,
    isTeidai,
    showLabel,
    showPulse,
    showOrbitalRing,
    onSelectSlug,
    onHoverSlug,
  }) => {
    const position = useMemo(() => ({ lat, lng }), [lat, lng]);
    const handleClick = useCallback(() => onSelectSlug(slug), [onSelectSlug, slug]);
    const handleMouseEnter = useCallback(() => onHoverSlug(slug), [onHoverSlug, slug]);
    const handleMouseLeave = useCallback(() => onHoverSlug(null), [onHoverSlug]);

    return (
      <AdvancedMarker
        position={position}
        zIndex={zIndex}
        title={title}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="group relative flex cursor-pointer items-center justify-center">
          {showPulse && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute rounded-full ${haloSize} animate-ping opacity-35`}
              style={{
                backgroundColor: color,
                animationDuration: isSelected ? '1.8s' : '3.2s',
              }}
            />
          )}

          {showOrbitalRing && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-5 w-5 rounded-full border-2"
              style={{
                borderColor: accentRing,
                opacity: isSelected || isHovered ? 0.95 : 0.65,
              }}
            />
          )}

          <span
            className={`relative block rounded-full border border-white transition-transform duration-150 dark:border-[#111214] ${dotSize} ${
              isSelected ? 'scale-125 border-2' : isHovered ? 'scale-115 border-2' : ''
            }`}
            style={{
              backgroundColor: color,
              boxShadow:
                isSelected || isHovered || isTeidai
                  ? `0 0 ${isSelected ? 14 : 9}px ${color}`
                  : undefined,
            }}
          />

          {showLabel && (
            <div
              className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded border px-2 py-1 shadow-sm transition-opacity ${
                isSelected
                  ? 'border-[#1B3B5A] bg-[#1B3B5A] text-white dark:border-[#5B9BD5] dark:bg-[#5B9BD5] dark:text-[#111214]'
                  : 'border-[#E5E2DC] bg-[#FFFFFF]/95 text-[#18181B] dark:border-[#2B2E36] dark:bg-[#181A1E]/95 dark:text-[#F4F4F5]'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] leading-none">
                <span
                  className={`rounded-sm px-1 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide ${
                    isSelected
                      ? 'bg-white/20 text-white dark:bg-[#111214]/20 dark:text-[#111214]'
                      : 'bg-[#F0EEE9] text-[#1B3B5A] dark:bg-[#23262F] dark:text-[#5B9BD5]'
                  }`}
                >
                  <Ruby text={modeTag} />
                </span>
                <span className="font-semibold">
                  <Ruby text={displayName} />
                </span>
                {displayMode === 'graduate' && (
                  <span className="font-mono text-[10px] opacity-85">
                    {acceptanceRatio.toFixed(2)}:1
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </AdvancedMarker>
    );
  }
);

/**
 * Renders the interactive Google Map canvas + luminous university / graduate school beacon markers.
 * Applies viewport bounds culling, zoom-adaptive spatial decluttering, and React.memo per marker.
 */
const JapanGoogleMapCanvas: React.FC<{
  universities: University[];
  displayMode: MapDisplayMode;
  selectedSlug: string | null;
  hoveredSlug: string | null;
  cameraTarget: CameraTarget | null;
  currentZoom: number;
  onZoomChange: (zoom: number) => void;
  onSelectSlug: (slug: string) => void;
  onHoverSlug: (slug: string | null) => void;
  isDark: boolean;
  locale: Locale;
  t: UIStrings;
}> = ({
  universities,
  displayMode,
  selectedSlug,
  hoveredSlug,
  cameraTarget,
  currentZoom,
  onZoomChange,
  onSelectSlug,
  onHoverSlug,
  isDark,
  locale,
  t,
}) => {
  const apiStatus = useApiLoadingStatus();
  const [viewportBounds, setViewportBounds] = useState<ViewportBounds | null>(null);
  const lastBoundsRef = useRef<ViewportBounds | null>(null);

  const sortedMarkers = useMemo(
    () => sortUniversitiesByLatitudeDesc(universities),
    [universities]
  );

  // Viewport culling + zoom-adaptive spatial decluttering to avoid stacking 100+ dots on the same pixel at national zoom
  const visibleMarkers = useMemo(() => {
    let candidates = sortedMarkers;

    if (viewportBounds) {
      const latPad = Math.max(0.35, (viewportBounds.north - viewportBounds.south) * 0.22);
      const lngPad = Math.max(0.35, (viewportBounds.east - viewportBounds.west) * 0.22);
      const minLat = viewportBounds.south - latPad;
      const maxLat = viewportBounds.north + latPad;
      const minLng = viewportBounds.west - lngPad;
      const maxLng = viewportBounds.east + lngPad;

      candidates = sortedMarkers.filter((u) => {
        if (u.slug === selectedSlug || u.slug === hoveredSlug) return true;
        const c = u.lat !== undefined && u.lng !== undefined ? u : getUniversityCoords(u.slug);
        const lat = c.lat ?? 35.68;
        const lng = c.lng ?? 139.76;
        return lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng;
      });
    }

    if (candidates.length <= 180 || currentZoom >= 8.2) {
      return candidates;
    }

    // Declutter overlapping dots in dense metro clusters at low zoom while preserving all top-tier & selected/hovered markers
    const cellDeg = currentZoom < 6.4 ? 0.22 : 0.1;
    const occupied = new Set<string>();
    const kept: University[] = [];

    // Always include focal tiers and active pins first
    for (let i = 0; i < candidates.length; i++) {
      const u = candidates[i];
      const isPriority =
        u.slug === selectedSlug ||
        u.slug === hoveredSlug ||
        u.tier === 'teidai' ||
        u.tier === 'top_national' ||
        u.tier === 'sokeijori' ||
        u.tier === 'kankandoritsu' ||
        u.tier === 'march';
      if (isPriority) {
        const lat = u.lat ?? getUniversityCoords(u.slug).lat;
        const lng = u.lng ?? getUniversityCoords(u.slug).lng;
        occupied.add(`${Math.round(lat / cellDeg)},${Math.round(lng / cellDeg)}`);
        kept.push(u);
      }
    }

    for (let i = 0; i < candidates.length; i++) {
      const u = candidates[i];
      if (
        u.slug === selectedSlug ||
        u.slug === hoveredSlug ||
        u.tier === 'teidai' ||
        u.tier === 'top_national' ||
        u.tier === 'sokeijori' ||
        u.tier === 'kankandoritsu' ||
        u.tier === 'march'
      ) {
        continue;
      }
      const lat = u.lat ?? getUniversityCoords(u.slug).lat;
      const lng = u.lng ?? getUniversityCoords(u.slug).lng;
      const key = `${Math.round(lat / cellDeg)},${Math.round(lng / cellDeg)}`;
      if (!occupied.has(key)) {
        occupied.add(key);
        kept.push(u);
      }
    }

    return kept;
  }, [sortedMarkers, viewportBounds, currentZoom, selectedSlug, hoveredSlug]);

  const handleCameraChanged = useCallback(
    (ev: MapCameraChangedEvent) => {
      const nextZoom = ev.detail.zoom;
      if (typeof nextZoom === 'number' && Math.abs(nextZoom - currentZoom) >= 0.25) {
        onZoomChange(nextZoom);
      }
      const b = ev.detail.bounds;
      if (b) {
        const prev = lastBoundsRef.current;
        const latSpan = Math.max(0.1, b.north - b.south);
        const lngSpan = Math.max(0.1, b.east - b.west);
        if (
          !prev ||
          Math.abs(prev.north - b.north) > latSpan * 0.12 ||
          Math.abs(prev.south - b.south) > latSpan * 0.12 ||
          Math.abs(prev.east - b.east) > lngSpan * 0.12 ||
          Math.abs(prev.west - b.west) > lngSpan * 0.12
        ) {
          const nextBounds: ViewportBounds = {
            north: b.north,
            south: b.south,
            east: b.east,
            west: b.west,
          };
          lastBoundsRef.current = nextBounds;
          setViewportBounds(nextBounds);
        }
      }
    },
    [currentZoom, onZoomChange]
  );

  if (apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F2ED] p-8 text-center dark:bg-[#14161A]">
        <Compass className="h-8 w-8 text-[#B83B2A] dark:text-[#E05A47]" aria-hidden="true" />
        <p className="mt-3 text-base font-semibold text-[#18181B] dark:text-[#F4F4F5]">
          <Ruby text={t.map.loadErrorTitle} />
        </p>
        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
          <Ruby text={t.map.loadErrorDesc} />
        </p>
      </div>
    );
  }

  const modeTag =
    displayMode === 'university'
      ? t.map.badgeUniversity
      : displayMode === 'graduate'
        ? t.map.badgeGraduate
        : t.map.badgeBoth;

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={JAPAN_DEFAULT_CENTER}
      defaultZoom={JAPAN_DEFAULT_ZOOM}
      minZoom={4}
      maxZoom={17}
      colorScheme={isDark ? 'DARK' : 'LIGHT'}
      gestureHandling="greedy"
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl={true}
      onCameraChanged={handleCameraChanged}
      internalUsageAttributionIds={ATTRIBUTION_IDS}
      style={{ width: '100%', height: '100%' }}
    >
      <MapCameraController target={cameraTarget} />

      {visibleMarkers.map((uni, idx) => {
        const lat = uni.lat ?? getUniversityCoords(uni.slug).lat;
        const lng = uni.lng ?? getUniversityCoords(uni.slug).lng;
        const isSelected = selectedSlug === uni.slug;
        const isHovered = hoveredSlug === uni.slug;
        const isTeidai = uni.tier === 'teidai';
        const color =
          displayMode === 'graduate'
            ? isDark
              ? '#34D399'
              : '#0F766E'
            : getTierMarkerColor(uni.tier, isDark);
        const accentRing =
          displayMode === 'graduate' ? getTierMarkerColor(uni.tier, isDark) : color;
        const scale = getBeaconScale(uni.totalGradStudents);

        const dotSize = isSelected
          ? 'h-4 w-4'
          : isHovered
            ? 'h-3.5 w-3.5'
            : scale === 'lg'
              ? 'h-3.5 w-3.5'
              : scale === 'md'
                ? 'h-3 w-3'
                : 'h-2.5 w-2.5';

        const haloSize = isSelected
          ? 'h-10 w-10'
          : isHovered
            ? 'h-8 w-8'
            : scale === 'lg'
              ? 'h-7 w-7'
              : 'h-5 w-5';

        const showLabel =
          isSelected ||
          isHovered ||
          (currentZoom >= 14.2 && visibleMarkers.length <= 120) ||
          (currentZoom >= 11.2 && isTeidai);

        const zIndex = isSelected
          ? Z_INDEX_SELECTED
          : isHovered
            ? Z_INDEX_HOVER
            : isTeidai
              ? 750
              : idx + 1;

        const showPulse = isSelected || isHovered;
        const showOrbitalRing =
          displayMode === 'graduate' &&
          (isSelected || isHovered || isTeidai || scale === 'lg' || currentZoom >= 10.5);

        const displayName = tText(uni.name, locale);
        const title = `${displayName} (${tText(uni.city, locale)})`;

        return (
          <UniversityMapMarker
            key={uni.id}
            slug={uni.slug}
            lat={lat}
            lng={lng}
            title={title}
            displayName={displayName}
            modeTag={modeTag}
            acceptanceRatio={uni.acceptanceRatio}
            displayMode={displayMode}
            color={color}
            accentRing={accentRing}
            dotSize={dotSize}
            haloSize={haloSize}
            zIndex={zIndex}
            isSelected={isSelected}
            isHovered={isHovered}
            isTeidai={isTeidai}
            showLabel={showLabel}
            showPulse={showPulse}
            showOrbitalRing={showOrbitalRing}
            onSelectSlug={onSelectSlug}
            onHoverSlug={onHoverSlug}
          />
        );
      })}
    </GoogleMap>
  );
};

export const JapanMapView: React.FC<JapanMapViewProps> = ({
  universities,
  majors,
  professors,
  onSelectUniversity,
  onInspectProfessor,
  isDark,
  locale,
  t,
}) => {
  const [displayMode, setDisplayMode] = useState<MapDisplayMode>('all');
  const [tierFilter, setTierFilter] = useState<UniversityTier | 'all'>('all');
  const [ownershipFilter, setOwnershipFilter] = useState<OwnershipType | 'all'>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [currentZoom, setCurrentZoom] = useState<number>(JAPAN_DEFAULT_ZOOM);
  const currentZoomRef = useRef<number>(JAPAN_DEFAULT_ZOOM);
  currentZoomRef.current = currentZoom;
  const [cameraTarget, setCameraTarget] = useState<CameraTarget | null>(null);
  const [listLimit, setListLimit] = useState<number>(60);

  const filteredUniversities = useMemo(
    () =>
      filterAndSortUniversities(universities, {
        search: deferredSearch,
        tier: tierFilter,
        ownership: ownershipFilter,
        region: regionFilter,
        sortBy: 'tier',
      }),
    [universities, deferredSearch, tierFilter, ownershipFilter, regionFilter]
  );

  useEffect(() => {
    setListLimit(60);
  }, [deferredSearch, tierFilter, ownershipFilter, regionFilter]);

  const universityBySlug = useMemo(() => {
    const acc: Record<string, University> = {};
    for (let i = 0; i < universities.length; i++) {
      const u = universities[i];
      acc[u.slug] = u;
    }
    return acc;
  }, [universities]);

  // Build plain Record lookups (strictly avoiding shadowing global Map)
  const majorsBySlug = useMemo(() => {
    const acc: Record<string, Major[]> = {};
    for (const m of majors) {
      if (!acc[m.universitySlug]) acc[m.universitySlug] = [];
      acc[m.universitySlug].push(m);
    }
    return acc;
  }, [majors]);

  const profsBySlug = useMemo(() => {
    const acc: Record<string, Professor[]> = {};
    for (const p of professors) {
      if (!acc[p.universitySlug]) acc[p.universitySlug] = [];
      acc[p.universitySlug].push(p);
    }
    return acc;
  }, [professors]);

  const selectedUniversity = selectedSlug ? universityBySlug[selectedSlug] ?? null : null;

  const flyToRegion = useCallback((regionId: string) => {
    setRegionFilter(regionId);
    const preset = MAP_REGION_PRESETS.find((r) => r.id === regionId) ?? MAP_REGION_PRESETS[0];
    setCameraTarget({
      center: preset.center,
      zoom: preset.zoom,
      nonce: Date.now(),
    });
  }, []);

  const flyToUniversity = useCallback((uni: University) => {
    const coords = {
      lat: uni.lat ?? getUniversityCoords(uni.slug).lat,
      lng: uni.lng ?? getUniversityCoords(uni.slug).lng,
    };
    setSelectedSlug(uni.slug);
    setCameraTarget({
      center: coords,
      zoom: Math.max(currentZoomRef.current, 12.2),
      nonce: Date.now(),
    });
  }, []);

  const handleMarkerSelect = useCallback(
    (slug: string) => {
      const uni = universityBySlug[slug];
      setSelectedSlug(slug);
      if (uni && currentZoomRef.current < 9.5) {
        const coords = {
          lat: uni.lat ?? getUniversityCoords(uni.slug).lat,
          lng: uni.lng ?? getUniversityCoords(uni.slug).lng,
        };
        setCameraTarget({
          center: coords,
          zoom: 11.2,
          nonce: Date.now(),
        });
      }
    },
    [universityBySlug]
  );

  const handleResetAll = () => {
    setSearch('');
    setTierFilter('all');
    setOwnershipFilter('all');
    setRegionFilter('all');
    setDisplayMode('all');
    setSelectedSlug(null);
    setCameraTarget({
      center: JAPAN_DEFAULT_CENTER,
      zoom: JAPAN_DEFAULT_ZOOM,
      nonce: Date.now(),
    });
  };

  const selectedMajors = selectedUniversity ? majorsBySlug[selectedUniversity.slug] ?? [] : [];
  const selectedProfs = selectedUniversity ? profsBySlug[selectedUniversity.slug] ?? [] : [];
  const selectedCoords = selectedUniversity
    ? {
        lat: selectedUniversity.lat ?? getUniversityCoords(selectedUniversity.slug).lat,
        lng: selectedUniversity.lng ?? getUniversityCoords(selectedUniversity.slug).lng,
      }
    : null;

  return (
    <div className="space-y-6">
      {/* Editorial Map Header */}
      <section className="flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 lg:flex-row lg:items-end dark:border-[#272A32]">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#78716C] dark:text-[#A1A1AA]">
            <Ruby text={t.map.eyebrow} />
          </p>
          <h1
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl dark:text-[#F4F4F5]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Ruby text={t.map.title} />
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
            <Ruby text={t.map.subtitle} />
          </p>
        </div>

        {/* Beacon Layer Mode Switcher: University vs Graduate School */}
        <div className="shrink-0 space-y-1.5">
          <p className="text-[11px] font-medium text-[#78716C] dark:text-[#A1A1AA]">
            <Ruby text={t.map.modeLabel} />
          </p>
          <div
            className="inline-flex items-center rounded-md border border-[#E5E2DC] bg-[#FFFFFF] p-1 dark:border-[#2B2E36] dark:bg-[#181A1E]"
            role="group"
            aria-label={t.map.modeLabel}
          >
            {(
              [
                { id: 'all', label: t.map.modeAll, icon: Layers },
                { id: 'university', label: t.map.modeUniversity, icon: Building2 },
                { id: 'graduate', label: t.map.modeGraduate, icon: GraduationCap },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = displayMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDisplayMode(opt.id)}
                  aria-pressed={active}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'text-white dark:text-[#111214]'
                      : 'text-[#57534E] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="map-mode-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 35 }}
                      className={`absolute inset-0 rounded ${
                        opt.id === 'graduate'
                          ? 'bg-[#0F766E] dark:bg-[#34D399]'
                          : 'bg-[#1B3B5A] dark:bg-[#5B9BD5]'
                      }`}
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10"><Ruby text={opt.label} /></span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter & Region Quick-Fly Bar */}
      <section className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 dark:border-[#2B2E36] dark:bg-[#181A1E]">
        <div className="flex flex-col gap-3">
          {/* Row 1: Search + Quick-Fly Region Buttons + Visible Count */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative flex-1 lg:max-w-sm">
              <span className="sr-only">{t.map.searchPlaceholder}</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#71717A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.map.searchPlaceholder}
                className="h-9 w-full rounded-md border border-[#E5E2DC] bg-[#F8F7F4] pl-9 pr-3 text-xs text-[#18181B] placeholder:text-[#78716C] transition-colors focus:border-[#1B3B5A] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#5B9BD5]"
              />
            </label>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Japan Region Camera Presets">
              {MAP_REGION_PRESETS.map((preset) => {
                const active = regionFilter === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => flyToRegion(preset.id)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#18181B] text-white dark:bg-[#E4E4E7] dark:text-[#111214]'
                        : 'text-[#57534E] hover:bg-[#F0EEE9] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#23262F] dark:hover:text-[#F4F4F5]'
                    }`}
                  >
                    <Ruby text={tText(preset.label, locale)} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Ownership + Tier Filters + Count + Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EFECE6] pt-3 dark:border-[#252830]">
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="flex items-center gap-0.5 rounded-md border border-[#E5E2DC] bg-[#F8F7F4] p-0.5 dark:border-[#2B2E36] dark:bg-[#111214]"
                role="group"
                aria-label="Map Ownership Filter"
              >
                {OWNERSHIP_KEYS.map((ownKey) => {
                  const active = ownershipFilter === ownKey;
                  return (
                    <button
                      key={ownKey}
                      type="button"
                      onClick={() => setOwnershipFilter(ownKey)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#18181B] text-white dark:bg-[#E4E4E7] dark:text-[#111214]'
                          : 'text-[#57534E] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                      }`}
                    >
                      <Ruby text={ownKey === 'all' ? t.filters.allOwnership : t.ownership[ownKey]} />
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Map Tier Filter">
                {TIER_KEYS.map((tierKey) => {
                  const active = tierFilter === tierKey;
                  const dotColor =
                    tierKey === 'all' ? null : getTierMarkerColor(tierKey, isDark);
                  return (
                    <button
                      key={tierKey}
                      type="button"
                      onClick={() => setTierFilter(tierKey)}
                      aria-pressed={active}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#1B3B5A] text-white dark:bg-[#5B9BD5] dark:text-[#111214]'
                          : 'text-[#57534E] hover:bg-[#F0EEE9] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#23262F] dark:hover:text-[#F4F4F5]'
                      }`}
                    >
                      {dotColor && (
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{
                            backgroundColor: active
                              ? isDark
                                ? '#111214'
                                : '#FFFFFF'
                              : dotColor,
                          }}
                          aria-hidden="true"
                        />
                      )}
                      <span><Ruby text={t.tiers[tierKey]} /></span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#57534E] dark:text-[#A1A1AA]">
              <span className="font-mono tabular-nums">
                <Ruby text={t.map.visibleCount(filteredUniversities.length, universities.length)} />
              </span>
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span><Ruby text={t.map.resetView} /></span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Map + Campus/Graduate Dossier Workspace */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left/Main Map Canvas (Explicit fixed height per CF2) */}
        <div className="relative h-[540px] w-full overflow-hidden rounded-lg border border-[#E5E2DC] bg-[#ECEAE4] lg:col-span-8 lg:h-[660px] dark:border-[#2B2E36] dark:bg-[#14161A]">
          {GOOGLE_MAPS_API_KEY ? (
            <APIProvider
              apiKey={GOOGLE_MAPS_API_KEY}
              libraries={['marker']}
              region="JP"
              language="ja"
            >
              <JapanGoogleMapCanvas
                universities={filteredUniversities}
                displayMode={displayMode}
                selectedSlug={selectedSlug}
                hoveredSlug={hoveredSlug}
                cameraTarget={cameraTarget}
                currentZoom={currentZoom}
                onZoomChange={setCurrentZoom}
                onSelectSlug={handleMarkerSelect}
                onHoverSlug={setHoveredSlug}
                isDark={isDark}
                locale={locale}
                t={t}
              />
            </APIProvider>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <MapPin className="h-8 w-8 text-[#78716C] dark:text-[#A1A1AA]" aria-hidden="true" />
              <p className="mt-3 text-base font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                <Ruby text={t.map.missingKeyTitle} />
              </p>
              <p className="mt-1.5 max-w-md text-xs text-[#57534E] dark:text-[#A1A1AA]">
                <Ruby text={t.map.missingKeyDesc} />
              </p>
            </div>
          )}

          {/* Compact Floating Legend Overlay (Bottom-Left) */}
          <div className="pointer-events-auto absolute bottom-3 left-3 z-10 max-w-[290px] rounded-md border border-[#E5E2DC] bg-[#FFFFFF]/95 p-3 text-[11px] shadow-sm backdrop-blur-sm dark:border-[#2B2E36] dark:bg-[#181A1E]/95">
            <p className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
              <Ruby text={t.map.legendTitle} />
            </p>
            <div className="mt-1.5 space-y-1 text-[#57534E] dark:text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-white dark:border-[#111214]"
                  style={{
                    backgroundColor: isDark ? TIER_MARKER_COLORS.teidai.dark : TIER_MARKER_COLORS.teidai.light,
                    boxShadow: `0 0 8px ${isDark ? TIER_MARKER_COLORS.teidai.dark : TIER_MARKER_COLORS.teidai.light}`,
                  }}
                />
                <span><Ruby text={t.map.legendUniversityDesc} /></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                  <span className="absolute h-3.5 w-3.5 rounded-full border border-[#0F766E] dark:border-[#34D399]" />
                  <span className="h-2 w-2 rounded-full bg-[#0F766E] dark:bg-[#34D399]" />
                </span>
                <span><Ruby text={t.map.legendGraduateDesc} /></span>
              </div>
            </div>
            <p className="mt-2 border-t border-[#EFECE6] pt-1.5 text-[10px] text-[#78716C] dark:border-[#252830] dark:text-[#71717A]">
              <Ruby text={t.map.zoomHint} />
            </p>
          </div>
        </div>

        {/* Right Side Campus & Graduate School Dossier Panel */}
        <aside className="flex h-[540px] flex-col overflow-hidden rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] lg:col-span-4 lg:h-[660px] dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <AnimatePresence mode="wait">
            {selectedUniversity && selectedCoords ? (
              <motion.div
                key={`detail-${selectedUniversity.slug}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="flex h-full flex-col overflow-hidden"
              >
                {/* Top Back Bar */}
                <div className="flex items-center justify-between border-b border-[#EFECE6] px-4 py-3 dark:border-[#252830]">
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(null)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span><Ruby text={t.map.backToList} /></span>
                  </button>
                  <span className="font-mono text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                    {formatCoordPair(selectedCoords.lat, selectedCoords.lng)}
                  </span>
                </div>

                {/* Scrollable Dossier Content */}
                <div className="flex-1 space-y-4 overflow-y-auto p-4">
                  {/* Campus Image + Title */}
                  <div className="overflow-hidden rounded-md border border-[#E5E2DC] dark:border-[#2B2E36]">
                    <img
                      src={selectedUniversity.campusImage}
                      alt={tText(selectedUniversity.name, locale)}
                      referrerPolicy="no-referrer"
                      className="h-32 w-full object-cover"
                    />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span
                        className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-semibold text-white dark:text-[#111214]"
                        style={{
                          backgroundColor: getTierMarkerColor(selectedUniversity.tier, isDark),
                        }}
                      >
                        <Building2 className="h-3 w-3" aria-hidden="true" />
                        <span><Ruby text={t.map.badgeUniversity} /></span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-[#0F766E] px-1.5 py-0.5 font-semibold text-white dark:bg-[#34D399] dark:text-[#111214]">
                        <GraduationCap className="h-3 w-3" aria-hidden="true" />
                        <span><Ruby text={t.map.badgeGraduate} /></span>
                      </span>
                      <span className="font-medium text-[#1B3B5A] dark:text-[#5B9BD5]">
                        <Ruby text={t.tiers[selectedUniversity.tier]} /> · <Ruby text={t.ownership[selectedUniversity.ownership]} />
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-start gap-3">
                      <UniversityCrest
                        slug={selectedUniversity.slug}
                        shortCode={selectedUniversity.shortCode}
                        logoUrl={selectedUniversity.logoUrl}
                        officialUrl={selectedUniversity.officialUrl}
                        name={tText(selectedUniversity.name, locale)}
                        linkToOfficial
                        className="h-11 w-11 shrink-0 text-[#1B3B5A] dark:text-[#5B9BD5]"
                      />
                      <div className="min-w-0">
                        <h2
                          className="font-serif text-xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          <a
                            href={selectedUniversity.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-[#1B3B5A] hover:underline dark:hover:text-[#5B9BD5]"
                          >
                            <Ruby text={tText(selectedUniversity.name, locale)} />
                          </a>
                        </h2>
                        <p className="mt-0.5 text-xs text-[#78716C] dark:text-[#A1A1AA]">
                          <Ruby text={tText(selectedUniversity.city, locale)} /> · <Ruby text={t.university.founded} /> {selectedUniversity.foundedYear}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                          {getOrderedRankings(selectedUniversity).map((rk, rIdx) => (
                            <React.Fragment key={rk.key}>
                              {rIdx > 0 && <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">·</span>}
                              <span className={rk.key !== 'qs' ? 'font-medium text-[#1B3B5A] dark:text-[#7FB3E6]' : ''}>
                                {rk.shortLabel} {rk.value}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                      <Ruby text={tText(selectedUniversity.tagline, locale)} />
                    </p>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-2.5 border-y border-[#EFECE6] py-3 dark:border-[#252830]">
                    <div>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.university.acceptanceRatio} />
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-[#1B3B5A] dark:text-[#5B9BD5]">
                        {selectedUniversity.acceptanceRatio.toFixed(2)}:1
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.university.gradStudents} />
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                        {selectedUniversity.totalGradStudents.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.university.intlShare} />
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#B83B2A] dark:text-[#E05A47]">
                        {selectedUniversity.internationalRatioPct}%
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.university.tuition} />
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                        ¥{selectedUniversity.tuitionJpy.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Compact Nationality Bar */}
                  <div>
                    <p className="mb-1.5 text-[11px] font-medium text-[#78716C] dark:text-[#A1A1AA]">
                      <Ruby text={t.university.nationalityDistribution} />
                    </p>
                    <NationalityBar stats={selectedUniversity.nationalities} locale={locale} maxLegend={4} compact />
                  </div>

                  {/* Graduate Schools / Indexed Majors */}
                  {selectedMajors.length > 0 && (
                    <div className="space-y-2 border-t border-[#EFECE6] pt-3 dark:border-[#252830]">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                          <Ruby text={t.map.gradSchoolsSection} />
                        </p>
                        <span className="font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                          {selectedUniversity.officialMajorCount
                            ? <Ruby text={t.university.majorsCoverageBadge(selectedMajors.length, selectedUniversity.officialMajorCount)} />
                            : selectedMajors.length}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {selectedMajors.map((maj) => (
                          <div
                            key={maj.id}
                            className="flex items-start justify-between gap-2 rounded-md border border-[#EFECE6] bg-[#F8F7F4] px-2.5 py-2 dark:border-[#252830] dark:bg-[#111214]"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-[#18181B] dark:text-[#F4F4F5]">
                                <Ruby text={tText(maj.name, locale)} />
                              </p>
                              <p className="truncate text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                                <Ruby text={tText(maj.graduateSchool, locale)} />
                              </p>
                            </div>
                            <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-[#1B3B5A] dark:text-[#5B9BD5]">
                              {maj.acceptanceRatio.toFixed(2)}:1
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Indexed Professors & Labs (or direct researchmap directory link) */}
                  {selectedProfs.length > 0 ? (
                    <div className="space-y-2 border-t border-[#EFECE6] pt-3 dark:border-[#252830]">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                          <Ruby text={t.map.labsSection} />
                        </p>
                        <span className="font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                          {selectedUniversity.officialFacultyCount
                            ? <Ruby text={t.university.labsCoverageBadge(selectedProfs.length, selectedUniversity.officialFacultyCount)} />
                            : selectedProfs.length}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {selectedProfs.map((prof) => {
                          const stats = aggregateLabStats(prof);
                          return (
                            <button
                              key={prof.id}
                              type="button"
                              onClick={() => onInspectProfessor(prof)}
                              className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-[#E5E2DC] bg-[#FFFFFF] px-2.5 py-2 text-left transition-colors hover:border-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#14161A] dark:hover:border-[#5B9BD5]"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                                  <Ruby text={tText(prof.name, locale)} /> · <Ruby text={tText(prof.labName, locale)} />
                                </p>
                                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                                  <Users className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  <span>
                                    <Ruby text={t.professor.subTeamsCount(stats.teamCount)} /> · <Ruby text={t.professor.membersCount(stats.totalMembers)} />
                                  </span>
                                </p>
                              </div>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#1B3B5A] dark:text-[#5B9BD5]" aria-hidden="true" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : selectedUniversity.facultyDirectoryUrl ? (
                    <div className="space-y-1.5 border-t border-[#EFECE6] pt-3 dark:border-[#252830]">
                      <p className="text-xs font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                        <Ruby text={t.map.labsSection} />
                      </p>
                      <a
                        href={selectedUniversity.facultyDirectoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                      >
                        <span><Ruby text={t.university.fullFacultyDirectory} /></span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}

                  {/* Official Links */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#EFECE6] pt-3 text-xs dark:border-[#252830]">
                    <a
                      href={selectedUniversity.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                    >
                      <span><Ruby text={t.sources.officialSite} /></span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    {selectedUniversity.logoUrl && (
                      <>
                        <span className="text-[#D6D3CD] dark:text-[#3F434D]" aria-hidden="true">/</span>
                        <a
                          href={selectedUniversity.logoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1B3B5A] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#5B9BD5]"
                        >
                          <span><Ruby text={t.sources.officialLogo} /></span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </>
                    )}
                    <span className="text-[#D6D3CD] dark:text-[#3F434D]" aria-hidden="true">/</span>
                    <a
                      href={selectedUniversity.admissionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1B3B5A] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#5B9BD5]"
                    >
                      <span><Ruby text={t.sources.admissionsPortal} /></span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Sticky Bottom Action Bar */}
                <div className="flex flex-col gap-2 border-t border-[#EFECE6] bg-[#F8F7F4] p-3 dark:border-[#252830] dark:bg-[#14161A]">
                  <button
                    type="button"
                    onClick={() => onSelectUniversity(selectedUniversity.slug)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1B3B5A] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#152E47] dark:bg-[#5B9BD5] dark:text-[#111214] dark:hover:bg-[#7AB0E0]"
                  >
                    <span><Ruby text={t.map.openFullDossier} /></span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedUniversity.name.ja)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#E5E2DC] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#1B3B5A] hover:text-[#18181B] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:text-[#A1A1AA] dark:hover:border-[#5B9BD5] dark:hover:text-[#F4F4F5]"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span><Ruby text={t.map.openInGoogleMaps} /></span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="campus-directory"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="flex h-full flex-col overflow-hidden"
              >
                <div className="border-b border-[#EFECE6] px-4 py-3 dark:border-[#252830]">
                  <p className="text-xs font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                    <Ruby text={t.map.directoryTitle} />
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                    <Ruby text={t.map.selectPrompt} />
                  </p>
                </div>

                <div className="flex-1 divide-y divide-[#EFECE6] overflow-y-auto dark:divide-[#252830]">
                  {filteredUniversities.length === 0 ? (
                    <div className="p-8 text-center text-xs text-[#78716C] dark:text-[#A1A1AA]">
                      <Ruby text={t.states.emptyTitle} />
                    </div>
                  ) : (
                    <>
                      {filteredUniversities.slice(0, listLimit).map((uni) => {
                        const dotColor =
                          displayMode === 'graduate'
                            ? isDark
                              ? '#34D399'
                              : '#0F766E'
                            : getTierMarkerColor(uni.tier, isDark);
                        const isRowHovered = hoveredSlug === uni.slug;
                        return (
                          <button
                            key={uni.id}
                            type="button"
                            onClick={() => flyToUniversity(uni)}
                            onMouseEnter={() => setHoveredSlug(uni.slug)}
                            onMouseLeave={() => setHoveredSlug(null)}
                            className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                              isRowHovered
                                ? 'bg-[#F0EEE9] dark:bg-[#23262F]'
                                : 'hover:bg-[#F8F7F4] dark:hover:bg-[#14161A]'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{
                                  backgroundColor: dotColor,
                                }}
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                                  <Ruby text={tText(uni.name, locale)} />
                                </p>
                                <p className="truncate text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                                  <Ruby text={t.tiers[uni.tier]} /> · <Ruby text={tText(uni.city, locale)} />
                                </p>
                              </div>
                            </div>

                            <div className="shrink-0 text-right font-mono">
                              <p className="text-xs font-semibold tabular-nums text-[#1B3B5A] dark:text-[#5B9BD5]">
                                {uni.acceptanceRatio.toFixed(2)}:1
                              </p>
                              <p className="text-[10px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                                {uni.totalGradStudents.toLocaleString()}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                      {filteredUniversities.length > listLimit && (
                        <div className="p-3 text-center">
                          <button
                            type="button"
                            onClick={() => setListLimit((n) => n + 60)}
                            className="w-full cursor-pointer rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-2 text-xs font-medium text-[#1B3B5A] transition-colors hover:border-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#5B9BD5] dark:hover:border-[#5B9BD5]"
                          >
                            <Ruby text={t.filters.loadMore(filteredUniversities.length - listLimit)} />
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </section>
    </div>
  );
};
