import { ArrowRight, Trash2, X } from 'lucide-react';
import React from 'react';
import type { UIStrings } from '../i18n/translations';
import { aggregateLabStats, calculateAdmissionRatePct, tText } from '../shared/analytics';
import { formatQsRankValue } from '../shared/rankings';
import type { Locale, Professor, University } from '../shared/types';
import { Ruby } from './FuriganaContext';
import { NationalityBar } from './NationalityBar';
import { UniversityCrest } from './UniversityCrest';

interface CompareViewProps {
  universities: University[];
  professors: Professor[];
  onRemoveUniversity: (id: string) => void;
  onRemoveProfessor: (id: string) => void;
  onClearAll: () => void;
  onBrowseUniversities: () => void;
  onBrowseProfessors: () => void;
  onInspectProfessor: (prof: Professor) => void;
  onSelectUniversity: (slug: string) => void;
  locale: Locale;
  t: UIStrings;
}

export const CompareView: React.FC<CompareViewProps> = ({
  universities,
  professors,
  onRemoveUniversity,
  onRemoveProfessor,
  onClearAll,
  onBrowseUniversities,
  onBrowseProfessors,
  onInspectProfessor,
  onSelectUniversity,
  locale,
  t,
}) => {
  const isEmpty = universities.length === 0 && professors.length === 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E2DC] pb-6 dark:border-[#272A32]">
        <div>
          <h1
            className="text-2xl font-semibold text-[#18181B] sm:text-3xl dark:text-[#F4F4F5]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <Ruby text={t.compare.title} />
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#57534E] dark:text-[#A1A1AA]">
            <Ruby text={t.compare.subtitle} />
          </p>
        </div>

        {!isEmpty && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E5E2DC] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#B83B2A] transition-colors hover:border-[#B83B2A] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:text-[#E05A47]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span><Ruby text={t.compare.clearAll} /></span>
          </button>
        )}
      </div>

      {isEmpty ? (
        <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-12 text-center dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <p className="text-base font-medium text-[#18181B] dark:text-[#F4F4F5]">
            <Ruby text={t.compare.emptyTitle} />
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E] dark:text-[#A1A1AA]">
            <Ruby text={t.compare.emptyDesc} />
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBrowseUniversities}
              className="cursor-pointer rounded-md bg-[#1B3B5A] px-4 py-2 text-xs font-medium text-white hover:bg-[#142D45] dark:bg-[#5B9BD5] dark:text-[#111214]"
            >
              <Ruby text={t.compare.browseUniversities} />
            </button>
            <button
              type="button"
              onClick={onBrowseProfessors}
              className="cursor-pointer rounded-md border border-[#D4D1C9] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#18181B] hover:border-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5]"
            >
              <Ruby text={t.compare.browseProfessors} />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Universities Comparison */}
          {universities.length > 0 && (
            <section className="space-y-4">
              <h2
                className="text-xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <Ruby text={t.compare.universitiesSection} /> ({universities.length}/3)
              </h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3" data-testid="compare-universities">
                {universities.map((u) => (
                  <div
                    key={u.id}
                    className="flex flex-col justify-between rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <UniversityCrest
                            slug={u.slug}
                            shortCode={u.shortCode}
                            logoUrl={u.logoUrl}
                            officialUrl={u.officialUrl}
                            name={tText(u.name, locale)}
                            linkToOfficial
                            className="h-10 w-10 shrink-0 text-[#1B3B5A] dark:text-[#5B9BD5]"
                          />
                          <div>
                            <h3 className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                              <a
                                href={u.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-colors hover:text-[#1B3B5A] hover:underline dark:hover:text-[#5B9BD5]"
                              >
                                <Ruby text={tText(u.name, locale)} />
                              </a>
                            </h3>
                            <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                              <Ruby text={tText(u.city, locale)} />
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveUniversity(u.id)}
                          aria-label={`${t.compare.remove} ${tText(u.name, locale)}`}
                          className="cursor-pointer p-1 text-[#78716C] hover:text-[#B83B2A]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <dl className="mt-5 divide-y divide-[#EFECE6] text-xs dark:divide-[#252830]">
                        <div className="flex justify-between py-2.5">
                          <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.acceptanceRatio} /></dt>
                          <dd className="font-mono font-semibold tabular-nums text-[#1B3B5A] dark:text-[#5B9BD5]">
                            {u.acceptanceRatio.toFixed(2)}:1 ({calculateAdmissionRatePct(u.annualApplicants, u.annualAdmitted)}%)
                          </dd>
                        </div>
                        <div className="flex justify-between py-2.5">
                          <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.gradStudents} /></dt>
                          <dd className="font-mono font-medium tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                            {u.totalGradStudents.toLocaleString()}
                          </dd>
                        </div>
                        <div className="flex justify-between py-2.5">
                          <dt className="text-[#78716C] dark:text-[#A1A1AA]">
                            <Ruby text={t.university.master} /> / <Ruby text={t.university.doctoral} />
                          </dt>
                          <dd className="font-mono tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                            {u.masterStudents.toLocaleString()} / {u.doctoralStudents.toLocaleString()}
                          </dd>
                        </div>
                        <div className="flex justify-between py-2.5">
                          <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.intlShare} /></dt>
                          <dd className="font-mono font-medium tabular-nums text-[#B83B2A] dark:text-[#E05A47]">
                            {u.internationalRatioPct}%
                          </dd>
                        </div>
                        <div className="flex justify-between py-2.5">
                          <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.theRank} /></dt>
                          <dd className="font-mono font-medium tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                            {u.theRank ?? <span className="font-sans text-[#A8A29E] dark:text-[#52525B]"><Ruby text={t.university.unranked} /></span>}
                          </dd>
                        </div>
                        <div className="flex justify-between py-2.5">
                          <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.usNewsRank} /></dt>
                          <dd className="font-mono font-medium tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                            {u.usNewsRank ?? <span className="font-sans text-[#A8A29E] dark:text-[#52525B]"><Ruby text={t.university.unranked} /></span>}
                          </dd>
                        </div>
                        <div className="flex justify-between py-2.5">
                          <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.csRank} /></dt>
                          <dd className="font-mono font-medium tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                            {u.csRank ?? <span className="font-sans text-[#A8A29E] dark:text-[#52525B]"><Ruby text={t.university.unranked} /></span>}
                          </dd>
                        </div>
                        <div className="flex justify-between py-2.5">
                          <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.qsRank} /></dt>
                          <dd className="font-mono tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                            {formatQsRankValue(u.qsRank)}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-4">
                        <NationalityBar stats={u.nationalities} locale={locale} compact maxLegend={4} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectUniversity(u.slug)}
                      className="mt-5 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                    >
                      <span><Ruby text={t.university.viewDetail} /></span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Professors Comparison */}
          {professors.length > 0 && (
            <section className="space-y-4">
              <h2
                className="text-xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <Ruby text={t.compare.professorsSection} /> ({professors.length}/3)
              </h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3" data-testid="compare-professors">
                {professors.map((p) => {
                  const stats = aggregateLabStats(p);
                  return (
                    <div
                      key={p.id}
                      className="flex flex-col justify-between rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-5 dark:border-[#2B2E36] dark:bg-[#181A1E]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                              <Ruby text={tText(p.universityName, locale)} />
                            </p>
                            <h3 className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                              <Ruby text={tText(p.name, locale)} />
                            </h3>
                            <p className="text-xs text-[#1B3B5A] dark:text-[#5B9BD5]">
                              <Ruby text={tText(p.labName, locale)} />
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveProfessor(p.id)}
                            aria-label={`${t.compare.remove} ${tText(p.name, locale)}`}
                            className="cursor-pointer p-1 text-[#78716C] hover:text-[#B83B2A]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <dl className="mt-4 divide-y divide-[#EFECE6] text-xs dark:divide-[#252830]">
                          <div className="flex justify-between py-2">
                            <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.professor.subTeamsTitle} /></dt>
                            <dd className="font-mono font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                              {stats.teamCount}
                            </dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.major.headcount} /></dt>
                            <dd className="font-mono font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                              {stats.totalMembers}
                            </dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.university.intlShare} /></dt>
                            <dd className="font-mono tabular-nums text-[#B83B2A] dark:text-[#E05A47]">
                              {stats.internationalPct}% ({stats.internationalCount})
                            </dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.professor.avgBirthYear} /></dt>
                            <dd className="font-mono tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                              {stats.averageBirthYear}
                            </dd>
                          </div>
                          <div className="flex justify-between py-2">
                            <dt className="text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.professor.funding} /></dt>
                            <dd className="font-mono tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                              ¥{p.recentFundingJpyM}M
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-4">
                          <NationalityBar stats={stats.nationalityBreakdown} locale={locale} compact maxLegend={4} />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onInspectProfessor(p)}
                        className="mt-5 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                      >
                        <span><Ruby text={t.professor.inspectLab} /></span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
