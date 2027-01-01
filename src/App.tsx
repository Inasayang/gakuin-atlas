import { ExternalLink } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Suspense, lazy, useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
  clearApiCache,
  fetchMajors,
  fetchOverview,
  fetchProfessors,
  fetchUniversities,
  fetchUniversityDetail,
} from './api/client';
import { FuriganaProvider, Ruby } from './components/FuriganaContext';
import { type ActiveTab, Header } from './components/Header';
import { EDITORIAL_EASE, pageTransitionVariants } from './components/MotionPrimitives';
import { UniversitiesView } from './components/UniversitiesView';
import { TRANSLATIONS } from './i18n/translations';
import {
  filterAndSortMajors,
  filterAndSortUniversities,
  filterProfessors,
} from './shared/analytics';
import type {
  FieldCategory,
  Locale,
  Major,
  NationalityCode,
  OverviewStats,
  OwnershipType,
  Professor,
  University,
  UniversityDetailResponse,
  UniversityTier,
} from './shared/types';

// Route-level code splitting: keeps Google Maps SDK and secondary views out of the initial bundle
const JapanMapView = lazy(() =>
  import('./components/JapanMapView').then((m) => ({ default: m.JapanMapView }))
);
const MajorsView = lazy(() =>
  import('./components/MajorsView').then((m) => ({ default: m.MajorsView }))
);
const ProfessorsView = lazy(() =>
  import('./components/ProfessorsView').then((m) => ({ default: m.ProfessorsView }))
);
const CompareView = lazy(() =>
  import('./components/CompareView').then((m) => ({ default: m.CompareView }))
);
const UniversityDetailView = lazy(() =>
  import('./components/UniversityDetailView').then((m) => ({ default: m.UniversityDetailView }))
);
const ProfessorDossierModal = lazy(() =>
  import('./components/ProfessorDossierModal').then((m) => ({ default: m.ProfessorDossierModal }))
);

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

function readStoredFurigana(): boolean {
  try {
    const saved = localStorage.getItem('teidai-furigana');
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch {
    // ignore storage errors
  }
  return true;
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

const ViewSuspenseFallback = () => (
  <div className="space-y-6 py-4" aria-busy="true">
    <div className="h-8 w-56 animate-pulse rounded bg-[#E5E2DC] dark:bg-[#23262F]" />
    <div className="h-4 w-96 max-w-full animate-pulse rounded bg-[#EBE8E1] dark:bg-[#1E2128]" />
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="h-52 animate-pulse rounded-lg border border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#2B2E36] dark:bg-[#181A1E]"
        />
      ))}
    </div>
  </div>
);

export default function App() {
  const [locale, setLocale] = useState<Locale>(readStoredLocale);
  const [furiganaEnabled, setFuriganaEnabled] = useState<boolean>(readStoredFurigana);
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

  // Baseline data caches (universities loaded immediately; majors & professors lazy-loaded on demand)
  const [overview, setOverview] = useState<OverviewStats | null>(null);
  const [allUniversities, setAllUniversities] = useState<University[]>([]);
  const [unisLoading, setUnisLoading] = useState<boolean>(true);
  const [unisError, setUnisError] = useState<string | null>(null);

  const [uniDetail, setUniDetail] = useState<UniversityDetailResponse | null>(null);
  const [uniDetailLoading, setUniDetailLoading] = useState<boolean>(false);
  const [uniDetailError, setUniDetailError] = useState<string | null>(null);

  const [allMajors, setAllMajors] = useState<Major[]>([]);
  const [majorsLoaded, setMajorsLoaded] = useState<boolean>(false);
  const [majorsLoading, setMajorsLoading] = useState<boolean>(false);

  const [allProfessors, setAllProfessors] = useState<Professor[]>([]);
  const [profsLoaded, setProfsLoaded] = useState<boolean>(false);
  const [profsLoading, setProfsLoading] = useState<boolean>(false);

  // Filters: Universities
  const [uniSearch, setUniSearch] = useState('');
  const [uniRegion, setUniRegion] = useState('all');
  const [uniTier, setUniTier] = useState('all');
  const [uniOwnership, setUniOwnership] = useState('all');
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

  // Defer rapid keystrokes so inputs stay locked at 60fps
  const deferredUniSearch = useDeferredValue(uniSearch);
  const deferredMajorSearch = useDeferredValue(majorSearch);
  const deferredProfSearch = useDeferredValue(profSearch);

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

  // Sync locale, furigana attribute & html lang
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : locale === 'ja' ? 'ja' : 'en';
    document.documentElement.dataset.furigana =
      locale === 'ja' && furiganaEnabled ? 'on' : 'off';
    try {
      localStorage.setItem('teidai-locale', locale);
      localStorage.setItem('teidai-furigana', furiganaEnabled ? 'on' : 'off');
    } catch {
      // ignore
    }
  }, [locale, furiganaEnabled]);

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

  // Fast initial boot: fetch ONLY overview + universities once (single gzipped payload, zero duplicate fetches)
  const loadInitialUniversities = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) clearApiCache();
    setUnisLoading(true);
    setUnisError(null);
    try {
      const [ov, unis] = await Promise.all([fetchOverview(), fetchUniversities()]);
      setOverview(ov);
      setAllUniversities(unis);
    } catch (err) {
      setUnisError(err instanceof Error ? err.message : 'Failed to fetch universities');
    } finally {
      setUnisLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitialUniversities();
  }, [loadInitialUniversities]);

  // Lazy-load majors only when Majors or Map tab is opened
  useEffect(() => {
    if (majorsLoaded || (activeTab !== 'majors' && activeTab !== 'map')) return;
    let cancelled = false;
    setMajorsLoading(true);
    fetchMajors()
      .then((items) => {
        if (!cancelled) {
          setAllMajors(items);
          setMajorsLoaded(true);
        }
      })
      .catch(() => {
        // retryable on next tab activation
      })
      .finally(() => {
        if (!cancelled) setMajorsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, majorsLoaded]);

  // Lazy-load professors only when Professors, Map, or Compare (with pinned profs) is opened
  useEffect(() => {
    const needsProfs =
      activeTab === 'professors' ||
      activeTab === 'map' ||
      (activeTab === 'compare' && compareProfIds.length > 0);
    if (profsLoaded || !needsProfs) return;
    let cancelled = false;
    setProfsLoading(true);
    fetchProfessors()
      .then((items) => {
        if (!cancelled) {
          setAllProfessors(items);
          setProfsLoaded(true);
        }
      })
      .catch(() => {
        // retryable on next tab activation
      })
      .finally(() => {
        if (!cancelled) setProfsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, compareProfIds.length, profsLoaded]);

  // Instant sub-millisecond client-side filtering & sorting (zero network round-trips on search/filter!)
  const filteredUniversities = useMemo(
    () =>
      filterAndSortUniversities(allUniversities, {
        search: deferredUniSearch,
        region: uniRegion,
        tier: uniTier as UniversityTier | 'all',
        ownership: uniOwnership as OwnershipType | 'all',
        sortBy: uniSortBy as
          | 'tier'
          | 'founded'
          | 'ratio_asc'
          | 'ratio_desc'
          | 'students_desc'
          | 'intl_desc',
      }),
    [allUniversities, deferredUniSearch, uniRegion, uniTier, uniOwnership, uniSortBy]
  );

  const filteredMajors = useMemo(
    () =>
      filterAndSortMajors(allMajors, {
        search: deferredMajorSearch,
        universitySlug: majorUniSlug,
        fieldCategory: majorField,
        englishOnly: majorEnglishOnly,
        sortBy: majorSortBy as 'ratio_desc' | 'ratio_asc' | 'headcount_desc' | 'intl_desc',
      }),
    [allMajors, deferredMajorSearch, majorUniSlug, majorField, majorEnglishOnly, majorSortBy]
  );

  const filteredProfessors = useMemo(
    () =>
      filterProfessors(allProfessors, {
        search: deferredProfSearch,
        universitySlug: profUniSlug,
        fieldCategory: profField,
        nationalityCode: profNat,
        englishOnly: profEnglishOnly,
      }),
    [allProfessors, deferredProfSearch, profUniSlug, profField, profNat, profEnglishOnly]
  );

  // Fetch university detail when slug selected (instant on cache hit)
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
      void loadUniDetail(selectedUniSlug);
    } else {
      setUniDetail(null);
    }
  }, [selectedUniSlug, loadUniDetail]);

  const handleSelectTab = useCallback((tab: ActiveTab) => {
    setSelectedUniSlug(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenUniversity = useCallback((slug: string) => {
    setActiveTab('universities');
    setSelectedUniSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleCompareUni = useCallback(
    (id: string) => {
      setCompareUniIds((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        if (prev.length >= 3) {
          setNotice(t.compare.maxLimitNotice);
          return prev;
        }
        return [...prev, id];
      });
    },
    [t.compare.maxLimitNotice]
  );

  const handleToggleCompareProf = useCallback(
    (id: string) => {
      setCompareProfIds((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        if (prev.length >= 3) {
          setNotice(t.compare.maxLimitNotice);
          return prev;
        }
        return [...prev, id];
      });
    },
    [t.compare.maxLimitNotice]
  );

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
      <FuriganaProvider locale={locale} furiganaEnabled={furiganaEnabled}>
        <div className="flex min-h-screen flex-col bg-[#F8F7F4] text-[#18181B] transition-colors duration-200 dark:bg-[#111214] dark:text-[#F4F4F5]">
          <Header
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            locale={locale}
            onChangeLocale={setLocale}
            furiganaEnabled={furiganaEnabled}
            onToggleFurigana={() => setFuriganaEnabled((v) => !v)}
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
                <Ruby text={notice} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main View Canvas with Animated Page Transitions & Route-Level Code Splitting */}
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            <Suspense fallback={<ViewSuspenseFallback />}>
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
                      onRetry={() => void loadUniDetail(selectedUniSlug)}
                      onSelectProfessor={(prof) => setInspectedProfessor(prof)}
                      compareUniversityIds={compareUniIds}
                      onToggleCompareUniversity={handleToggleCompareUni}
                      locale={locale}
                      t={t}
                    />
                  ) : activeTab === 'universities' ? (
                    <UniversitiesView
                      universities={filteredUniversities}
                      overview={overview}
                      loading={unisLoading}
                      error={unisError}
                      search={uniSearch}
                      onSearchChange={setUniSearch}
                      region={uniRegion}
                      onRegionChange={setUniRegion}
                      tier={uniTier}
                      onTierChange={setUniTier}
                      ownership={uniOwnership}
                      onOwnershipChange={setUniOwnership}
                      sortBy={uniSortBy}
                      onSortByChange={setUniSortBy}
                      onResetFilters={() => {
                        setUniSearch('');
                        setUniRegion('all');
                        setUniTier('all');
                        setUniOwnership('all');
                        setUniSortBy('tier');
                      }}
                      onSelectUniversity={handleOpenUniversity}
                      onJumpToMap={() => handleSelectTab('map')}
                      onJumpToLabs={() => handleSelectTab('professors')}
                      compareUniversityIds={compareUniIds}
                      onToggleCompareUniversity={handleToggleCompareUni}
                      onRetry={() => void loadInitialUniversities(true)}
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
                      majors={filteredMajors}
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
                      professors={filteredProfessors}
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
            </Suspense>
          </main>

          {/* Quiet Editorial Footer with Official Data Sources */}
          <footer className="mt-12 border-t border-[#E5E2DC] bg-[#FFFFFF] dark:border-[#272A32] dark:bg-[#14161A]">
            <div className="mx-auto max-w-7xl space-y-5 px-4 py-8 text-xs text-[#78716C] sm:px-6 lg:px-8 dark:text-[#A1A1AA]">
              <div className="space-y-2.5 border-b border-[#EFECE6] pb-5 dark:border-[#252830]">
                <p className="font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                  <Ruby text={t.footer.sourcesHeading} />
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href="https://www.mext.go.jp/b_menu/toukei/chousa01/kihon/1267995.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                  >
                    <span><Ruby text="MEXT 学校基本調査" /></span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.studyinjapan.go.jp/ja/statistics/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                  >
                    <span><Ruby text="JASSO 外国人留学生在籍状況調査" /></span>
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
                    <span><Ruby text="NII KAKEN 科学研究費データベース" /></span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.timeshighereducation.com/world-university-rankings"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                  >
                    <span>THE World University Rankings</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.usnews.com/education/best-global-universities/japan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                  >
                    <span>U.S. News Best Global Universities</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://csrankings.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#1B3B5A] hover:underline dark:text-[#5B9BD5]"
                  >
                    <span>CSRankings</span>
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
                  <Ruby text={t.footer.disclaimer} />
                </p>
              </div>

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="font-medium text-[#18181B] dark:text-[#E4E4E7]"><Ruby text={t.footer.note} /></p>
                <p><Ruby text={t.footer.scope} /></p>
              </div>
            </div>
          </footer>

          {/* Professor & Sub-Team Dossier Modal (lazy-loaded on first open) */}
          <Suspense fallback={null}>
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
          </Suspense>
        </div>
      </FuriganaProvider>
    </MotionConfig>
  );
}
