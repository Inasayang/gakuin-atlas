import { ExternalLink } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchMajors,
  fetchOverview,
  fetchProfessors,
  fetchUniversities,
  fetchUniversityDetail,
} from './api/client';
import { CompareView } from './components/CompareView';
import { type ActiveTab, Header } from './components/Header';
import { JapanMapView } from './components/JapanMapView';
import { MajorsView } from './components/MajorsView';
import { EDITORIAL_EASE, pageTransitionVariants } from './components/MotionPrimitives';
import { ProfessorDossierModal } from './components/ProfessorDossierModal';
import { ProfessorsView } from './components/ProfessorsView';
import { UniversitiesView } from './components/UniversitiesView';
import { UniversityDetailView } from './components/UniversityDetailView';
import { TRANSLATIONS } from './i18n/translations';
import type {
  FieldCategory,
  Locale,
  Major,
  NationalityCode,
  OverviewStats,
  Professor,
  University,
  UniversityDetailResponse,
} from './shared/types';

function readStoredLocale(): Locale {
  try {
    const val = localStorage.getItem('teidai-locale');
    if (val === 'zh' || val === 'ja' || val === 'en') return val;
  } catch {
    // ignore storage errors
  }
  return 'zh';
}

function readStoredDark(): boolean {
  try {
    const saved = localStorage.getItem('teidai-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function readStoredIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(readStoredLocale);
  const [isDark, setIsDark] = useState<boolean>(readStoredDark);
  const [activeTab, setActiveTab] = useState<ActiveTab>('universities');
  const [selectedUniSlug, setSelectedUniSlug] = useState<string | null>(null);
  const [inspectedProfessor, setInspectedProfessor] = useState<Professor | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Persistent comparison pins
  const [compareUniIds, setCompareUniIds] = useState<string[]>(() =>
    readStoredIds('teidai-compare-unis')
  );
  const [compareProfIds, setCompareProfIds] = useState<string[]>(() =>
    readStoredIds('teidai-compare-profs')
  );

  // Data caches
  const [overview, setOverview] = useState<OverviewStats | null>(null);
  const [allUniversities, setAllUniversities] = useState<University[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [unisLoading, setUnisLoading] = useState<boolean>(true);
  const [unisError, setUnisError] = useState<string | null>(null);

  const [uniDetail, setUniDetail] = useState<UniversityDetailResponse | null>(null);
  const [uniDetailLoading, setUniDetailLoading] = useState<boolean>(false);
  const [uniDetailError, setUniDetailError] = useState<string | null>(null);

  const [allMajors, setAllMajors] = useState<Major[]>([]);
  const [majors, setMajors] = useState<Major[]>([]);
  const [majorsLoading, setMajorsLoading] = useState<boolean>(false);

  const [allProfessors, setAllProfessors] = useState<Professor[]>([]);
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [profsLoading, setProfsLoading] = useState<boolean>(false);

  // Filters: Universities
  const [uniSearch, setUniSearch] = useState('');
  const [uniRegion, setUniRegion] = useState('all');
  const [uniTier, setUniTier] = useState('all');
  const [uniSortBy, setUniSortBy] = useState('tier');

  // Filters: Majors
  const [majorSearch, setMajorSearch] = useState('');
  const [majorUniSlug, setMajorUniSlug] = useState('all');
  const [majorField, setMajorField] = useState<FieldCategory | 'all'>('all');
  const [majorEnglishOnly, setMajorEnglishOnly] = useState(false);
  const [majorSortBy, setMajorSortBy] = useState('ratio_desc');

  // Filters: Professors
  const [profSearch, setProfSearch] = useState('');
  const [profUniSlug, setProfUniSlug] = useState('all');
  const [profField, setProfField] = useState<FieldCategory | 'all'>('all');
  const [profNat, setProfNat] = useState<NationalityCode | 'all'>('all');
  const [profEnglishOnly, setProfEnglishOnly] = useState(false);

  const t = TRANSLATIONS[locale];

  // Sync dark mode class & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('teidai-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  // Sync locale & html lang
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : locale === 'ja' ? 'ja' : 'en';
    try {
      localStorage.setItem('teidai-locale', locale);
    } catch {
      // ignore
    }
  }, [locale]);

  // Persist compare sets
  useEffect(() => {
    try {
      localStorage.setItem('teidai-compare-unis', JSON.stringify(compareUniIds));
    } catch {
      // ignore
    }
  }, [compareUniIds]);

  useEffect(() => {
    try {
      localStorage.setItem('teidai-compare-profs', JSON.stringify(compareProfIds));
    } catch {
      // ignore
    }
  }, [compareProfIds]);

  // Auto-dismiss notice toast
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // Initial overview + baseline reference lists
  const loadBaseline = useCallback(async () => {
    try {
      const [ov, unis, majs, profs] = await Promise.all([
        fetchOverview(),
        fetchUniversities(),
        fetchMajors(),
        fetchProfessors(),
      ]);
      setOverview(ov);
      setAllUniversities(unis);
      setAllMajors(majs);
      setAllProfessors(profs);
    } catch {
      // handled per-view
    }
  }, []);

  useEffect(() => {
    loadBaseline();
  }, [loadBaseline]);

  // Fetch filtered universities from Bun + Hono API
  const loadUniversities = useCallback(async () => {
    setUnisLoading(true);
    setUnisError(null);
    try {
      const items = await fetchUniversities({
        search: uniSearch,
        region: uniRegion,
        tier: uniTier,
        sortBy: uniSortBy,
      });
      setUniversities(items);
    } catch (err) {
      setUnisError(err instanceof Error ? err.message : 'Failed to fetch universities');
    } finally {
      setUnisLoading(false);
    }
  }, [uniSearch, uniRegion, uniTier, uniSortBy]);

  useEffect(() => {
    loadUniversities();
  }, [loadUniversities]);

  // Fetch university detail when slug selected
  const loadUniDetail = useCallback(async (slug: string) => {
    setUniDetailLoading(true);
    setUniDetailError(null);
    try {
      const detail = await fetchUniversityDetail(slug);
      setUniDetail(detail);
    } catch (err) {
      setUniDetailError(err instanceof Error ? err.message : 'Failed to load university detail');
    } finally {
      setUniDetailLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedUniSlug) {
      loadUniDetail(selectedUniSlug);
    } else {
      setUniDetail(null);
    }
  }, [selectedUniSlug, loadUniDetail]);

  // Fetch majors when majors tab active or filters change
  useEffect(() => {
    if (activeTab !== 'majors') return;
    let cancelled = false;
    setMajorsLoading(true);
    fetchMajors({
      search: majorSearch,
      university: majorUniSlug,
      field: majorField,
      englishOnly: majorEnglishOnly,
      sortBy: majorSortBy,
    })
      .then((items) => {
        if (!cancelled) setMajors(items);
      })
      .finally(() => {
        if (!cancelled) setMajorsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, majorSearch, majorUniSlug, majorField, majorEnglishOnly, majorSortBy]);

  // Fetch professors when professors tab active or filters change
  useEffect(() => {
    if (activeTab !== 'professors') return;
    let cancelled = false;
    setProfsLoading(true);
    fetchProfessors({
      search: profSearch,
      university: profUniSlug,
      field: profField,
      nationality: profNat,
      englishOnly: profEnglishOnly,
    })
      .then((items) => {
        if (!cancelled) setProfessors(items);
      })
      .finally(() => {
        if (!cancelled) setProfsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, profSearch, profUniSlug, profField, profNat, profEnglishOnly]);

  const handleSelectTab = (tab: ActiveTab) => {
    setSelectedUniSlug(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenUniversity = (slug: string) => {
    setActiveTab('universities');
    setSelectedUniSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCompareUni = (id: string) => {
    setCompareUniIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        setNotice(t.compare.maxLimitNotice);
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleToggleCompareProf = (id: string) => {
    setCompareProfIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        setNotice(t.compare.maxLimitNotice);
        return prev;
      }
      return [...prev, id];
    });
  };

  const pinnedUniversities = useMemo(
    () => allUniversities.filter((u) => compareUniIds.includes(u.id)),
    [allUniversities, compareUniIds]
  );

  const pinnedProfessors = useMemo(
    () => allProfessors.filter((p) => compareProfIds.includes(p.id)),
    [allProfessors, compareProfIds]
  );

  const viewKey = selectedUniSlug ? `uni-detail-${selectedUniSlug}` : activeTab;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F8F7F4] text-[#18181B] transition-colors duration-200 dark:bg-[#111214] dark:text-[#F4F4F5]">
        <Header
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          locale={locale}
          onChangeLocale={setLocale}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          compareCount={compareUniIds.length + compareProfIds.length}
          t={t}
        />

        {/* Inline Notice Toast */}
        <AnimatePresence>
          {notice && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              role="status"
              className="fixed right-4 top-20 z-50 rounded-md border border-[#1B3B5A] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#18181B] shadow-sm dark:border-[#5B9BD5] dark:bg-[#181A1E] dark:text-[#F4F4F5]"
            >
              {notice}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main View Canvas with Animated Page Transitions */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={viewKey}
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {selectedUniSlug ? (
                <UniversityDetailView
                  detail={uniDetail}
                  loading={uniDetailLoading}
                  error={uniDetailError}
                  onBack={() => setSelectedUniSlug(null)}
                  onRetry={() => loadUniDetail(selectedUniSlug)}
                  onSelectProfessor={(prof) => setInspectedProfessor(prof)}
                  compareUniversityIds={compareUniIds}
                  onToggleCompareUniversity={handleToggleCompareUni}
                  locale={locale}
                  t={t}
                />
              ) : activeTab === 'universities' ? (
                <UniversitiesView
                  universities={universities}
                  overview={overview}
                  loading={unisLoading}
                  error={unisError}
                  search={uniSearch}
                  onSearchChange={setUniSearch}
                  region={uniRegion}
                  onRegionChange={setUniRegion}
                  tier={uniTier}
                  onTierChange={setUniTier}
                  sortBy={uniSortBy}
                  onSortByChange={setUniSortBy}
                  onResetFilters={() => {
                    setUniSearch('');
                    setUniRegion('all');
                    setUniTier('all');
                    setUniSortBy('tier');
                  }}
                  onSelectUniversity={handleOpenUniversity}
                  onJumpToMap={() => handleSelectTab('map')}
                  onJumpToLabs={() => handleSelectTab('professors')}
                  compareUniversityIds={compareUniIds}
                  onToggleCompareUniversity={handleToggleCompareUni}
                  onRetry={loadUniversities}
                  locale={locale}
                  t={t}
                />
              ) : activeTab === 'map' ? (
                <JapanMapView
                  universities={allUniversities}
                  majors={allMajors}
                  professors={allProfessors}
                  onSelectUniversity={handleOpenUniversity}
                  onInspectProfessor={(prof) => setInspectedProfessor(prof)}
                  isDark={isDark}
                  locale={locale}
                  t={t}
                />
              ) : activeTab === 'majors' ? (
                <MajorsView
                  majors={majors}
                  universities={allUniversities}
                  loading={majorsLoading}
                  search={majorSearch}
                  onSearchChange={setMajorSearch}
                  universitySlug={majorUniSlug}
                  onUniversityChange={setMajorUniSlug}
                  field={majorField}
                  onFieldChange={setMajorField}
                  englishOnly={majorEnglishOnly}
                  onEnglishOnlyChange={setMajorEnglishOnly}
                  sortBy={majorSortBy}
                  onSortByChange={setMajorSortBy}
                  onReset={() => {
                    setMajorSearch('');
                    setMajorUniSlug('all');
                    setMajorField('all');
                    setMajorEnglishOnly(false);
                    setMajorSortBy('ratio_desc');
                  }}
                  onSelectUniversity={handleOpenUniversity}
                  locale={locale}
                  t={t}
                />
              ) : activeTab === 'professors' ? (
                <ProfessorsView
                  professors={professors}
                  universities={allUniversities}
                  loading={profsLoading}
                  search={profSearch}
                  onSearchChange={setProfSearch}
                  universitySlug={profUniSlug}
                  onUniversityChange={setProfUniSlug}
                  field={profField}
                  onFieldChange={setProfField}
                  nationality={profNat}
                  onNationalityChange={setProfNat}
                  englishOnly={profEnglishOnly}
                  onEnglishOnlyChange={setProfEnglishOnly}
                  onReset={() => {
                    setProfSearch('');
                    setProfUniSlug('all');
                    setProfField('all');
                    setProfNat('all');
                    setProfEnglishOnly(false);
                  }}
                  onInspectProfessor={(prof) => setInspectedProfessor(prof)}
                  compareProfessorIds={compareProfIds}
                  onToggleCompareProfessor={handleToggleCompareProf}
                  locale={locale}
                  t={t}
                />
              ) : (
                <CompareView
                  universities={pinnedUniversities}
                  professors={pinnedProfessors}
                  onRemoveUniversity={(id) =>
                    setCompareUniIds((prev) => prev.filter((x) => x !== id))
                  }
                  onRemoveProfessor={(id) =>
                    setCompareProfIds((prev) => prev.filter((x) => x !== id))
                  }
                  onClearAll={() => {
                    setCompareUniIds([]);
                    setCompareProfIds([]);
                  }}
                  onBrowseUniversities={() => handleSelectTab('universities')}
                  onBrowseProfessors={() => handleSelectTab('professors')}
                  onInspectProfessor={(prof) => setInspectedProfessor(prof)}
                  onSelectUniversity={handleOpenUniversity}
                  locale={locale}
                  t={t}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quiet Editorial Footer with Official Data Sources */}
        <footer className="mt-12 border-t border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#272A32] dark:bg-[#14161A]">
          <div className="mx-auto max-w-7xl space-y-5 px-4 py-8 text-xs text-[#78716C] sm:px-6 lg:px-8 dark:text-[#A1A1AA]">
            <div className="space-y-2.5 border-b border-[#EFECE6] pb-5 dark:border-[#252830]">
              <p className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                {t.footer.sourcesHeading}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="https://www.mext.go.jp/b_menu/toukei/chousa01/kihon/1267995.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                >
                  <span>MEXT 学校基本調査</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://www.studyinjapan.go.jp/ja/statistics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                >
                  <span>JASSO 外国人留学生在籍状況調査</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://researchmap.jp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                >
                  <span>JST researchmap</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://kaken.nii.ac.jp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                >
                  <span>NII KAKEN 科学研究費データベース</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://www.topuniversities.com/world-university-rankings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                >
                  <span>QS World University Rankings</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <p className="max-w-4xl leading-relaxed text-[#78716C] dark:text-[#71717A]">
                {t.footer.disclaimer}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p className="font-medium text-[#18181B] dark:text-[#E4E4E7]">{t.footer.note}</p>
              <p>{t.footer.scope}</p>
            </div>
          </div>
        </footer>

        {/* Professor & Sub-Team Dossier Modal */}
        <AnimatePresence>
          {inspectedProfessor && (
            <ProfessorDossierModal
              professor={inspectedProfessor}
              onClose={() => setInspectedProfessor(null)}
              compareProfessorIds={compareProfIds}
              onToggleCompareProfessor={handleToggleCompareProf}
              locale={locale}
              t={t}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
