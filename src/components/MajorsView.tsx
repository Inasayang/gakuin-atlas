import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, RotateCcw, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useMemo, useState } from 'react';
import type { UIStrings } from '../i18n/translations';
import {
  calculateAdmissionRatePct,
  getCompetitionLevel,
  tText,
} from '../shared/analytics';
import type { FieldCategory, Locale, Major, University } from '../shared/types';
import { Ruby } from './FuriganaContext';
import { NationalityBar } from './NationalityBar';

const FIELDS: (FieldCategory | 'all')[] = [
  'all',
  'cs_ai',
  'engineering',
  'science',
  'economics',
  'medicine_bio',
  'humanities',
];

interface MajorsViewProps {
  majors: Major[];
  universities: University[];
  loading: boolean;
  search: string;
  onSearchChange: (v: string) => void;
  universitySlug: string;
  onUniversityChange: (v: string) => void;
  field: FieldCategory | 'all';
  onFieldChange: (v: FieldCategory | 'all') => void;
  englishOnly: boolean;
  onEnglishOnlyChange: (v: boolean) => void;
  sortBy: string;
  onSortByChange: (v: string) => void;
  onReset: () => void;
  onSelectUniversity: (slug: string) => void;
  locale: Locale;
  t: UIStrings;
}

export const MajorsView: React.FC<MajorsViewProps> = ({
  majors,
  universities,
  loading,
  search,
  onSearchChange,
  universitySlug,
  onUniversityChange,
  field,
  onFieldChange,
  englishOnly,
  onEnglishOnlyChange,
  sortBy,
  onSortByChange,
  onReset,
  onSelectUniversity,
  locale,
  t,
}) => {
  const uniUrlBySlug = useMemo(() => {
    const map = new Map<string, string>();
    for (const u of universities) {
      map.set(u.slug, u.officialUrl);
    }
    return map;
  }, [universities]);
  const PAGE_SIZE = 30;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [search, universitySlug, field, englishOnly, sortBy, majors.length]);

  const totalPages = Math.max(1, Math.ceil(majors.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedMajors = majors.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E5E2DC] pb-6 dark:border-[#272A32]">
        <h1
          className="text-2xl font-semibold text-[#18181B] sm:text-3xl dark:text-[#F4F4F5]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <Ruby text={t.nav.majors} />
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#57534E] dark:text-[#A1A1AA]">
          <Ruby
            text={
              locale === 'zh'
                ? '横向检索全日本 670 所设大学院高校的重点研究科与专攻，包含在籍规模、参考报录比、英文授课通道与国籍分布。'
                : locale === 'ja'
                  ? '日本全国670大学の主要研究科・専攻について、在籍規模・志願倍率・英語入試・国籍構成を横断比較できます。'
                  : 'Cross-filter accredited graduate schools and departments across all 670 Japanese graduate universities by headcount, acceptance ratio, English tracks, and nationality mix.'
            }
          />
        </p>
      </div>

      {/* Filter Panel */}
      <div className="space-y-3 rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 dark:border-[#2B2E36] dark:bg-[#181A1E]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C] dark:text-[#71717A]"
              aria-hidden="true"
            />
            <label htmlFor="major-search-input" className="sr-only">
              {t.filters.searchMajorsPlaceholder}
            </label>
            <input
              id="major-search-input"
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.filters.searchMajorsPlaceholder}
              className="w-full rounded-md border border-[#E5E2DC] bg-[#F8F7F4] py-2 pl-10 pr-8 text-sm text-[#18181B] placeholder:text-[#78716C] focus:border-[#1B3B5A] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#5B9BD5]"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#78716C]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <label htmlFor="major-uni-select" className="sr-only">
              {t.filters.allUniversities}
            </label>
            <select
              id="major-uni-select"
              value={universitySlug}
              onChange={(e) => onUniversityChange(e.target.value)}
              className="w-full cursor-pointer rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-2 text-sm text-[#18181B] focus:border-[#1B3B5A] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:focus:border-[#5B9BD5]"
            >
              <option value="all">{t.filters.allUniversities}</option>
              {universities.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {tText(u.name, locale)}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="major-sort-select" className="sr-only">
              {t.filters.sortLabel}
            </label>
            <select
              id="major-sort-select"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="w-full cursor-pointer rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-2 text-sm text-[#18181B] focus:border-[#1B3B5A] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:focus:border-[#5B9BD5]"
            >
              <option value="ratio_desc">{t.filters.sortRatioDesc}</option>
              <option value="ratio_asc">{t.filters.sortRatioAsc}</option>
              <option value="headcount_desc">{t.filters.sortStudentsDesc}</option>
              <option value="intl_desc">{t.filters.sortIntlDesc}</option>
            </select>
          </div>

          <div className="flex items-center md:col-span-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#18181B] dark:text-[#E4E4E7]">
              <input
                type="checkbox"
                checked={englishOnly}
                onChange={(e) => onEnglishOnlyChange(e.target.checked)}
                className="h-4 w-4 rounded border-[#D4D1C9] accent-[#1B3B5A] dark:accent-[#5B9BD5]"
              />
              <span className="whitespace-nowrap"><Ruby text={t.major.yes} /></span>
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE6] pt-3 dark:border-[#252830]">
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Discipline filter">
            {FIELDS.map((f) => {
              const active = field === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => onFieldChange(f)}
                  aria-pressed={active}
                  className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'text-white dark:text-[#111214]'
                      : 'text-[#57534E] hover:bg-[#F0EEE9] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#23262F] dark:hover:text-[#F4F4F5]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="major-field-active"
                      transition={{ type: 'spring', stiffness: 460, damping: 35 }}
                      className="absolute inset-0 rounded-md bg-[#1B3B5A] dark:bg-[#5B9BD5]"
                    />
                  )}
                  <span className="relative z-10">
                    <Ruby text={f === 'all' ? t.filters.allFields : t.fields[f]} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#57534E] dark:text-[#A1A1AA]">
            <span className="font-mono tabular-nums"><Ruby text={t.filters.resultsCount(majors.length)} /></span>
            {(search || universitySlug !== 'all' || field !== 'all' || englishOnly) && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span><Ruby text={t.filters.resetFilters} /></span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Data Table */}
      {loading ? (
        <div className="h-80 animate-pulse rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#2B2E36] dark:bg-[#181A1E]" />
      ) : majors.length === 0 ? (
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-12 text-center dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-base font-medium text-[#18181B] dark:text-[#F4F4F5]"><Ruby text={t.states.emptyTitle} /></p>
          <p className="mt-1 text-sm text-[#57534E] dark:text-[#A1A1AA]"><Ruby text={t.states.emptyDesc} /></p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <table className="w-full min-w-[920px] border-collapse text-left text-sm" data-testid="majors-table">
            <thead>
              <tr className="border-b border-[#E5E2DC] bg-[#F8F7F4] text-xs font-medium text-[#57534E] dark:border-[#2B2E36] dark:bg-[#14161A] dark:text-[#A1A1AA]">
                <th className="px-4 py-3"><Ruby text={t.major.majorName} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.headcount} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.applicantsAdmitted} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.ratio} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.intlShare} /></th>
                <th className="px-4 py-3 w-56"><Ruby text={t.major.nationalityMix} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.viewUniversity} /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE6] dark:divide-[#252830]">
              {pagedMajors.map((m) => {
                const lvl = getCompetitionLevel(m.acceptanceRatio);
                const admitPct = calculateAdmissionRatePct(m.applicants, m.admitted);
                const ratioCls =
                  lvl === 'high'
                    ? 'text-[#B83B2A] dark:text-[#E05A47]'
                    : lvl === 'medium'
                      ? 'text-[#A16207] dark:text-[#E59A38]'
                      : 'text-[#2D6A4F] dark:text-[#4EA87E]';
                return (
                  <tr key={m.id} className="transition-colors hover:bg-[#F8F7F4] dark:hover:bg-[#1E2128]">
                    <td className="px-4 py-4 align-top">
                      <p className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                        <Ruby text={tText(m.name, locale)} />
                      </p>
                      <p className="mt-0.5 text-xs text-[#78716C] dark:text-[#A1A1AA]">
                        {uniUrlBySlug.get(m.universitySlug) ? (
                          <a
                            href={uniUrlBySlug.get(m.universitySlug)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#57534E] transition-colors hover:text-[#1B3B5A] hover:underline dark:text-[#D4D4D8] dark:hover:text-[#5B9BD5]"
                          >
                            <Ruby text={tText(m.universityName, locale)} />
                          </a>
                        ) : (
                          <Ruby text={tText(m.universityName, locale)} />
                        )}{' '}
                        · <Ruby text={tText(m.graduateSchool, locale)} /> ·{' '}
                        <Ruby text={m.englishProgram ? t.major.yes : t.major.japaneseTrack} />
                      </p>
                      <p className="mt-1 text-xs text-[#57534E] dark:text-[#A1A1AA]">
                        <Ruby text={tText(m.examNote, locale)} />
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                        <a
                          href={m.departmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                        >
                          <span><Ruby text={t.sources.departmentSite} /></span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                        <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">/</span>
                        <a
                          href={m.admissionGuideUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1B3B5A] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#5B9BD5]"
                        >
                          <span><Ruby text={t.sources.admissionGuide} /></span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                        <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">·</span>
                        <span className="text-[#78716C] dark:text-[#71717A]">
                          <Ruby text={tText(m.dataSourceLabel, locale)} />
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top text-right font-mono tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                      <div>{m.headcount}</div>
                      <div className="text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.major.quota} /> {m.quota}
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top text-right font-mono tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                      {m.applicants} / {m.admitted}
                    </td>
                    <td className="px-4 py-4 align-top text-right">
                      <div className={`font-mono font-semibold tabular-nums ${ratioCls}`}>
                        {m.acceptanceRatio.toFixed(2)}:1
                      </div>
                      <div className="font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.competition[lvl]} /> · {admitPct}%
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top text-right font-mono font-medium tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                      {m.internationalPct}%
                    </td>
                    <td className="px-4 py-4 align-top">
                      <NationalityBar stats={m.nationalities} locale={locale} compact maxLegend={3} />
                    </td>
                    <td className="px-4 py-4 align-top text-right">
                      <button
                        type="button"
                        onClick={() => onSelectUniversity(m.universitySlug)}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#1B3B5A] hover:underline whitespace-nowrap dark:text-[#5B9BD5]"
                      >
                        <span><Ruby text={t.major.viewUniversity} /></span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-[#E5E2DC] bg-[#F8F7F4] px-4 py-3 text-xs dark:border-[#2B2E36] dark:bg-[#14161A]">
              <span className="font-mono tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                <Ruby text={t.filters.pageInfo(safePage, totalPages)} /> · <Ruby text={t.filters.resultsCount(majors.length)} />
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#D4D1C9] bg-[#FFFFFF] px-3 py-1.5 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#323640] dark:bg-[#181A1E] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span><Ruby text={t.filters.prevPage} /></span>
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#D4D1C9] bg-[#FFFFFF] px-3 py-1.5 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#323640] dark:bg-[#181A1E] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5]"
                >
                  <span><Ruby text={t.filters.nextPage} /></span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
