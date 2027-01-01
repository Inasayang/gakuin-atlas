import type {
  FieldCategory,
  LabAggregateStats,
  Locale,
  LocalizedText,
  Major,
  MemberRole,
  NationalityCode,
  NationalityStat,
  OwnershipType,
  Professor,
  University,
  UniversityTier,
} from './types';

export const TIER_ORDER: Record<UniversityTier, number> = {
  teidai: 1,
  top_national: 2,
  sokeijori: 3,
  kankandoritsu: 4,
  march: 5,
  regional_national: 6,
  seiseimeigaku: 7,
  nittokomasen: 8,
  national_other: 9,
  public_uni: 10,
  private_uni: 11,
};

export function tText(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.zh || text.en;
}

export function calculateAcceptanceRatio(applicants: number, admitted: number): number {
  if (admitted <= 0 || applicants <= 0) return 0;
  return Math.round((applicants / admitted) * 100) / 100;
}

export function calculateAdmissionRatePct(applicants: number, admitted: number): number {
  if (applicants <= 0 || admitted <= 0) return 0;
  return Math.round((admitted / applicants) * 1000) / 10;
}

export function getCompetitionLevel(ratio: number): 'high' | 'medium' | 'moderate' {
  if (ratio >= 3.0) return 'high';
  if (ratio >= 2.2) return 'medium';
  return 'moderate';
}

const labStatsCache = new WeakMap<Professor, LabAggregateStats>();
const uniHaystackCache = new WeakMap<University, string>();
const majorHaystackCache = new WeakMap<Major, string>();
const profHaystackCache = new WeakMap<Professor, string>();
const profNationalitiesCache = new WeakMap<Professor, Set<NationalityCode>>();

function getUniHaystack(u: University): string {
  let cached = uniHaystackCache.get(u);
  if (cached !== undefined) return cached;
  cached = `${u.name.zh} ${u.name.ja} ${u.name.en} ${u.city.zh} ${u.city.ja} ${u.city.en} ${u.region.zh} ${u.region.ja} ${u.region.en} ${u.tagline.zh} ${u.tagline.ja} ${u.tagline.en} ${u.shortCode} ${u.tier}`.toLowerCase();
  uniHaystackCache.set(u, cached);
  return cached;
}

function getMajorHaystack(m: Major): string {
  let cached = majorHaystackCache.get(m);
  if (cached !== undefined) return cached;
  cached = `${m.name.zh} ${m.name.ja} ${m.name.en} ${m.graduateSchool.zh} ${m.graduateSchool.ja} ${m.graduateSchool.en} ${m.universityName.zh} ${m.universityName.ja} ${m.universityName.en}`.toLowerCase();
  majorHaystackCache.set(m, cached);
  return cached;
}

function getProfHaystack(p: Professor): string {
  let cached = profHaystackCache.get(p);
  if (cached !== undefined) return cached;
  const parts: string[] = [
    p.name.zh,
    p.name.ja,
    p.name.en,
    p.labName.zh,
    p.labName.ja,
    p.labName.en,
    p.researchFocus.zh,
    p.researchFocus.ja,
    p.researchFocus.en,
    p.researchSummary.zh,
    p.researchSummary.en,
    p.universityName.zh,
    p.universityName.ja,
    p.universityName.en,
    p.majorName.zh,
    p.majorName.ja,
    p.majorName.en,
  ];
  for (let i = 0; i < p.keywords.length; i++) {
    const k = p.keywords[i];
    parts.push(k.zh, k.ja, k.en);
  }
  for (let i = 0; i < p.subTeams.length; i++) {
    const t = p.subTeams[i];
    parts.push(t.name.zh, t.name.ja, t.name.en, t.focus.zh, t.focus.en);
    for (let j = 0; j < t.members.length; j++) {
      const m = t.members[j];
      parts.push(m.name, m.birthplace.zh, m.birthplace.ja, m.birthplace.en, m.nationality.zh);
    }
  }
  cached = parts.join(' ').toLowerCase();
  profHaystackCache.set(p, cached);
  return cached;
}

function getProfNationalities(p: Professor): Set<NationalityCode> {
  let set = profNationalitiesCache.get(p);
  if (set) return set;
  set = new Set<NationalityCode>();
  for (let i = 0; i < p.subTeams.length; i++) {
    const members = p.subTeams[i].members;
    for (let j = 0; j < members.length; j++) {
      set.add(members[j].nationalityCode);
    }
  }
  profNationalitiesCache.set(p, set);
  return set;
}

export function aggregateLabStats(professor: Professor): LabAggregateStats {
  const cached = labStatsCache.get(professor);
  if (cached) return cached;

  const roleCounts: Record<MemberRole, number> = {
    associate_prof: 0,
    assistant_prof: 0,
    postdoc: 0,
    d3: 0,
    d2: 0,
    d1: 0,
    m2: 0,
    m1: 0,
    research_student: 0,
  };

  const natMap = new Map<NationalityCode, { name: LocalizedText; count: number }>();
  const yearMap = new Map<number, number>();
  let totalMembers = 0;
  let birthYearSum = 0;
  let internationalCount = 0;
  const teamCount = professor.subTeams.length;

  for (let i = 0; i < teamCount; i++) {
    const members = professor.subTeams[i].members;
    for (let j = 0; j < members.length; j++) {
      const m = members[j];
      totalMembers += 1;
      roleCounts[m.role] = (roleCounts[m.role] || 0) + 1;
      if (m.nationalityCode !== 'JP') {
        internationalCount += 1;
      }
      const existingNat = natMap.get(m.nationalityCode);
      if (existingNat) {
        existingNat.count += 1;
      } else {
        natMap.set(m.nationalityCode, { name: m.nationality, count: 1 });
      }
      yearMap.set(m.birthYear, (yearMap.get(m.birthYear) || 0) + 1);
      birthYearSum += m.birthYear;
    }
  }

  const nationalityBreakdown: NationalityStat[] = Array.from(natMap.entries())
    .map(([code, val]) => ({
      code,
      name: val.name,
      count: val.count,
      percentage: totalMembers > 0 ? Math.round((val.count / totalMembers) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const birthYearDistribution = Array.from(yearMap.entries())
    .map(([year, count]) => ({ year, count }))
    .sort((a, b) => a.year - b.year);

  const averageBirthYear = totalMembers > 0 ? Math.round(birthYearSum / totalMembers) : 0;
  const internationalPct =
    totalMembers > 0 ? Math.round((internationalCount / totalMembers) * 1000) / 10 : 0;

  const result: LabAggregateStats = {
    totalMembers,
    teamCount,
    internationalCount,
    internationalPct,
    nationalityBreakdown,
    birthYearDistribution,
    averageBirthYear,
    roleCounts,
  };
  labStatsCache.set(professor, result);
  return result;
}

export interface UniversityFilterParams {
  search?: string;
  tier?: UniversityTier | 'all';
  ownership?: OwnershipType | 'all';
  region?: string;
  maxRatio?: number | null;
  minIntlPct?: number | null;
  sortBy?: 'tier' | 'founded' | 'ratio_asc' | 'ratio_desc' | 'students_desc' | 'intl_desc';
}

export function filterAndSortUniversities(
  universities: University[],
  params: UniversityFilterParams
): University[] {
  const q = (params.search || '').trim().toLowerCase();
  const regionLower =
    params.region && params.region !== 'all' ? params.region.toLowerCase() : null;
  const hasTier = Boolean(params.tier && params.tier !== 'all');
  const hasOwnership = Boolean(params.ownership && params.ownership !== 'all');
  const hasMaxRatio = typeof params.maxRatio === 'number' && !Number.isNaN(params.maxRatio);
  const hasMinIntl = typeof params.minIntlPct === 'number' && !Number.isNaN(params.minIntlPct);

  const filtered: University[] = [];
  for (let i = 0; i < universities.length; i++) {
    const u = universities[i];
    if (hasTier && u.tier !== params.tier) continue;
    if (hasOwnership && u.ownership !== params.ownership) continue;
    if (regionLower && u.region.en.toLowerCase() !== regionLower) continue;
    if (hasMaxRatio && u.acceptanceRatio > (params.maxRatio as number)) continue;
    if (hasMinIntl && u.internationalRatioPct < (params.minIntlPct as number)) continue;
    if (q && !getUniHaystack(u).includes(q)) continue;
    filtered.push(u);
  }

  switch (params.sortBy) {
    case 'ratio_asc':
      filtered.sort((a, b) => a.acceptanceRatio - b.acceptanceRatio);
      break;
    case 'ratio_desc':
      filtered.sort((a, b) => b.acceptanceRatio - a.acceptanceRatio);
      break;
    case 'students_desc':
      filtered.sort((a, b) => b.totalGradStudents - a.totalGradStudents);
      break;
    case 'intl_desc':
      filtered.sort((a, b) => b.internationalRatioPct - a.internationalRatioPct);
      break;
    case 'founded':
      filtered.sort((a, b) => a.foundedYear - b.foundedYear);
      break;
    case 'tier':
    default:
      filtered.sort((a, b) => {
        const td = (TIER_ORDER[a.tier] ?? 99) - (TIER_ORDER[b.tier] ?? 99);
        if (td !== 0) return td;
        return a.qsRank - b.qsRank || a.foundedYear - b.foundedYear;
      });
      break;
  }

  return filtered;
}

export interface MajorFilterParams {
  search?: string;
  universitySlug?: string;
  fieldCategory?: FieldCategory | 'all';
  englishOnly?: boolean;
  sortBy?: 'ratio_desc' | 'ratio_asc' | 'headcount_desc' | 'intl_desc';
}

export function filterAndSortMajors(majors: Major[], params: MajorFilterParams): Major[] {
  const q = (params.search || '').trim().toLowerCase();
  const hasUni = Boolean(params.universitySlug && params.universitySlug !== 'all');
  const hasField = Boolean(params.fieldCategory && params.fieldCategory !== 'all');

  const filtered: Major[] = [];
  for (let i = 0; i < majors.length; i++) {
    const m = majors[i];
    if (hasUni && m.universitySlug !== params.universitySlug) continue;
    if (hasField && m.fieldCategory !== params.fieldCategory) continue;
    if (params.englishOnly && !m.englishProgram) continue;
    if (q && !getMajorHaystack(m).includes(q)) continue;
    filtered.push(m);
  }

  switch (params.sortBy) {
    case 'ratio_asc':
      filtered.sort((a, b) => a.acceptanceRatio - b.acceptanceRatio);
      break;
    case 'headcount_desc':
      filtered.sort((a, b) => b.headcount - a.headcount);
      break;
    case 'intl_desc':
      filtered.sort((a, b) => b.internationalPct - a.internationalPct);
      break;
    case 'ratio_desc':
    default:
      filtered.sort((a, b) => b.acceptanceRatio - a.acceptanceRatio);
      break;
  }
  return filtered;
}

export interface ProfessorFilterParams {
  search?: string;
  universitySlug?: string;
  fieldCategory?: FieldCategory | 'all';
  nationalityCode?: NationalityCode | 'all';
  englishOnly?: boolean;
  acceptingOnly?: boolean;
}

export function filterProfessors(professors: Professor[], params: ProfessorFilterParams): Professor[] {
  const q = (params.search || '').trim().toLowerCase();
  const hasUni = Boolean(params.universitySlug && params.universitySlug !== 'all');
  const hasField = Boolean(params.fieldCategory && params.fieldCategory !== 'all');
  const hasNat = Boolean(params.nationalityCode && params.nationalityCode !== 'all');

  const filtered: Professor[] = [];
  for (let i = 0; i < professors.length; i++) {
    const p = professors[i];
    if (hasUni && p.universitySlug !== params.universitySlug) continue;
    if (hasField && p.fieldCategory !== params.fieldCategory) continue;
    if (params.englishOnly && !p.englishSupervision) continue;
    if (params.acceptingOnly && !p.acceptingMaster && !p.acceptingPhd) continue;
    if (hasNat && !getProfNationalities(p).has(params.nationalityCode as NationalityCode)) continue;
    if (q && !getProfHaystack(p).includes(q)) continue;
    filtered.push(p);
  }
  return filtered;
}

