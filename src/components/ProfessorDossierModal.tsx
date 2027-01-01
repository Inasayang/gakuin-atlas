import { Check, ExternalLink, Mail, MapPin, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import type { UIStrings } from '../i18n/translations';
import { aggregateLabStats, tText } from '../shared/analytics';
import type { Locale, Professor } from '../shared/types';
import { Ruby } from './FuriganaContext';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { NATIONALITY_COLOR_CLASS, NationalityBar } from './NationalityBar';

interface ProfessorDossierModalProps {
  professor: Professor | null;
  onClose: () => void;
  compareProfessorIds: string[];
  onToggleCompareProfessor: (id: string) => void;
  locale: Locale;
  t: UIStrings;
}

export const ProfessorDossierModal: React.FC<ProfessorDossierModalProps> = ({
  professor,
  onClose,
  compareProfessorIds,
  onToggleCompareProfessor,
  locale,
  t,
}) => {
  const [selectedTeamId, setSelectedTeamId] = useState<string>('all');

  useEffect(() => {
    setSelectedTeamId('all');
  }, [professor?.id]);

  useEffect(() => {
    if (!professor) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [professor, onClose]);

  if (!professor) return null;

  const stats = aggregateLabStats(professor);
  const inCompare = compareProfessorIds.includes(professor.id);
  const activeTeam =
    selectedTeamId === 'all'
      ? null
      : professor.subTeams.find((tm) => tm.id === selectedTeamId) || null;
  const visibleMembers = activeTeam
    ? activeTeam.members
    : professor.subTeams.flatMap((tm) => tm.members);

  const maxBirthCount = Math.max(...stats.birthYearDistribution.map((b) => b.count), 1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="prof-dossier-title"
    >
      <motion.div
        initial={{ x: 48, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 48, opacity: 0 }}
        transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-4xl flex-col overflow-hidden border-l border-[#E5E2DC] bg-[#F8F7F4] dark:border-[#2B2E36] dark:bg-[#111214]"
      >
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] bg-[#FFFFFF] px-6 py-5 dark:border-[#2B2E36] dark:bg-[#181A1E]">
          <div>
            <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
              <Ruby text={tText(professor.universityName, locale)} /> · <Ruby text={tText(professor.graduateSchool, locale)} /> ·{' '}
              <Ruby text={tText(professor.majorName, locale)} />
            </p>
            <h2
              id="prof-dossier-title"
              className="mt-1 text-2xl font-semibold text-[#18181B] dark:text-[#F4F4F5]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <Ruby text={tText(professor.name, locale)} />{' '}
              <span className="text-base font-normal text-[#78716C] dark:text-[#A1A1AA]">
                · <Ruby text={tText(professor.title, locale)} />
              </span>
            </h2>
            <p className="mt-1 text-sm font-medium text-[#1B3B5A] dark:text-[#5B9BD5]">
              <Ruby text={tText(professor.labName, locale)} />
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompareProfessor(professor.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                inCompare
                  ? 'border-[#1B3B5A] bg-[#1B3B5A] text-white dark:border-[#5B9BD5] dark:bg-[#5B9BD5] dark:text-[#111214]'
                  : 'border-[#E5E2DC] bg-[#F8F7F4] text-[#18181B] hover:border-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5]'
              }`}
            >
              {inCompare ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span><Ruby text={inCompare ? t.university.inCompare : t.university.addCompare} /></span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.professor.closeInspector}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#E5E2DC] bg-[#F8F7F4] text-[#57534E] hover:border-[#18181B] hover:text-[#18181B] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Research Overview + Metadata */}
          <section className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 dark:border-[#2B2E36] dark:bg-[#181A1E]">
            <p className="text-xs font-medium text-[#78716C] dark:text-[#A1A1AA]">
              <Ruby text={t.professor.researchFocus} />
            </p>
            <p className="mt-1 text-base font-medium text-[#18181B] dark:text-[#F4F4F5]">
              <Ruby text={tText(professor.researchFocus, locale)} />
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
              <Ruby text={tText(professor.researchSummary, locale)} />
            </p>

            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#EFECE6] pt-3 text-xs sm:grid-cols-2 dark:border-[#252830]">
              <div className="flex items-center gap-2 text-[#57534E] dark:text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span><Ruby text={tText(professor.building, locale)} /></span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[#57534E] dark:text-[#A1A1AA]">
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{professor.email}</span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-[#EFECE6] pt-3 text-xs dark:border-[#252830]">
              <a
                href={professor.labUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-2.5 py-1 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
              >
                <span><Ruby text={t.sources.labPortal} /></span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={professor.researchmapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-2.5 py-1 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
              >
                <span><Ruby text={t.sources.researchmap} /></span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={professor.kakenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D1C9] bg-[#F8F7F4] px-2.5 py-1 font-medium text-[#18181B] transition-colors hover:border-[#1B3B5A] hover:text-[#1B3B5A] dark:border-[#2B2E36] dark:bg-[#111214] dark:text-[#F4F4F5] dark:hover:border-[#5B9BD5] dark:hover:text-[#5B9BD5]"
              >
                <span><Ruby text={t.sources.kaken} /></span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-4 border-t border-[#EFECE6] pt-3 sm:grid-cols-4 dark:border-[#252830]">
              <div>
                <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.professor.subTeamsShort} /></p>
                <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                  {stats.teamCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]">
                  <Ruby text={t.professor.totalMembersLabel} />
                </p>
                <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                  {stats.totalMembers}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.professor.jlpt} /></p>
                <p className="mt-0.5 font-mono text-sm font-medium text-[#1B3B5A] dark:text-[#5B9BD5]">
                  <Ruby text={professor.jlptRequirement} />
                </p>
              </div>
              <div>
                <p className="text-xs text-[#78716C] dark:text-[#A1A1AA]"><Ruby text={t.professor.funding} /></p>
                <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                  ¥{professor.recentFundingJpyM}M
                </p>
              </div>
            </div>
          </section>

          {/* Demographics: Nationality + Birth-Year Spread */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 dark:border-[#2B2E36] dark:bg-[#181A1E]">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                  <Ruby text={t.professor.labNationalityStats} />
                </h3>
                <span className="font-mono text-xs tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                  <Ruby text={t.professor.intlCount(stats.internationalCount, stats.internationalPct)} />
                </span>
              </div>
              <div className="mt-3">
                <NationalityBar stats={stats.nationalityBreakdown} locale={locale} maxLegend={6} />
              </div>
            </div>

            <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 dark:border-[#2B2E36] dark:bg-[#181A1E]">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                  <Ruby text={t.professor.labBirthYearStats} />
                </h3>
                <span className="font-mono text-xs tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                  <Ruby text={t.professor.avgBirthYear} />: {stats.averageBirthYear}
                </span>
              </div>
              <div className="mt-3 flex h-16 items-end gap-2 border-b border-[#EFECE6] pb-1.5 dark:border-[#252830]">
                {stats.birthYearDistribution.map((b, idx) => {
                  const pct = Math.max(22, Math.round((b.count / maxBirthCount) * 100));
                  return (
                    <div key={b.year} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                      <span className="font-mono text-[11px] tabular-nums text-[#57534E] dark:text-[#A1A1AA]">
                        {b.count}
                      </span>
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.35, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                        style={{ height: `${pct}%`, transformOrigin: 'bottom center' }}
                        className="w-full max-w-[26px] rounded-t-sm bg-[#1B3B5A] dark:bg-[#5B9BD5]"
                      />
                    </div>
                  );
                })}
              </div>
              <div className="mt-1.5 flex justify-between gap-2">
                {stats.birthYearDistribution.map((b) => (
                  <span
                    key={b.year}
                    className="flex-1 text-center font-mono text-[10px] tabular-nums text-[#78716C] dark:text-[#A1A1AA]"
                  >
                    {String(b.year).slice(2)}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Sub-Team Tabs & Roster */}
          <section className="space-y-4">
            <div className="flex flex-col gap-3">
              <h3 className="text-base font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                <Ruby text={t.professor.subTeamsTitle} /> ({professor.subTeams.length})
              </h3>

              {/* Sub-Team Selector Tabs */}
              <div
                className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-1.5 dark:border-[#2B2E36] dark:bg-[#181A1E]"
                role="tablist"
                aria-label={t.professor.subTeamsTitle}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedTeamId === 'all'}
                  onClick={() => setSelectedTeamId('all')}
                  className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedTeamId === 'all'
                      ? 'text-white dark:text-[#111214]'
                      : 'text-[#57534E] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                  }`}
                >
                  {selectedTeamId === 'all' && (
                    <motion.span
                      layoutId="subteam-tab-bg"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#1B3B5A] dark:bg-[#5B9BD5]"
                    />
                  )}
                  <span className="relative z-10">
                    <Ruby text={t.professor.allTeams} /> ({stats.totalMembers})
                  </span>
                </button>

                {professor.subTeams.map((team) => {
                  const selected = selectedTeamId === team.id;
                  return (
                    <button
                      key={team.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedTeamId(team.id)}
                      className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        selected
                          ? 'text-white dark:text-[#111214]'
                          : 'text-[#57534E] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="subteam-tab-bg"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-md bg-[#1B3B5A] dark:bg-[#5B9BD5]"
                        />
                      )}
                      <span className="relative z-10">
                        <Ruby text={tText(team.name, locale)} /> ({team.members.length})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTeamId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="space-y-4"
              >
                {activeTeam && (
                  <div className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 text-sm dark:border-[#2B2E36] dark:bg-[#181A1E]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                        <Ruby text={tText(activeTeam.name, locale)} />
                      </span>
                      <span className="text-xs text-[#57534E] dark:text-[#A1A1AA]">
                        <Ruby text={t.professor.teamLead} />: <strong className="font-medium text-[#18181B] dark:text-[#F4F4F5]"><Ruby text={activeTeam.leadName} /></strong>
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] dark:text-[#A1A1AA]">
                      <Ruby text={t.professor.teamFocus} />: <Ruby text={tText(activeTeam.focus, locale)} />
                    </p>
                  </div>
                )}

                {/* Member Roster Table */}
                <div className="overflow-x-auto rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#2B2E36] dark:bg-[#181A1E]">
                  <div className="border-b border-[#EFECE6] px-4 py-3 text-xs font-medium text-[#57534E] dark:border-[#252830] dark:text-[#A1A1AA]">
                    <Ruby text={t.professor.memberRoster} />
                  </div>
                  <table className="w-full min-w-[680px] border-collapse text-left text-xs" data-testid="member-roster-table">
                    <thead>
                      <tr className="border-b border-[#E5E2DC] bg-[#F8F7F4] text-[#57534E] dark:border-[#2B2E36] dark:bg-[#14161A] dark:text-[#A1A1AA]">
                        <th className="px-4 py-2.5 font-medium"><Ruby text={t.professor.colName} /></th>
                        <th className="px-4 py-2.5 font-medium"><Ruby text={t.professor.colRole} /></th>
                        <th className="px-4 py-2.5 font-medium"><Ruby text={t.professor.colNationality} /></th>
                        <th className="px-4 py-2.5 font-medium"><Ruby text={t.professor.colBirth} /></th>
                        <th className="px-4 py-2.5 font-medium"><Ruby text={t.professor.colAlmaMater} /></th>
                        <th className="px-4 py-2.5 font-medium"><Ruby text={t.professor.colTopic} /></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFECE6] dark:divide-[#252830]">
                      {visibleMembers.map((m, idx) => (
                        <motion.tr
                          key={m.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: idx * 0.025, ease: EDITORIAL_EASE }}
                          className="transition-colors hover:bg-[#F8F7F4] dark:hover:bg-[#1E2128]"
                        >
                          <td className="px-4 py-3 font-medium text-[#18181B] whitespace-nowrap dark:text-[#F4F4F5]">
                            <Ruby text={m.name} />
                          </td>
                          <td className="px-4 py-3 text-[#57534E] whitespace-nowrap dark:text-[#A1A1AA]">
                            <Ruby text={t.roles[m.role]} />
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5 text-[#18181B] dark:text-[#E4E4E7]">
                              <span
                                className={`h-2 w-2 rounded-[2px] ${
                                  NATIONALITY_COLOR_CLASS[m.nationalityCode] || NATIONALITY_COLOR_CLASS.OTHER
                                }`}
                                aria-hidden="true"
                              />
                              <span><Ruby text={tText(m.nationality, locale)} /></span>
                            </span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="font-mono font-medium tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
                              {m.birthYear}
                            </span>
                            <span className="mx-1.5 text-[#A8A29E]" aria-hidden="true">·</span>
                            <span className="text-[#57534E] dark:text-[#A1A1AA]">
                              <Ruby text={tText(m.birthplace, locale)} />
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[#57534E] whitespace-nowrap dark:text-[#A1A1AA]">
                            <Ruby text={tText(m.almaMater, locale)} />
                          </td>
                          <td className="px-4 py-3 text-[#18181B] dark:text-[#E4E4E7]">
                            <Ruby text={tText(m.researchTopic, locale)} />
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Data Source & Attribution Note */}
          <section className="rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] p-4 text-xs text-[#57534E] dark:border-[#2B2E36] dark:bg-[#181A1E] dark:text-[#A1A1AA]">
            <p className="font-medium text-[#18181B] dark:text-[#E4E4E7]">
              <Ruby text={t.sources.dataSourcePrefix} />: <Ruby text={tText(professor.dataSourceLabel, locale)} />
            </p>
            <p className="mt-1 leading-relaxed"><Ruby text={t.sources.labSourceDisclaimer} /></p>
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
};
