import { ArrowRight, Check, ChevronLeft, ChevronRight, ExternalLink, Plus, RotateCcw, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useMemo, useState } from 'react';
import type { UIStrings } from '../i18n/translations';
import { aggregateLabStats, tText } from '../shared/analytics';
import type {
  FieldCategory,
  Locale,
  NationalityCode,
  Professor,
  University,
} from '../shared/types';
import { Ruby } from './FuriganaContext';
import {
  EDITORIAL_EASE,
  InteractiveCard,
} from './MotionPrimitives';
import { NationalityBar } from './NationalityBar';

const LAB_IMAGE = '/src/assets/images/research_lab_interior_1798648062676.jpg';

const NAT_FILTER_OPTIONS: { code: NationalityCode | 'all'; label: { zh: string; ja: string; en: string } }[] = [
  { code: 'all', label: { zh: '全部成员国籍', ja: '全国籍', en: 'All Nationalities' } },
  { code: 'JP', label: { zh: '含日本成员', ja: '日本人在籍', en: 'Japan (JP)' } },
  { code: 'CN', label: { zh: '含中国大陆成员', ja: '中国人在籍', en: 'China (CN)' } },
  { code: 'KR', label: { zh: '含韩国成员', ja: '韓国人在籍', en: 'South Korea (KR)' } },
  { code: 'TW', label: { zh: '含中国台湾成员', ja: '台湾出身在籍', en: 'Taiwan (TW)' } },
  { code: 'VN', label: { zh: '含越南成员', ja: 'ベトナム人在籍', en: 'Vietnam (VN)' } },
  { code: 'IN', label: { zh: '含印度成员', ja: 'インド人在籍', en: 'India (IN)' } },
  { code: 'ID', label: { zh: '含印尼成员', ja: 'インドネシア人在籍', en: 'Indonesia (ID)' } },
  { code: 'DE', label: { zh: '含德国成员', ja: 'ドイツ人在籍', en: 'Germany (DE)' } },
  { code: 'US', label: { zh: '含美国成员', ja: 'アメリカ人在籍', en: 'USA (US)' } },
];

interface ProfessorsViewProps {
  professors: Professor[];
  universities: University[];
  loading: boolean;
  search: string;
  onSearchChange: (v: string) => void;
  universitySlug: string;
  onUniversityChange: (v: string) => void;
  field: FieldCategory | 'all';
  onFieldChange: (v: FieldCategory | 'all') => void;
  nationality: NationalityCode | 'all';
  onNationalityChange: (v: NationalityCode | 'all') => void;
  englishOnly: boolean;
  onEnglishOnlyChange: (v: boolean) => void;
  onReset: () => void;
  onInspectProfessor: (prof: Professor) => void;
  compareProfessorIds: string[];
  onToggleCompareProfessor: (id: string) => void;
  locale: Locale;
  t: UIStrings;
}

export const ProfessorsView: React.FC<ProfessorsViewProps> = ({
  professors,
  universities,
  loading,
  search,
  onSearchChange,
  universitySlug,
  onUniversityChange,
  field,
  onFieldChange,
  nationality,
  onNationalityChange,
  englishOnly,
  onEnglishOnlyChange,
  onReset,
  onInspectProfessor,
  compareProfessorIds,
  onToggleCompareProfessor,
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
  const PAGE_SIZE = 18;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [search, universitySlug, field, nationality, englishOnly, professors.length]);

  const totalPages = Math.max(1, Math.ceil(professors.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedProfessors = useMemo(
    () => professors.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [professors, safePage]
  );

  const { totalTeams, totalMembers } = useMemo(() => {
    let teams = 0;
    let members = 0;
    for (let i = 0; i < professors.length; i++) {
      const st = professors[i].subTeams;
      teams += st.length;
      for (let j = 0; j < st.length; j++) {
        members += st[j].members.length;
      }
    }
    return { totalTeams: teams, totalMembers: members };
  }, [professors]);

  return (
    <div className="space-y-8">
      {/* Editorial Spotlight Banner */}
      <section className="grid grid-cols-1 items-stretch gap-6 rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 lg:grid-cols-12 dark:border-[#2B2E36] dark:bg-[#181A1E]">
        <div className="flex flex-col justify-between space-y-4 lg:col-span-8">
          <div>
            <p className="text-xs font-medium text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby
                text={
                  locale === 'zh'
                    ? '旧帝大导师 · 下属研究小组 · 成员国籍与出生背景档案'
                    : locale === 'ja'
                      ? '旧帝大指導教員・研究班構成・在籍メンバー国籍・生年アーカイブ'
                      : 'Imperial Faculty · Sub-Team Architecture · Member Nationality & Origin'
                }
              />
            </p>
            <h1
              className="mt-2 text-2xl font-semibold text-[#18181B] sm:text-3xl dark:text-[#F4F4F5]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <Ruby text={t.nav.professors} />
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby
                text={
                  locale === 'zh'
                    ? '直接检索教授的核心研究方向、名下划分几个细分团队、团队总人数以及每位成员的国籍、出生年份、出生地与本科出身校，助你精准匹配套磁目标。'
                    : locale === 'ja'
                      ? '各指導教授の研究テーマ、配下研究班の数、総在籍人数、メンバーの国籍・生年・出身地・出身大学まで一覧で確認できます。'
                      : 'Inspect each professor’s research agenda, number of active sub-teams, headcount, and individual member nationalities, birth years, origins, and alma maters.'
                }
              />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-[#EFECE6] pt-4 text-xs dark:border-[#252830]">
            <div>
              <span className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.professorsCount} />: </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                {professors.length}
              </span>
            </div>
            <div>
              <span className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.professor.subTeamsTitle} />: </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                {totalTeams}
              </span>
            </div>
            <div>
              <span className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.professor.membersCount(totalMembers)} /></span>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-md border border-[#E5E2DC] lg:col-span-4 dark:border-[#2B2E36]">
          <img
            src={LAB_IMAGE}
            alt="Japanese university engineering and computer science research laboratory"
            referrerPolicy="no-referrer"
            className="h-44 w-full object-cover lg:h-full"
          />
        </div>
      </section>

      {/* Filter Bar */}
      <div className="space-y-3 rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 dark:border-[#2B2E36] dark:bg-[#181A1E]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]"
              aria-hidden="true"
            />
            <label htmlFor="prof-search-input" className="sr-only">
              {t.filters.searchProfessorsPlaceholder}
            </label>
            <input
              id="prof-search-input"
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.filters.searchProfessorsPlaceholder}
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
            <label htmlFor="prof-uni-select" className="sr-only">
              {t.filters.allUniversities}
            </label>
            <select
              id="prof-uni-select"
              value={universitySlug}
              onChange={(e) => onUniversityChange(e.target.value)}
              className="w-full cursor-pointer rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-2 text-sm text-[#18181B] focus:border-[#1B3B5A] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5]"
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
            <label htmlFor="prof-field-select" className="sr-only">
              {t.filters.allFields}
            </label>
            <select
              id="prof-field-select"
              value={field}
              onChange={(e) => onFieldChange(e.target.value as FieldCategory | 'all')}
              className="w-full cursor-pointer rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-2 text-sm text-[#18181B] focus:border-[#1B3B5A] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5]"
            >
              <option value="all">{t.filters.allFields}</option>
              {(Object.keys(t.fields) as FieldCategory[]).map((fc) => (
                <option key={fc} value={fc}>
                  {t.fields[fc]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="prof-nat-select" className="sr-only">
              {t.filters.allNationalities}
            </label>
            <select
              id="prof-nat-select"
              value={nationality}
              onChange={(e) => onNationalityChange(e.target.value as NationalityCode | 'all')}
              className="w-full cursor-pointer rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-2 text-sm text-[#18181B] focus:border-[#1B3B5A] focus:outline-none dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5]"
            >
              {NAT_FILTER_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {tText(opt.label, locale)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE6] pt-3 dark:border-[#252830]">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#18181B] dark:text-[#E4E4E7]">
            <input
              type="checkbox"
              checked={englishOnly}
              onChange={(e) => onEnglishOnlyChange(e.target.checked)}
              className="h-4 w-4 rounded border-[#D4D1C9] accent-[#1B3B5A] dark:accent-[#5B9BD5]"
            />
            <span><Ruby text={t.professor.englishOk} /></span>
          </label>

          <div className="flex items-center gap-3 text-xs text-[#57534E] dark:text-[#A1A1AA]">
            <span className="font-mono tabular-nums"><Ruby text={t.filters.resultsCount(professors.length)} /></span>
            {(search || universitySlug !== 'all' || field !== 'all' || nationality !== 'all' || englishOnly) && (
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

      {/* Professors Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 dark:border-[#2B2E36] dark:bg-[#181A1E]"
            />
          ))}
        </div>
      ) : professors.length === 0 ? (
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-12 text-center dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-base font-medium text-[#18181B] dark:text-[#F4F4F5]"><Ruby text={t.states.emptyTitle} /></p>
          <p className="mt-1 text-sm text-[#57534E] dark:text-[#A1A1AA]"><Ruby text={t.states.emptyDesc} /></p>
        </div>
      ) : (
        <div className="space-y-6">
          <div
            className="grid grid-cols-1 gap-6 lg:grid-cols-2"
            data-testid="professors-grid"
          >
          {pagedProfessors.map((prof) => {
            const stats = aggregateLabStats(prof);
            const inCompare = compareProfessorIds.includes(prof.id);
            return (
              <InteractiveCard
                key={prof.id}
                className="flex flex-col justify-between rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-6 transition-colors hover:border-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:hover:border-[#5B9BD5]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                        {uniUrlBySlug.get(prof.universitySlug) ? (
                          <a
                            href={uniUrlBySlug.get(prof.universitySlug)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#57534E] transition-colors hover:text-[#1B3B5A] hover:underline dark:text-[#D4D4D8] dark:hover:text-[#5B9BD5]"
                          >
                            <Ruby text={tText(prof.universityName, locale)} />
                          </a>
                        ) : (
                          <Ruby text={tText(prof.universityName, locale)} />
                        )}{' '}
                        · <Ruby text={tText(prof.graduateSchool, locale)} /> ·{' '}
                        <Ruby text={tText(prof.majorName, locale)} />
                      </p>
                      <h2
                        className="mt-1 text-xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        <Ruby text={tText(prof.name, locale)} />{' '}
                        <span className="font-sans text-xs font-normal text-[#78716C] dark:text-[#A1A1AA]">
                          / <Ruby text={tText(prof.title, locale)} />
                        </span>
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-[#1B3B5A] dark:text-[#5B9BD5]">
                        <Ruby text={tText(prof.labName, locale)} />
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onToggleCompareProfessor(prof.id)}
                      aria-pressed={inCompare}
                      aria-label={`${inCompare ? t.university.inCompare : t.university.addCompare} ${tText(prof.name, locale)}`}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        inCompare
                          ? 'border-[#1B3B5A] bg-[#1B3B5A] text-white dark:border-[#5B9BD5] dark:bg-[#5B9BD5] dark:text-[#111214]'
                          : 'border-[#E5E2DC] bg-[#F8F7F4] text-[#57534E] hover:border-[#1B3B5A] hover:text-[#18181B] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#A1A1AA]'
                      }`}
                    >
                      {inCompare ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      <span><Ruby text={inCompare ? t.university.inCompare : t.university.addCompare} /></span>
                    </motion.button>
                  </div>

                  {/* Research Focus */}
                  <p className="mt-3 text-sm font-medium text-[#18181B] dark:text-[#E4E4E7]">
                    <Ruby text={tText(prof.researchFocus, locale)} />
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                    <Ruby text={prof.keywords.map((k) => tText(k, locale)).join(' · ')} />
                  </p>

                  {/* Sub-teams & Headcount Metrics */}
                  <div className="mt-4 grid grid-cols-3 gap-3 border-y border-[#EFECE6] py-3.5 dark:border-[#252830]">
                    <div>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.professor.subTeamsShort} />
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                        <Ruby text={t.professor.subTeamsCount(stats.teamCount)} />
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.professor.totalMembersLabel} />
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                        <Ruby text={t.professor.membersCount(stats.totalMembers)} />
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A1A1AA]">
                        <Ruby text={t.professor.avgBirthYear} />
                      </p>
                      <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-[#1B3B5A] dark:text-[#5B9BD5]">
                        {stats.averageBirthYear}
                      </p>
                    </div>
                  </div>

                  {/* Sub-Team List Preview */}
                  <div className="mt-3.5 space-y-1">
                    {prof.subTeams.map((tm, idx) => (
                      <div
                        key={tm.id}
                        className="flex items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#A1A1AA]"
                      >
                        <span className="truncate">
                          <span className="font-mono text-[#78716C] dark:text-[#71717A]">
                            0{idx + 1}.
                          </span>{' '}
                          <span className="text-[#18181B] dark:text-[#E4E4E7]">
                            <Ruby text={tText(tm.name, locale)} />
                          </span>
                        </span>
                        <span className="font-mono shrink-0 tabular-nums text-[#78716C] dark:text-[#A1A1AA]">
                          {tm.members.length}p
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Lab Nationality Distribution */}
                  <div className="mt-4">
                    <NationalityBar
                      stats={stats.nationalityBreakdown}
                      locale={locale}
                      compact
                      maxLegend={4}
                    />
                  </div>
                </div>

                {/* Official Links & Footer Action */}
                <div className="mt-4 space-y-3 border-t border-[#EFECE6] pt-3.5 dark:border-[#252830]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <a
                      href={prof.labUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                    >
                      <span><Ruby text={t.sources.labPortal} /></span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">/</span>
                    <a
                      href={prof.researchmapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1B3B5A] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#5B9BD5]"
                    >
                      <span><Ruby text={t.sources.researchmap} /></span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <span className="text-[#D4D1C9] dark:text-[#3F434F]" aria-hidden="true">/</span>
                    <a
                      href={prof.kakenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1B3B5A] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#5B9BD5]"
                    >
                      <span><Ruby text={t.sources.kaken} /></span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                      <Ruby text={prof.jlptRequirement} /> · ¥{prof.recentFundingJpyM}M
                    </span>
                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                      onClick={() => onInspectProfessor(prof)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                    >
                      <span><Ruby text={t.professor.inspectLab} /></span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              </InteractiveCard>
            );
          })}
          </div>

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] px-4 py-3 text-xs dark:border-[#2B2E36] dark:bg-[#181A1E]">
              <span className="font-mono tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                <Ruby text={t.filters.pageInfo(safePage, totalPages)} /> ·{' '}
                {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, professors.length)} /{' '}
                {professors.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setPage(safePage - 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-1.5 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span><Ruby text={t.filters.prevPage} /></span>
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setPage(safePage + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#E5E2DC] bg-[#F8F7F4] px-3 py-1.5 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5]"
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
