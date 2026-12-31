import type {
  FieldCategory,
  LabAggregateStats,
  Locale,
  LocalizedText,
  Major,
  MemberRole,
  NationalityCode,
  NationalityStat,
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

export function aggregateLabStats(professor: Professor): LabAggregateStats {
  const allMembers = professor.subTeams.flatMap((team) => team.members);
  const totalMembers = allMembers.length;
  const teamCount = professor.subTeams.length;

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
  let birthYearSum = 0;
  let internationalCount = 0;

  for (const m of allMembers) {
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

  return {
    totalMembers,
    teamCount,
    internationalCount,
    internationalPct,
    nationalityBreakdown,
    birthYearDistribution,
    averageBirthYear,
    roleCounts,
  };
}

export interface UniversityFilterParams {
  search?: string;
  tier?: UniversityTier | 'all';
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

  const filtered = universities.filter((u) => {
    if (params.tier && params.tier !== 'all') {
      if (u.tier !== params.tier) return false;
    }

    if (q) {
      const haystack = [
        u.name.zh,
        u.name.ja,
        u.name.en,
        u.city.zh,
        u.city.ja,
        u.city.en,
        u.region.zh,
        u.region.ja,
        u.region.en,
        u.tagline.zh,
        u.tagline.ja,
        u.tagline.en,
        u.shortCode,
        u.tier,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (params.region && params.region !== 'all') {
      if (u.region.en.toLowerCase() !== params.region.toLowerCase()) return false;
    }

    if (typeof params.maxRatio === 'number' && !Number.isNaN(params.maxRatio)) {
      if (u.acceptanceRatio > params.maxRatio) return false;
    }

    if (typeof params.minIntlPct === 'number' && !Number.isNaN(params.minIntlPct)) {
      if (u.internationalRatioPct < params.minIntlPct) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (params.sortBy) {
    case 'ratio_asc':
      sorted.sort((a, b) => a.acceptanceRatio - b.acceptanceRatio);
      break;
    case 'ratio_desc':
      sorted.sort((a, b) => b.acceptanceRatio - a.acceptanceRatio);
      break;
    case 'students_desc':
      sorted.sort((a, b) => b.totalGradStudents - a.totalGradStudents);
      break;
    case 'intl_desc':
      sorted.sort((a, b) => b.internationalRatioPct - a.internationalRatioPct);
      break;
    case 'founded':
      sorted.sort((a, b) => a.foundedYear - b.foundedYear);
      break;
    case 'tier':
    default:
      sorted.sort((a, b) => {
        const td = (TIER_ORDER[a.tier] ?? 99) - (TIER_ORDER[b.tier] ?? 99);
        if (td !== 0) return td;
        return a.qsRank - b.qsRank || a.foundedYear - b.foundedYear;
      });
      break;
  }

  return sorted;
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
  const filtered = majors.filter((m) => {
    if (params.universitySlug && params.universitySlug !== 'all' && m.universitySlug !== params.universitySlug) {
      return false;
    }
    if (params.fieldCategory && params.fieldCategory !== 'all' && m.fieldCategory !== params.fieldCategory) {
      return false;
    }
    if (params.englishOnly && !m.englishProgram) {
      return false;
    }
    if (q) {
      const haystack = [
        m.name.zh,
        m.name.ja,
        m.name.en,
        m.graduateSchool.zh,
        m.graduateSchool.ja,
        m.graduateSchool.en,
        m.universityName.zh,
        m.universityName.ja,
        m.universityName.en,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (params.sortBy) {
    case 'ratio_asc':
      sorted.sort((a, b) => a.acceptanceRatio - b.acceptanceRatio);
      break;
    case 'headcount_desc':
      sorted.sort((a, b) => b.headcount - a.headcount);
      break;
    case 'intl_desc':
      sorted.sort((a, b) => b.internationalPct - a.internationalPct);
      break;
    case 'ratio_desc':
    default:
      sorted.sort((a, b) => b.acceptanceRatio - a.acceptanceRatio);
      break;
  }
  return sorted;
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
  return professors.filter((p) => {
    if (params.universitySlug && params.universitySlug !== 'all' && p.universitySlug !== params.universitySlug) {
      return false;
    }
    if (params.fieldCategory && params.fieldCategory !== 'all' && p.fieldCategory !== params.fieldCategory) {
      return false;
    }
    if (params.englishOnly && !p.englishSupervision) {
      return false;
    }
    if (params.acceptingOnly && !p.acceptingMaster && !p.acceptingPhd) {
      return false;
    }
    if (params.nationalityCode && params.nationalityCode !== 'all') {
      const hasNat = p.subTeams.some((team) =>
        team.members.some((m) => m.nationalityCode === params.nationalityCode)
      );
      if (!hasNat) return false;
    }
    if (q) {
      const memberText = p.subTeams
        .flatMap((t) => [
          t.name.zh,
          t.name.ja,
          t.name.en,
          t.focus.zh,
          t.focus.en,
          ...t.members.flatMap((m) => [m.name, m.birthplace.zh, m.birthplace.ja, m.birthplace.en, m.nationality.zh]),
        ])
        .join(' ');
      const haystack = [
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
        ...p.keywords.flatMap((k) => [k.zh, k.ja, k.en]),
        memberText,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}
