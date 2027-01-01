export type Locale = 'zh' | 'ja' | 'en';

export interface LocalizedText {
  zh: string;
  ja: string;
  en: string;
}

export interface FuriganaSegment {
  t: string;
  r?: string;
}

export type FieldCategory =
  | 'cs_ai'
  | 'engineering'
  | 'science'
  | 'economics'
  | 'medicine_bio'
  | 'humanities';

export type MemberRole =
  | 'associate_prof'
  | 'assistant_prof'
  | 'postdoc'
  | 'd3'
  | 'd2'
  | 'd1'
  | 'm2'
  | 'm1'
  | 'research_student';

export type NationalityCode =
  | 'JP'
  | 'CN'
  | 'KR'
  | 'TW'
  | 'VN'
  | 'IN'
  | 'ID'
  | 'TH'
  | 'DE'
  | 'US'
  | 'FR'
  | 'UK'
  | 'SG'
  | 'OTHER';

export interface NationalityStat {
  code: NationalityCode;
  name: LocalizedText;
  count: number;
  percentage: number;
}

export interface YearlyTrend {
  year: number;
  applicants: number;
  admitted: number;
  ratio: number;
}

export type UniversityTier =
  | 'teidai'
  | 'top_national'
  | 'sokeijori'
  | 'kankandoritsu'
  | 'march'
  | 'regional_national'
  | 'seiseimeigaku'
  | 'nittokomasen'
  | 'national_other'
  | 'public_uni'
  | 'private_uni';

export type OwnershipType = 'national' | 'public' | 'private';

export interface University {
  id: string;
  slug: string;
  shortCode: string;
  tier: UniversityTier;
  ownership: OwnershipType;
  foundedYear: number;
  region: LocalizedText;
  city: LocalizedText;
  lat?: number;
  lng?: number;
  name: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  campusImage: string;
  totalGradStudents: number;
  masterStudents: number;
  doctoralStudents: number;
  annualApplicants: number;
  annualAdmitted: number;
  acceptanceRatio: number;
  internationalRatioPct: number;
  tuitionJpy: number;
  theRank?: string;
  usNewsRank?: string;
  csRank?: string;
  qsRank: number;
  officialUrl: string;
  logoUrl?: string;
  admissionsUrl: string;
  dataSourceUrl: string;
  dataSourceLabel: LocalizedText;
  dataUpdatedAt: string;
  examTracks: LocalizedText[];
  nationalities: NationalityStat[];
  yearlyTrends: YearlyTrend[];
  majorCount?: number;
  professorCount?: number;
  officialGradSchoolCount?: number;
  officialMajorCount?: number;
  officialFacultyCount?: number;
  facultyDirectoryUrl?: string;
}

export interface Major {
  id: string;
  universityId: string;
  universitySlug: string;
  universityName: LocalizedText;
  graduateSchool: LocalizedText;
  name: LocalizedText;
  fieldCategory: FieldCategory;
  headcount: number;
  quota: number;
  applicants: number;
  admitted: number;
  acceptanceRatio: number;
  internationalPct: number;
  englishProgram: boolean;
  departmentUrl: string;
  admissionGuideUrl: string;
  dataSourceLabel: LocalizedText;
  examNote: LocalizedText;
  nationalities: NationalityStat[];
}

export interface LabMember {
  id: string;
  subTeamId: string;
  name: string;
  role: MemberRole;
  nationalityCode: NationalityCode;
  nationality: LocalizedText;
  birthYear: number;
  birthplace: LocalizedText;
  almaMater: LocalizedText;
  researchTopic: LocalizedText;
}

export interface ResearchSubTeam {
  id: string;
  professorId: string;
  name: LocalizedText;
  focus: LocalizedText;
  leadName: string;
  members: LabMember[];
}

export interface Professor {
  id: string;
  universityId: string;
  universitySlug: string;
  universityName: LocalizedText;
  majorId: string;
  majorName: LocalizedText;
  graduateSchool: LocalizedText;
  fieldCategory: FieldCategory;
  name: LocalizedText;
  title: LocalizedText;
  email: string;
  labName: LocalizedText;
  building: LocalizedText;
  researchFocus: LocalizedText;
  researchSummary: LocalizedText;
  keywords: LocalizedText[];
  acceptingMaster: boolean;
  acceptingPhd: boolean;
  englishSupervision: boolean;
  jlptRequirement: string;
  recentFundingJpyM: number;
  labUrl: string;
  researchmapUrl: string;
  kakenUrl: string;
  dataSourceLabel: LocalizedText;
  subTeams: ResearchSubTeam[];
}

export interface LabAggregateStats {
  totalMembers: number;
  teamCount: number;
  internationalCount: number;
  internationalPct: number;
  nationalityBreakdown: NationalityStat[];
  birthYearDistribution: { year: number; count: number }[];
  averageBirthYear: number;
  roleCounts: Record<MemberRole, number>;
}

export interface OverviewStats {
  universityCount: number;
  majorCount: number;
  professorCount: number;
  subTeamCount: number;
  memberCount: number;
  totalGradStudents: number;
  averageAcceptanceRatio: number;
  averageInternationalPct: number;
}

export interface UniversityDetailResponse {
  university: University;
  majors: Major[];
  professors: Professor[];
}
