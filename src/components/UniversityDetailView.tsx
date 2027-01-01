import { ArrowLeft, ArrowRight, Check, ExternalLink, Plus, Users } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import type { UIStrings } from '../i18n/translations';
import {
  aggregateLabStats,
  calculateAdmissionRatePct,
  getCompetitionLevel,
  tText,
} from '../shared/analytics';
import { getOrderedRankings } from '../shared/rankings';
import type { Locale, Professor, UniversityDetailResponse } from '../shared/types';
import { Ruby } from './FuriganaContext';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { NationalityBar } from './NationalityBar';
import { UniversityCrest } from './UniversityCrest';

interface UniversityDetailViewProps {
  detail: UniversityDetailResponse | null;
  loading: boolean;
  error: string | null;
  onBack: () => void;
  onRetry: () => void;
  onSelectProfessor: (prof: Professor) => void;
  compareUniversityIds: string[];
  onToggleCompareUniversity: (id: string) => void;
  locale: Locale;
  t: UIStrings;
}

export const UniversityDetailView: React.FC<UniversityDetailViewProps> = ({
  detail,
  loading,
  error,
  onBack,
  onRetry,
  onSelectProfessor,
  compareUniversityIds,
  onToggleCompareUniversity,
  locale,
  t,
}) => {
  if (loading) {
    return (
      <div className="space-y-6" aria-busy="true">
        <div className="h-8 w-44 animate-pulse rounded bg-[#EBE8E1] dark:bg-[#252830]" />
        <div className="h-64 animate-pulse rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#2B2E36] dark:bg-[#181A1E]" />
        <div className="h-72 animate-pulse rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#2B2E36] dark:bg-[#181A1E]" />
      </div>
    );
  }

  if (error || !detail) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span><Ruby text={t.university.backToDirectory} /></span>
        </button>
        <div className="rounded-lg border border-[#B83B2A] bg-[#FFFFFF] p-8 text-center dark:border-[#E05A47] dark:bg-[#181A1E]">
          <p className="text-sm font-medium text-[#B83B2A] dark:text-[#E05A47]"><Ruby text={t.states.errorTitle} /></p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 cursor-pointer rounded-md bg-[#1B3B5A] px-4 py-2 text-xs font-medium text-white dark:bg-[#5B9BD5] dark:text-[#111214]"
          >
            <Ruby text={t.states.retry} />
          </button>
        </div>
      </div>
    );
  }

  const { university: uni, majors, professors } = detail;
  const inCompare = compareUniversityIds.includes(uni.id);
  const maxTrendRatio = Math.max(...uni.yearlyTrends.map((tr) => tr.ratio), 3.5);
  const admitRate = calculateAdmissionRatePct(uni.annualApplicants, uni.annualAdmitted);

  return (
    <div className="space-y-10">
      {/* Back navigation */}
      <div className="flex items-center justify-between gap-4">
        <motion.button
          type="button"
          whileHover={{ x: -2 }}
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#57534E] transition-colors hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span><Ruby text={t.university.backToDirectory} /></span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => onToggleCompareUniversity(uni.id)}
          aria-pressed={inCompare}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
            inCompare
              ? 'border-[#1B3B5A] bg-[#1B3B5A] text-white dark:border-[#5B9BD5] dark:bg-[#5B9BD5] dark:text-[#111214]'
              : 'border-[#D4D1C9] bg-[#FFFFFF] text-[#18181B] hover:border-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5]'
          }`}
        >
          {inCompare ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span><Ruby text={inCompare ? t.university.inCompare : t.university.addCompare} /></span>
        </motion.button>
      </div>

      {/* University Masthead */}
      <section className="grid grid-cols-1 items-stretch gap-8 rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 lg:grid-cols-12 lg:p-8 dark:border-[#2B2E36] dark:bg-[#181A1E]">
        <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
          <div>
            <div className="flex items-center gap-4">
              <UniversityCrest
                slug={uni.slug}
                shortCode={uni.shortCode}
                logoUrl={uni.logoUrl}
                officialUrl={uni.officialUrl}
                name={tText(uni.name, locale)}
                linkToOfficial
                className="h-14 w-14 shrink-0 text-[#1B3B5A] dark:text-[#5B9BD5]"
              />
              <div>
                <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                  <span className="font-medium text-[#1B3B5A] dark:text-[#5B9BD5]">
                    <Ruby text={t.tiers[uni.tier]} /> · <Ruby text={t.ownership[uni.ownership]} />
                  </span>{' '}
                  · <Ruby text={t.university.founded} /> {uni.foundedYear} · <Ruby text={tText(uni.region, locale)} /> · <Ruby text={tText(uni.city, locale)} />
                </p>
                <h1
                  className="mt-1 text-3xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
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
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                  {getOrderedRankings(uni).map((rk, rIdx) => (
                    <React.Fragment key={rk.key}>
                      {rIdx > 0 && <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">/</span>}
                      <span className={rk.key !== 'qs' ? 'font-semibold text-[#1B3B5A] dark:text-[#7FB3E6]' : 'font-medium'}>
                        {rk.shortLabel} {rk.value}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby text={tText(uni.summary, locale)} />
            </p>
          </div>

          <div className="space-y-3 border-t border-[#EFECE6] pt-5 dark:border-[#252830]">
            <p className="text-xs font-medium text-[#78716C] dark:text-[#A1A1AA]">
              <Ruby text={t.university.examTracks} />
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#18181B] dark:text-[#E4E4E7]">
              {uni.examTracks.map((tr, idx) => (
                <React.Fragment key={tr.en}>
                  {idx > 0 && <span className="text-[#A8A29E] dark:text-[#52525B]" aria-hidden="true">/</span>}
                  <span><Ruby text={tText(tr, locale)} /></span>
                </React.Fragment>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={uni.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-3 py-1.5 text-xs font-medium text-[#18181B] whitespace-nowrap transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
              >
                <span><Ruby text={t.sources.officialSite} /></span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {uni.logoUrl && (
                <a
                  href={uni.logoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-3 py-1.5 text-xs font-medium text-[#18181B] whitespace-nowrap transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
                >
                  <span><Ruby text={t.sources.officialLogo} /></span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href={uni.admissionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-3 py-1.5 text-xs font-medium text-[#18181B] whitespace-nowrap transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
              >
                <span><Ruby text={t.sources.admissionsPortal} /></span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={uni.dataSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-3 py-1.5 text-xs font-medium text-[#18181B] whitespace-nowrap transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
              >
                <span><Ruby text={t.sources.officialStats} /></span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {uni.facultyDirectoryUrl && (
                <a
                  href={uni.facultyDirectoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#1B3B5A] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1B3B5A] whitespace-nowrap transition-colors hover:bg-[#1B3B5A] hover:text-white dark:border-[#5B9BD5] dark:bg-[#181A1E] dark:text-[#5B9BD5] dark:hover:bg-[#5B9BD5] dark:hover:text-[#111214]"
                >
                  <span><Ruby text={t.university.fullFacultyDirectory} /></span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="text-[11px] text-[#78716C] dark:text-[#71717A]">
              <Ruby text={t.sources.dataSourcePrefix} />: <Ruby text={tText(uni.dataSourceLabel, locale)} /> · <Ruby text={t.sources.updatedPrefix} />: {uni.dataUpdatedAt}
            </p>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-md border border-[#E5E2DC] lg:col-span-5 dark:border-[#2B2E36]">
          <img
            src={uni.campusImage}
            alt={tText(uni.name, locale)}
            referrerPolicy="no-referrer"
            className="h-56 w-full flex-1 object-cover lg:h-full"
          />
          <div className="flex items-center justify-between border-t border-[#E5E2DC] bg-[#F8F7F4] px-4 py-2 text-xs text-[#57534E] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#A1A1AA]">
            <span><Ruby text={tText(uni.city, locale)} /></span>
            <span className="font-mono tabular-nums">
              <Ruby text={t.university.tuition} />: ¥{uni.tuitionJpy.toLocaleString()}
            </span>
          </div>
        </div>
      </section>

      {/* 4-Column University KPI Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.acceptanceRatio} /></p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#1B3B5A] dark:text-[#5B9BD5]">
            {uni.acceptanceRatio.toFixed(2)}:1
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
            <Ruby text={t.university.admissionRate} /> {admitRate}%
          </p>
        </div>

        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.gradStudents} /></p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
            {uni.totalGradStudents.toLocaleString()}
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
            <Ruby text={t.university.master} /> {uni.masterStudents.toLocaleString()} · <Ruby text={t.university.doctoral} /> {uni.doctoralStudents.toLocaleString()}
          </p>
        </div>

        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.annualApplicantsAdmitted} /></p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
            {uni.annualApplicants.toLocaleString()} / {uni.annualAdmitted.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[#57534E] dark:text-[#A1A1AA]">2026 Academic Year</p>
        </div>

        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.intlShare} /></p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#B83B2A] dark:text-[#E05A47]">
            {uni.internationalRatioPct}%
          </p>
          <p className="mt-1 font-mono text-xs tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
            {(uni.totalGradStudents - (uni.nationalities.find((n) => n.code === 'JP')?.count || 0)).toLocaleString()} intl.
          </p>
        </div>
      </section>

      {/* Trends + Nationality Breakdown */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 3-Year Acceptance Ratio Trend */}
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 lg:col-span-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <h2 className="text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5]">
            <Ruby text={t.university.threeYearTrend} />
          </h2>
          <div className="mt-6 flex h-44 items-end justify-around gap-6 border-b border-[#EFECE6] pb-3 dark:border-[#252830]">
            {uni.yearlyTrends.map((tr, i) => {
              const pct = Math.max(20, Math.round((tr.ratio / maxTrendRatio) * 100));
              return (
                <div key={tr.year} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                    {tr.ratio.toFixed(2)}:1
                  </span>
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.45, delay: i * 0.08, ease: EDITORIAL_EASE }}
                    style={{ height: `${pct}%`, transformOrigin: 'bottom center' }}
                    className={`w-12 rounded-t-sm ${
                      i === uni.yearlyTrends.length - 1
                        ? 'bg-[#1B3B5A] dark:bg-[#5B9BD5]'
                        : 'bg-[#CBD5E1] dark:bg-[#333844]'
                    }`}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-3 text-center">
            {uni.yearlyTrends.map((tr) => (
              <div key={tr.year}>
                <p className="font-mono text-xs font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                  {tr.year}
                </p>
                <p className="font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                  {tr.applicants.toLocaleString()} / {tr.admitted.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full Nationality Breakdown */}
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 lg:col-span-7 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <h2 className="text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5]">
            <Ruby text={t.university.nationalityDistribution} />
          </h2>
          <div className="mt-4">
            <NationalityBar stats={uni.nationalities} locale={locale} maxLegend={8} />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[#EFECE6] pt-4 sm:grid-cols-4 dark:border-[#252830]">
            {uni.nationalities.map((nat) => (
              <div key={nat.code} className="flex items-baseline justify-between gap-2 text-xs">
                <span className="truncate text-[#57534E] dark:text-[#A1A1AA]"><Ruby text={tText(nat.name, locale)} /></span>
                <span className="font-mono font-medium tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                  {nat.count.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Scale vs. Detailed Sample Notice */}
      {uni.officialGradSchoolCount && uni.officialMajorCount && uni.officialFacultyCount && (
        <section className="flex flex-col justify-between gap-4 rounded-lg border border-[#E5E2DC] bg-[#F8F7F4] p-5 md:flex-row md:items-center dark:border-[#2B2E36] dark:bg-[#14161A]">
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold tabular-nums text-[#1B3B5A] dark:text-[#5B9BD5]">
              <Ruby
                text={t.university.officialScaleSummary(
                  uni.officialGradSchoolCount,
                  uni.officialMajorCount,
                  uni.officialFacultyCount
                )}
              />
            </p>
            <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby
                text={t.university.coverageNote(
                  majors.length,
                  uni.officialMajorCount,
                  professors.length,
                  uni.officialFacultyCount
                )}
              />
            </p>
          </div>
          {uni.facultyDirectoryUrl && (
            <a
              href={uni.facultyDirectoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-[#1B3B5A] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#1B3B5A] whitespace-nowrap transition-colors hover:bg-[#1B3B5A] hover:text-white md:self-center dark:border-[#5B9BD5] dark:bg-[#181A1E] dark:text-[#5B9BD5] dark:hover:bg-[#5B9BD5] dark:hover:text-[#111214]"
            >
              <span><Ruby text={t.university.fullFacultyDirectory} /></span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </section>
      )}

      {/* Affiliated Majors Table */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            className="text-xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Ruby text={t.university.affiliatedMajors} />
          </h2>
          {uni.officialMajorCount && (
            <span className="font-mono text-xs tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby text={t.university.majorsCoverageBadge(majors.length, uni.officialMajorCount)} />
            </span>
          )}
        </div>
        <div className="overflow-x-auto rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E2DC] bg-[#F8F7F4] text-xs font-medium text-[#57534E] dark:border-[#2B2E36] dark:bg-[#14161A] dark:text-[#A1A1AA]">
                <th className="px-4 py-3"><Ruby text={t.major.graduateSchool} /> / <Ruby text={t.major.majorName} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.headcount} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.applicantsAdmitted} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.ratio} /></th>
                <th className="px-4 py-3 text-right"><Ruby text={t.major.intlShare} /></th>
                <th className="px-4 py-3"><Ruby text={t.major.examNotes} /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE6] dark:divide-[#252830]">
              {majors.map((m) => {
                const lvl = getCompetitionLevel(m.acceptanceRatio);
                const ratioCls =
                  lvl === 'high'
                    ? 'text-[#B83B2A] dark:text-[#E05A47]'
                    : lvl === 'medium'
                      ? 'text-[#A16207] dark:text-[#E59A38]'
                      : 'text-[#2D6A4F] dark:text-[#4EA87E]';
                return (
                  <tr key={m.id} className="transition-colors hover:bg-[#F8F7F4] dark:hover:bg-[#1E2128]">
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#18181B] dark:text-[#F4F4F5]"><Ruby text={tText(m.name, locale)} /></p>
                      <p className="mt-0.5 text-xs text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={tText(m.graduateSchool, locale)} /> · <Ruby text={t.fields[m.fieldCategory]} />
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                      {m.headcount}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                      {m.applicants} / {m.admitted}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className={`font-mono font-semibold tabular-nums ${ratioCls}`}>
                        {m.acceptanceRatio.toFixed(2)}:1
                      </span>
                      <span className="ml-1.5 text-xs text-[#78716C] dark:text-[#A1A1AA]">
                        (<Ruby text={t.competition[lvl]} />)
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                      {m.internationalPct}%
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#57534E] dark:text-[#A1A1AA]">
                      <p><Ruby text={tText(m.examNote, locale)} /></p>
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
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Affiliated Professors & Research Labs */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            className="text-xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Ruby text={t.university.affiliatedProfessors} />
          </h2>
          {uni.officialFacultyCount && (
            <span className="font-mono text-xs tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby text={t.university.labsCoverageBadge(professors.length, uni.officialFacultyCount)} />
            </span>
          )}
        </div>
        {professors.length === 0 ? (
          <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 dark:border-[#2B2E36] dark:bg-[#181A1E]">
            <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby text={t.university.noCuratedLabsNote(uni.officialFacultyCount ?? 60)} />
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {uni.facultyDirectoryUrl && (
                <a
                  href={uni.facultyDirectoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1B3B5A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#142D45] dark:bg-[#5B9BD5] dark:text-[#111214] dark:hover:bg-[#73ACE0]"
                >
                  <span><Ruby text={t.university.fullFacultyDirectory} /></span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href={uni.admissionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D1C9] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] dark:border-[#323640] dark:bg-[#14161A] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
              >
                <span><Ruby text={t.sources.admissionsPortal} /></span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {professors.map((prof) => {
              const stats = aggregateLabStats(prof);
              return (
                <div
                  key={prof.id}
                  className="flex flex-col justify-between rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 transition-colors hover:border-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:hover:border-[#5B9BD5]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                          <Ruby text={tText(prof.graduateSchool, locale)} /> · <Ruby text={tText(prof.majorName, locale)} />
                        </p>
                        <h3 className="mt-1 text-lg font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                          <Ruby text={tText(prof.name, locale)} />{' '}
                          <span className="text-sm font-normal text-[#78716C] dark:text-[#A1A1AA]">
                            / <Ruby text={tText(prof.title, locale)} />
                          </span>
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#1B3B5A] dark:text-[#5B9BD5]">
                          <Ruby text={tText(prof.labName, locale)} />
                        </p>
                      </div>
                      <Users className="h-5 w-5 shrink-0 text-[#78716C] dark:text-[#71717A]" aria-hidden="true" />
                    </div>

                    <p className="mt-3 text-sm text-[#18181B] dark:text-[#E4E4E7]">
                      <Ruby text={tText(prof.researchFocus, locale)} />
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[#EFECE6] py-3 text-xs font-mono tabular-nums text-[#57534E] dark:border-[#252830] dark:text-[#A1A1AA]">
                      <span className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                        <Ruby text={t.professor.subTeamsCount(stats.teamCount)} />
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                        <Ruby text={t.professor.membersCount(stats.totalMembers)} />
                      </span>
                      <span aria-hidden="true">·</span>
                      <span><Ruby text={t.professor.intlCount(stats.internationalCount, stats.internationalPct)} /></span>
                    </div>

                    <div className="mt-3">
                      <NationalityBar stats={stats.nationalityBreakdown} locale={locale} compact maxLegend={4} />
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      onClick={() => onSelectProfessor(prof)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                    >
                      <span><Ruby text={t.professor.inspectLab} /></span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
