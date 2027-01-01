import { ArrowRight, ArrowUpDown, Check, ChevronLeft, ChevronRight, ExternalLink, MapPin, Plus, RotateCcw, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import type { UIStrings } from '../i18n/translations';
import {
  calculateAdmissionRatePct,
  getCompetitionLevel,
  tText,
} from '../shared/analytics';
import { getOrderedRankings } from '../shared/rankings';
import type { Locale, OverviewStats, OwnershipType, University, UniversityTier } from '../shared/types';
import { Ruby } from './FuriganaContext';
import {
  EDITORIAL_EASE,
  InteractiveCard,
} from './MotionPrimitives';
import { NationalityBar } from './NationalityBar';
import { UniversityCrest } from './UniversityCrest';

const HERO_IMAGE = '/src/assets/images/campus_utokyo_hero_1798648062645.jpg';

const REGIONS = [
  { id: 'all', label: { zh: '全部地区', ja: '全地域', en: 'All Regions' } },
  { id: 'Kanto', label: { zh: '关东', ja: '関東', en: 'Kanto' } },
  { id: 'Kansai', label: { zh: '关西', ja: '関西', en: 'Kansai' } },
  { id: 'Chubu', label: { zh: '中部', ja: '中部', en: 'Chubu' } },
  { id: 'Kyushu', label: { zh: '九州・冲绳', ja: '九州・沖縄', en: 'Kyushu & Okinawa' } },
  { id: 'Tohoku', label: { zh: '东北', ja: '東北', en: 'Tohoku' } },
  { id: 'Chugoku', label: { zh: '中国地方', ja: '中国', en: 'Chugoku' } },
  { id: 'Shikoku', label: { zh: '四国', ja: '四国', en: 'Shikoku' } },
  { id: 'Hokkaido', label: { zh: '北海道', ja: '北海道', en: 'Hokkaido' } },
];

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

interface UniversitiesViewProps {
  universities: University[];
  overview: OverviewStats | null;
  loading: boolean;
  error: string | null;
  search: string;
  onSearchChange: (val: string) => void;
  region: string;
  onRegionChange: (val: string) => void;
  tier: string;
  onTierChange: (val: string) => void;
  ownership: string;
  onOwnershipChange: (val: string) => void;
  sortBy: string;
  onSortByChange: (val: string) => void;
  onResetFilters: () => void;
  onSelectUniversity: (slug: string) => void;
  onJumpToMap: () => void;
  onJumpToLabs: () => void;
  compareUniversityIds: string[];
  onToggleCompareUniversity: (id: string) => void;
  onRetry: () => void;
  locale: Locale;
  t: UIStrings;
}

export const UniversitiesView: React.FC<UniversitiesViewProps> = ({
  universities,
  overview,
  loading,
  error,
  search,
  onSearchChange,
  region,
  onRegionChange,
  tier,
  onTierChange,
  ownership,
  onOwnershipChange,
  sortBy,
  onSortByChange,
  onResetFilters,
  onSelectUniversity,
  onJumpToMap,
  onJumpToLabs,
  compareUniversityIds,
  onToggleCompareUniversity,
  onRetry,
  locale,
  t,
}) => {
  const PAGE_SIZE = 24;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [search, region, tier, ownership, sortBy, universities.length]);

  const totalPages = Math.max(1, Math.ceil(universities.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedUniversities = universities.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const scrollToDirectory = () => {
    const el = document.getElementById('universities-directory');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    scrollToDirectory();
  };

  return (
    <div className="space-y-12">
      {/* Editorial Asymmetric Hero Split (items-stretch, zero gradients) */}
      <section className="grid grid-cols-1 items-stretch gap-8 border-b border-[#E5E2DC] pb-10 lg:grid-cols-12 dark:border-[#272A32]">
        <div className="flex flex-col justify-between space-y-6 lg:col-span-7 lg:py-2">
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby text={t.hero.eyebrow} />
            </p>
            <h1
              className="max-w-2xl text-3xl font-semibold leading-[1.18] tracking-tight text-[#18181B] sm:text-4xl lg:text-[2.65rem] dark:text-[#F4F4F5]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <Ruby text={t.hero.title} />
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby text={t.hero.subtitle} />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={scrollToDirectory}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#1B3B5A] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#142D45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] dark:bg-[#5B9BD5] dark:text-[#111214] dark:hover:bg-[#73ACE0]"
            >
              <span><Ruby text={t.hero.ctaExplore} /></span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={onJumpToMap}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#1B3B5A] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#1B3B5A] whitespace-nowrap transition-colors hover:bg-[#1B3B5A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] dark:border-[#5B9BD5] dark:bg-[#181A1E] dark:text-[#5B9BD5] dark:hover:bg-[#5B9BD5] dark:hover:text-[#111214]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span><Ruby text={t.hero.ctaMap} /></span>
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={onJumpToLabs}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#D4D1C9] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#18181B] whitespace-nowrap transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] dark:border-[#323640] dark:bg-[#181A1E] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
            >
              <span><Ruby text={t.hero.ctaLabs} /></span>
            </motion.button>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] lg:col-span-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <div className="relative min-h-[220px] flex-1 bg-[#EBE8E1] dark:bg-[#202329]">
            <img
              src={HERO_IMAGE}
              alt="Japanese Former Imperial University brick auditorium and autumn ginkgo promenade"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[#E5E2DC] px-4 py-2.5 text-xs text-[#57534E] dark:border-[#2B2E36] dark:text-[#A1A1AA]">
            <span className="min-w-0 truncate sm:whitespace-normal">
              <Ruby
                text={
                  locale === 'zh'
                    ? '全日本 MEXT 设大学院高校全收录 · 国立 85 · 公立 90 · 私立 495'
                    : locale === 'ja'
                      ? '文科省 令和7年度 全大学院設置大学・国立85・公立90・私立495'
                      : 'Complete MEXT FY2025 Coverage · 85 National · 90 Public · 495 Private'
                }
              />
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-[#18181B] dark:text-[#E4E4E7]">
              {overview ? overview.universityCount : 670} UNIV.
            </span>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Strip */}
      <section aria-label="Archive Summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]"><Ruby text={t.hero.metricUniversities} /></p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
            {overview ? overview.universityCount : 670}
          </p>
        </div>
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]"><Ruby text={t.hero.metricGradStudents} /></p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
            {overview ? overview.totalGradStudents.toLocaleString() : '—'}
          </p>
        </div>
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]"><Ruby text={t.hero.metricAvgRatio} /></p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#1B3B5A] dark:text-[#5B9BD5]">
            {overview ? `${overview.averageAcceptanceRatio.toFixed(2)}:1` : '—'}
          </p>
        </div>
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-xs text-[#57534E] dark:text-[#A1A1AA]"><Ruby text={t.hero.metricLabsMembers} /></p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
            {overview ? `${overview.professorCount} / ${overview.memberCount}` : '88 / —'}
          </p>
        </div>
      </section>

      {/* Search & Region Filter Toolbar */}
      <section id="universities-directory" className="space-y-5">
        <div className="flex flex-col gap-4 rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#71717A]"
                aria-hidden="true"
              />
              <label htmlFor="uni-search-input" className="sr-only">
                {t.filters.searchUniversitiesPlaceholder}
              </label>
              <input
                id="uni-search-input"
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.filters.searchUniversitiesPlaceholder}
                className="w-full rounded-md border border-[#E5E2DC] bg-[#F8F7F4] py-2.5 pl-10 pr-9 text-sm text-[#18181B] placeholder:text-[#78716C] transition-colors focus:border-[#1B3B5A] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#5B9BD5] dark:focus:bg-[#181A1E]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#78716C] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <ArrowUpDown className="h-4 w-4 text-[#78716C] dark:text-[#71717A]" aria-hidden="true" />
              <label htmlFor="uni-sort-select" className="sr-only">
                {t.filters.sortLabel}
              </label>
              <select
                id="uni-sort-select"
                value={sortBy}
                onChange={(e) => onSortByChange(e.target.value)}
                className="cursor-pointer rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-2.5 text-sm text-[#18181B] focus:border-[#1B3B5A] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:focus:border-[#5B9BD5]"
              >
                <option value="tier">{t.filters.sortTier}</option>
                <option value="founded">{t.filters.sortFounded}</option>
                <option value="ratio_asc">{t.filters.sortRatioAsc}</option>
                <option value="ratio_desc">{t.filters.sortRatioDesc}</option>
                <option value="students_desc">{t.filters.sortStudentsDesc}</option>
                <option value="intl_desc">{t.filters.sortIntlDesc}</option>
              </select>
            </div>
          </div>

          {/* University Tier Filter Row */}
          <div className="border-t border-[#EFECE6] pt-3 dark:border-[#252830]">
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="University tier filter">
              {TIER_KEYS.map((tierKey) => {
                const active = tier === tierKey;
                return (
                  <button
                    key={tierKey}
                    type="button"
                    onClick={() => onTierChange(tierKey)}
                    aria-pressed={active}
                    className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'text-white dark:text-[#111214]'
                        : 'text-[#57534E] hover:bg-[#F0EEE9] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#23262F] dark:hover:text-[#F4F4F5]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="tier-filter-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 35 }}
                        className="absolute inset-0 rounded-md bg-[#1B3B5A] dark:bg-[#5B9BD5]"
                      />
                    )}
                    <span className="relative z-10"><Ruby text={t.tiers[tierKey]} /></span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ownership & Region Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE6] pt-3 dark:border-[#252830]">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-md border border-[#E5E2DC] bg-[#F8F7F4] p-0.5 dark:border-[#2B2E36] dark:bg-[#111214]" role="group" aria-label="Ownership filter">
                {OWNERSHIP_KEYS.map((ownKey) => {
                  const active = ownership === ownKey;
                  return (
                    <button
                      key={ownKey}
                      type="button"
                      onClick={() => onOwnershipChange(ownKey)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#1B3B5A] text-white dark:bg-[#5B9BD5] dark:text-[#111214]'
                          : 'text-[#57534E] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                      }`}
                    >
                      <Ruby text={ownKey === 'all' ? t.filters.allOwnership : t.ownership[ownKey]} />
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Region filter">
                {REGIONS.map((r) => {
                  const active = region === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onRegionChange(r.id)}
                      aria-pressed={active}
                      className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'text-white dark:text-[#111214]'
                          : 'text-[#57534E] hover:bg-[#F0EEE9] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#23262F] dark:hover:text-[#F4F4F5]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="region-filter-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 35 }}
                          className="absolute inset-0 rounded-md bg-[#18181B] dark:bg-[#E4E4E7]"
                        />
                      )}
                      <span className="relative z-10"><Ruby text={tText(r.label, locale)} /></span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#57534E] dark:text-[#A1A1AA]">
              <span className="font-mono tabular-nums"><Ruby text={t.filters.resultsCount(universities.length)} /></span>
              {(search || region !== 'all' || tier !== 'all' || ownership !== 'all' || sortBy !== 'tier') && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span><Ruby text={t.filters.resetFilters} /></span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2" aria-busy="true">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 dark:border-[#2B2E36] dark:bg-[#181A1E]"
              >
                <div className="h-6 w-44 rounded bg-[#EBE8E1] dark:bg-[#252830]" />
                <div className="mt-4 h-4 w-full rounded bg-[#F0EEE9] dark:bg-[#202329]" />
                <div className="mt-6 grid grid-cols-4 gap-3">
                  {[1, 2, 3, 4].map((k) => (
                    <div key={k} className="h-14 rounded bg-[#F0EEE9] dark:bg-[#202329]" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-lg border border-[#B83B2A] bg-[#FFFFFF] p-8 text-center dark:border-[#E05A47] dark:bg-[#181A1E]">
            <p className="text-sm font-medium text-[#B83B2A] dark:text-[#E05A47]"><Ruby text={t.states.errorTitle} /></p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#A1A1AA]">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 cursor-pointer rounded-md bg-[#1B3B5A] px-4 py-2 text-xs font-medium text-white dark:bg-[#5B9BD5] dark:text-[#111214]"
            >
              <Ruby text={t.states.retry} />
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && universities.length === 0 && (
          <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-12 text-center dark:border-[#2B2E36] dark:bg-[#181A1E]">
            <p className="text-base font-medium text-[#18181B] dark:text-[#F4F4F5]"><Ruby text={t.states.emptyTitle} /></p>
            <p className="mt-2 text-sm text-[#57534E] dark:text-[#A1A1AA]"><Ruby text={t.states.emptyDesc} /></p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 cursor-pointer rounded-md border border-[#D4D1C9] px-4 py-2 text-xs font-medium text-[#18181B] hover:border-[#1B3B5A] dark:border-[#323640] dark:text-[#F4F4F5]"
            >
              <Ruby text={t.filters.resetFilters} />
            </button>
          </div>
        )}

        {/* Populated Architectural University Grid (Paginated for instant 60fps across 670 schools) */}
        {!loading && !error && universities.length > 0 && (
          <div className="space-y-6">
          <div
            className="grid grid-cols-1 gap-6 lg:grid-cols-2"
            data-testid="universities-grid"
          >
            {pagedUniversities.map((uni) => {
              const level = getCompetitionLevel(uni.acceptanceRatio);
              const admitPct = calculateAdmissionRatePct(uni.annualApplicants, uni.annualAdmitted);
              const inCompare = compareUniversityIds.includes(uni.id);

              const ratioColorClass =
                level === 'high'
                  ? 'text-[#B83B2A] dark:text-[#E05A47]'
                  : level === 'medium'
                    ? 'text-[#A16207] dark:text-[#E59A38]'
                    : 'text-[#2D6A4F] dark:text-[#4EA87E]';

              return (
                <InteractiveCard
                  key={uni.id}
                  className="flex flex-col justify-between rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 transition-colors hover:border-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:hover:border-[#5B9BD5]"
                >
                  <div>
                    {/* Top Identity Row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <UniversityCrest
                          slug={uni.slug}
                          shortCode={uni.shortCode}
                          logoUrl={uni.logoUrl}
                          officialUrl={uni.officialUrl}
                          name={tText(uni.name, locale)}
                          linkToOfficial
                          className="h-11 w-11 shrink-0 text-[#1B3B5A] dark:text-[#5B9BD5]"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#78716C] dark:text-[#A1A1AA]">
                            <span className="font-medium text-[#1B3B5A] dark:text-[#5B9BD5]">
                              <Ruby text={t.tiers[uni.tier]} /> · <Ruby text={t.ownership[uni.ownership]} />
                            </span>
                            <span aria-hidden="true">·</span>
                            <span><Ruby text={tText(uni.city, locale)} /></span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{uni.foundedYear}</span>
                          </div>
                          <h2
                            className="mt-1 text-xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            <a
                              href={uni.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transition-colors hover:text-[#1B3B5A] hover:underline dark:hover:text-[#5B9BD5]"
                            >
                              <Ruby text={tText(uni.name, locale)} />
                            </a>
                          </h2>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                            {getOrderedRankings(uni).map((rk, rIdx) => (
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

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onToggleCompareUniversity(uni.id)}
                        aria-pressed={inCompare}
                        aria-label={`${inCompare ? t.university.inCompare : t.university.addCompare} ${tText(uni.name, locale)}`}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          inCompare
                            ? 'border-[#1B3B5A] bg-[#1B3B5A] text-white dark:border-[#5B9BD5] dark:bg-[#5B9BD5] dark:text-[#111214]'
                            : 'border-[#E5E2DC] bg-[#F8F7F4] text-[#57534E] hover:border-[#1B3B5A] hover:text-[#18181B] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#A1A1AA] dark:hover:border-[#5B9BD5] dark:hover:text-[#F4F4F5]'
                        }`}
                      >
                        {inCompare ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        <span><Ruby text={inCompare ? t.university.inCompare : t.university.addCompare} /></span>
                      </motion.button>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                      <Ruby text={tText(uni.tagline, locale)} />
                    </p>

                    {/* Key Admissions Metrics Strip (Hairline grid, zero nested cards) */}
                    <div className="mt-5 grid grid-cols-2 gap-4 border-y border-[#EFECE6] py-4 sm:grid-cols-4 dark:border-[#252830]">
                      <div>
                        <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                          <Ruby text={t.university.acceptanceRatio} />
                        </p>
                        <p className={`mt-1 font-mono text-lg font-semibold tabular-nums ${ratioColorClass}`}>
                          {uni.acceptanceRatio.toFixed(2)}:1
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                          <Ruby text={t.competition[level]} /> · {admitPct}%
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                          <Ruby text={t.university.gradStudents} />
                        </p>
                        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                          {uni.totalGradStudents.toLocaleString()}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                          M {uni.masterStudents.toLocaleString()} / D {uni.doctoralStudents.toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                          <Ruby text={t.university.annualApplicantsAdmitted} />
                        </p>
                        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                          {uni.annualApplicants.toLocaleString()}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                          / {uni.annualAdmitted.toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                          <Ruby text={t.university.intlShare} />
                        </p>
                        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                          {uni.internationalRatioPct}%
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                          <Ruby text={`¥${(uni.tuitionJpy / 10000).toFixed(1)}万/yr`} />
                        </p>
                      </div>
                    </div>

                    {/* Nationality Breakdown */}
                    <div className="mt-4">
                      <p className="mb-2 text-xs text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.university.nationalityDistribution} />
                      </p>
                      <NationalityBar stats={uni.nationalities} locale={locale} compact maxLegend={5} />
                    </div>

                    {/* Official Links & Data Source */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-[#EFECE6] pt-3 text-xs dark:border-[#252830]">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <a
                          href={uni.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                        >
                          <span><Ruby text={t.sources.officialSite} /></span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                        {uni.logoUrl && (
                          <>
                            <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">/</span>
                            <a
                              href={uni.logoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1B3B5A] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#5B9BD5]"
                            >
                              <span><Ruby text={t.sources.officialLogo} /></span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </>
                        )}
                        <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">/</span>
                        <a
                          href={uni.admissionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1B3B5A] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#5B9BD5]"
                        >
                          <span><Ruby text={t.sources.admissionsPortal} /></span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                        <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">/</span>
                        <a
                          href={uni.dataSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1B3B5A] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#5B9BD5]"
                        >
                          <span><Ruby text={t.sources.officialStats} /></span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                      <span className="truncate text-[11px] text-[#78716C] dark:text-[#71717A]" title={tText(uni.dataSourceLabel, locale)}>
                        <Ruby text={t.sources.dataSourcePrefix} />: <Ruby text={tText(uni.dataSourceLabel, locale)} />
                      </span>
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-[#EFECE6] pt-4 dark:border-[#252830]">
                    <div className="space-y-0.5 text-xs">
                      {uni.officialGradSchoolCount && uni.officialMajorCount && uni.officialFacultyCount ? (
                        <p className="font-mono font-medium tabular-nums text-[#18181B] dark:text-[#E4E4E7]">
                          <Ruby
                            text={t.university.officialScaleSummary(
                              uni.officialGradSchoolCount,
                              uni.officialMajorCount,
                              uni.officialFacultyCount
                            )}
                          />
                        </p>
                      ) : null}
                      <p className="font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.university.indexedSampleSummary(uni.majorCount ?? 0, uni.professorCount ?? 0)} />
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                      onClick={() => onSelectUniversity(uni.slug)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1B3B5A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B5A] dark:text-[#5B9BD5] dark:focus-visible:outline-[#5B9BD5]"
                    >
                      <span><Ruby text={t.university.viewDetail} /></span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Universities pagination"
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] px-4 py-3 text-xs dark:border-[#2B2E36] dark:bg-[#181A1E]"
            >
              <span className="font-mono tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                <Ruby text={t.filters.pageInfo(safePage, totalPages)} /> · <Ruby text={t.filters.resultsCount(universities.length)} />
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-3 py-1.5 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#323640] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span><Ruby text={t.filters.prevPage} /></span>
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-3 py-1.5 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#323640] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5]"
                >
                  <span><Ruby text={t.filters.nextPage} /></span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
          </div>
        )}
      </section>
    </div>
  );
};
