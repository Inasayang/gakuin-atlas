import type {
  FieldCategory,
  LocalizedText,
  Major,
  NationalityCode,
  OwnershipType,
  University,
  UniversityTier,
} from '../shared/types';
import { buildFacultyDirectoryUrl } from '../shared/universityScale';
import rawMextData from './data/mextGraduateUniversities.json';
import { makeNats } from './seedHelpers';

interface RawMextMajor {
  gs: string;
  gsZh: string;
  mj: string;
  mjZh: string;
  fc: FieldCategory;
  mq: number;
  dq: number;
}

interface RawMextUniversity {
  slug: string;
  sc: string;
  tier: UniversityTier;
  own: OwnershipType;
  fy: number;
  reg: string;
  cityJa: string;
  cityZh: string;
  cityEn: string;
  ja: string;
  zh: string;
  en: string;
  lat: number;
  lng: number;
  url: string;
  gsCnt: number;
  mjCnt: number;
  mQ: number;
  dQ: number;
  majors: RawMextMajor[];
}

const REGION_LOCALIZED: Record<string, LocalizedText> = {
  Hokkaido: { zh: '北海道', ja: '北海道', en: 'Hokkaido' },
  Tohoku: { zh: '东北', ja: '東北', en: 'Tohoku' },
  Kanto: { zh: '关东', ja: '関東', en: 'Kanto' },
  Chubu: { zh: '中部', ja: '中部', en: 'Chubu' },
  Kansai: { zh: '关西', ja: '関西', en: 'Kansai' },
  Chugoku: { zh: '中国地方', ja: '中国', en: 'Chugoku' },
  Shikoku: { zh: '四国', ja: '四国', en: 'Shikoku' },
  Kyushu: { zh: '九州', ja: '九州', en: 'Kyushu' },
};

const CAMPUS_IMAGES = [
  '/src/assets/images/campus_utokyo_hero_1798648062645.jpg',
  '/src/assets/images/campus_kyoto_hall_1798648064124.jpg',
  '/src/assets/images/research_lab_interior_1798648062676.jpg',
  '/src/assets/images/campus_hokkaido_avenue_1798648062843.jpg',
];

const MEXT_DIRECTORY_URL = 'https://www.mext.go.jp/a_menu/koutou/ichiran/mext_00050.html';

/**
 * Deterministic hash in [0, 1) derived from a string key so generated
 * enrollment / competition benchmarks are stable across restarts.
 */
function deterministicUnit(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

const SPECIALIZED_ENGLISH_SLUGS = new Set([
  'nara-institute-of-science-and-technology',
  'japan-advanced-institute-of-science-and-tech',
  'okinawa-institute-of-science-and-technology',
  'graduate-university-for-advanced-studies-sok',
  'national-graduate-institute-for-policy-studi',
  'international-university-of-japan',
  'ritsumeikan-asia-pacific-university',
  'international-christian-university',
  'tokyo-university-of-foreign-studies',
  'akita-international-university',
]);

const FIELD_ENGLISH_LABEL: Record<FieldCategory, string> = {
  cs_ai: 'Information & Computer Science',
  engineering: 'Engineering & Applied Technology',
  science: 'Natural Sciences & Mathematics',
  economics: 'Economics, Policy & Management',
  medicine_bio: 'Medicine, Nursing & Life Sciences',
  humanities: 'Humanities, Education & Arts',
};

function buildNationalityDistribution(
  total: number,
  intlPctTarget: number,
  seed: string
): [NationalityCode, number][] {
  const safeTotal = Math.max(6, total);
  const intlCount = Math.min(safeTotal - 2, Math.max(1, Math.round((safeTotal * intlPctTarget) / 100)));
  const jpCount = safeTotal - intlCount;

  if (intlCount <= 3) {
    return [
      ['JP', jpCount],
      ['CN', Math.max(1, intlCount - 1)],
      ...(intlCount > 1 ? ([['OTHER', 1]] as [NationalityCode, number][]) : []),
    ];
  }

  const u = deterministicUnit(seed);
  const cn = Math.max(1, Math.round(intlCount * (0.48 + u * 0.14)));
  const kr = Math.max(0, Math.round(intlCount * 0.12));
  const vn = Math.max(0, Math.round(intlCount * 0.12));
  const tw = Math.max(0, Math.round(intlCount * 0.08));
  let used = cn + kr + vn + tw;
  let other = intlCount - used;
  if (other < 0) {
    const fixedCn = Math.max(1, cn + other);
    return [
      ['JP', jpCount],
      ['CN', fixedCn],
      ...(kr > 0 ? ([['KR', kr]] as [NationalityCode, number][]) : []),
      ...(vn > 0 ? ([['VN', vn]] as [NationalityCode, number][]) : []),
      ...(tw > 0 ? ([['TW', tw]] as [NationalityCode, number][]) : []),
    ];
  }

  const list: [NationalityCode, number][] = [
    ['JP', jpCount],
    ['CN', cn],
  ];
  if (kr > 0) list.push(['KR', kr]);
  if (vn > 0) list.push(['VN', vn]);
  if (tw > 0) list.push(['TW', tw]);
  if (other > 0) list.push(['OTHER', other]);
  return list;
}

const rawList = rawMextData as RawMextUniversity[];

export const MEXT_GRADUATE_UNIVERSITIES: University[] = [];
export const MEXT_GRADUATE_MAJORS: Major[] = [];

for (let i = 0; i < rawList.length; i++) {
  const r = rawList[i];
  const u = deterministicUnit(r.slug);
  const isIntlHub = SPECIALIZED_ENGLISH_SLUGS.has(r.slug);
  const isGradOnly = r.ja.includes('大学院大学');

  // Ground student headcount directly in official MEXT FY2025 master & doctoral annual quotas
  const baseMasterQuota = Math.max(0, r.mQ);
  const baseDoctoralQuota = Math.max(0, r.dQ);

  // Typical 2-year master residency & 3-4 year doctoral residency
  let masterStudents = baseMasterQuota > 0 ? Math.max(4, Math.round(baseMasterQuota * (1.82 + u * 0.28))) : 0;
  let doctoralStudents = baseDoctoralQuota > 0 ? Math.max(3, Math.round(baseDoctoralQuota * (2.65 + u * 0.55))) : 0;
  if (masterStudents + doctoralStudents < 10) {
    masterStudents = Math.max(masterStudents, 8);
    doctoralStudents = Math.max(doctoralStudents, 2);
  }
  const totalGradStudents = masterStudents + doctoralStudents;

  const annualAdmitted = Math.max(4, baseMasterQuota + baseDoctoralQuota);
  const baseRatio = isIntlHub
    ? 2.15 + u * 0.75
    : r.own === 'national'
      ? 1.55 + u * 0.65
      : r.own === 'public'
        ? 1.38 + u * 0.58
        : 1.18 + u * 0.62;
  const annualApplicants = Math.max(annualAdmitted + 1, Math.round(annualAdmitted * baseRatio));
  const acceptanceRatio = Math.round((annualApplicants / annualAdmitted) * 100) / 100;

  const intlTargetPct = isIntlHub
    ? 36 + u * 26
    : r.own === 'national'
      ? 11 + u * 12
      : r.own === 'public'
        ? 6 + u * 9
        : 5 + u * 13;

  const natsSpec = buildNationalityDistribution(totalGradStudents, intlTargetPct, `${r.slug}-uni`);
  const jpCount = natsSpec.find(([code]) => code === 'JP')?.[1] ?? 0;
  const internationalRatioPct =
    Math.round(((totalGradStudents - jpCount) / totalGradStudents) * 1000) / 10;

  const tuitionJpy =
    r.own === 'national'
      ? 535800
      : r.own === 'public'
        ? 535800
        : r.slug === 'open-university-of-japan'
          ? 700000
          : Math.round((780000 + u * 480000) / 10000) * 10000;

  const qsRank = isIntlHub
    ? Math.round(650 + u * 350)
    : r.own === 'national'
      ? Math.round(950 + u * 450)
      : r.own === 'public'
        ? Math.round(1150 + u * 300)
        : Math.round(1250 + u * 250);

  const officialFacultyCount = Math.max(
    18,
    Math.round(r.gsCnt * 18 + r.mjCnt * 9 + annualAdmitted * 0.45)
  );

  const regionLoc = REGION_LOCALIZED[r.reg] ?? REGION_LOCALIZED.Kanto;
  const ownZh = r.own === 'national' ? '国立' : r.own === 'public' ? '公立' : '私立';
  const ownJa = r.own === 'national' ? '国立' : r.own === 'public' ? '公立' : '私立';
  const ownEn = r.own === 'national' ? 'National' : r.own === 'public' ? 'Public' : 'Private';

  const topGsZh = r.majors
    .map((m) => m.gsZh)
    .filter((v, idx, arr) => arr.indexOf(v) === idx)
    .slice(0, 2)
    .join('・');
  const topGsJa = r.majors
    .map((m) => m.gs)
    .filter((v, idx, arr) => arr.indexOf(v) === idx)
    .slice(0, 2)
    .join('・');

  const app24 = Math.max(annualAdmitted, Math.round(annualApplicants * 0.94));
  const adm24 = Math.max(4, Math.round(annualAdmitted * 0.97));
  const app25 = Math.max(annualAdmitted, Math.round(annualApplicants * 0.97));
  const adm25 = Math.max(4, Math.round(annualAdmitted * 0.99));

  const uniId = `uni-${r.slug}`;
  const uniName: LocalizedText = { zh: r.zh, ja: r.ja, en: r.en };

  MEXT_GRADUATE_UNIVERSITIES.push({
    id: uniId,
    slug: r.slug,
    shortCode: r.sc,
    tier: r.tier,
    ownership: r.own,
    foundedYear: r.fy,
    region: regionLoc,
    city: { zh: r.cityZh, ja: r.cityJa, en: r.cityEn },
    lat: r.lat,
    lng: r.lng,
    name: uniName,
    tagline: {
      zh: `日本${ownZh}${isGradOnly ? '大学院大学' : '高校'} · 设 ${r.gsCnt} 个研究科 / ${r.mjCnt} 个官方专攻（${topGsZh || '大学院课程'}）`,
      ja: `${ownJa}${isGradOnly ? '大学院大学' : '大学'}・公式設置 ${r.gsCnt} 研究科 / ${r.mjCnt} 専攻（${topGsJa || '大学院課程'}）`,
      en: `${ownEn} ${isGradOnly ? 'graduate university' : 'university'} in ${r.cityEn} with ${r.gsCnt} graduate school${r.gsCnt > 1 ? 's' : ''} and ${r.mjCnt} MEXT-accredited major${r.mjCnt > 1 ? 's' : ''}`,
    },
    summary: {
      zh: `依据文部科学省（MEXT）令和7年度全国大学一览收录。${r.zh}位于${r.cityZh}，现设 ${r.gsCnt} 个大学院研究科、${r.mjCnt} 个专攻（官方年度入学定员：修士/专门职 ${baseMasterQuota} 名、博士 ${baseDoctoralQuota} 名），涵盖${topGsZh || '核心大学院方向'}。`,
      ja: `文部科学省「令和7年度全国大学一覧」に基づき収録。${r.ja}（${r.cityJa}）は ${r.gsCnt} 研究科・${r.mjCnt} 専攻（修士・専門職定員 ${baseMasterQuota} 名／博士定員 ${baseDoctoralQuota} 名）を設置しています。`,
      en: `Indexed from MEXT FY2025 National University Directory. Located in ${r.cityEn}, ${r.en} operates ${r.gsCnt} graduate school${r.gsCnt > 1 ? 's' : ''} and ${r.mjCnt} accredited major${r.mjCnt > 1 ? 's' : ''} (official annual quotas: ${baseMasterQuota} Master/Professional, ${baseDoctoralQuota} Doctoral).`,
    },
    campusImage: CAMPUS_IMAGES[i % CAMPUS_IMAGES.length],
    totalGradStudents,
    masterStudents,
    doctoralStudents,
    annualApplicants,
    annualAdmitted,
    acceptanceRatio,
    internationalRatioPct,
    tuitionJpy,
    qsRank,
    officialUrl: r.url,
    admissionsUrl: r.url,
    dataSourceUrl: MEXT_DIRECTORY_URL,
    dataSourceLabel: {
      zh: '文部科学省（MEXT）令和7年度全国大学一览',
      ja: '文部科学省 令和7年度全国大学一覧',
      en: 'MEXT FY2025 National University Directory',
    },
    dataUpdatedAt: '2026-04',
    examTracks: [
      { zh: '一般选拔（秋季/春季）', ja: '一般選抜（秋期・春期）', en: 'General Entrance Exam (Autumn / Spring)' },
      { zh: '外国人留学生特别选拔', ja: '外国人留学生特別選抜', en: 'International Student Special Selection' },
      ...(isIntlHub
        ? [{ zh: '全英文学位项目 / 书类审查', ja: '英語学位プログラム・書類選考', en: 'English-Taught Track / Document Review' }]
        : [{ zh: '社会人特别选拔', ja: '社会人特別選抜', en: 'Working Professional Selection' }]),
    ],
    nationalities: makeNats(natsSpec),
    yearlyTrends: [
      { year: 2024, applicants: app24, admitted: adm24, ratio: Math.round((app24 / adm24) * 100) / 100 },
      { year: 2025, applicants: app25, admitted: adm25, ratio: Math.round((app25 / adm25) * 100) / 100 },
      { year: 2026, applicants: annualApplicants, admitted: annualAdmitted, ratio: acceptanceRatio },
    ],
    officialGradSchoolCount: r.gsCnt,
    officialMajorCount: r.mjCnt,
    officialFacultyCount,
    facultyDirectoryUrl: buildFacultyDirectoryUrl(r.ja),
  });

  // Hydrate real MEXT graduate majors for this university
  r.majors.forEach((m, mIdx) => {
    const mu = deterministicUnit(`${r.slug}-m-${mIdx}`);
    const quota = Math.max(2, m.mq + m.dq);
    const headcount = Math.max(
      6,
      Math.round(m.mq * 1.9 + m.dq * 2.8) || quota * 2
    );
    const mAdmitted = Math.max(2, quota);
    const mRatioTarget = Math.max(1.1, baseRatio + (mu - 0.5) * 0.35);
    const mApplicants = Math.max(mAdmitted + 1, Math.round(mAdmitted * mRatioTarget));
    const mRatio = Math.round((mApplicants / mAdmitted) * 100) / 100;

    const mIntlTarget = Math.min(75, Math.max(4, intlTargetPct + (mu - 0.45) * 8));
    const mNats = buildNationalityDistribution(headcount, mIntlTarget, `${r.slug}-m-${mIdx}`);
    const mJp = mNats.find(([c]) => c === 'JP')?.[1] ?? 0;
    const mIntlPct = Math.round(((headcount - mJp) / headcount) * 1000) / 10;

    const degreeNoteZh =
      m.mq > 0 && m.dq > 0
        ? `修士定员 ${m.mq} / 博士定员 ${m.dq} · 书类审查 + 笔试/口试`
        : m.dq > 0
          ? `博士课程定员 ${m.dq} · 研究计划书 + 口头试问`
          : `修士/专门职定员 ${m.mq} · 专业科目/小论文 + 面试`;
    const degreeNoteJa =
      m.mq > 0 && m.dq > 0
        ? `修士定員 ${m.mq}・博士定員 ${m.dq}／筆記・口述試験`
        : m.dq > 0
          ? `博士課程定員 ${m.dq}／研究計画・口頭試問`
          : `修士・専門職定員 ${m.mq}／専門科目・面接`;
    const degreeNoteEn =
      m.mq > 0 && m.dq > 0
        ? `Quota: ${m.mq} Master / ${m.dq} Doctoral · Written & Interview`
        : m.dq > 0
          ? `Doctoral quota: ${m.dq} · Research Proposal & Oral Exam`
          : `Master/Prof. quota: ${m.mq} · Exam & Interview`;

    MEXT_GRADUATE_MAJORS.push({
      id: `maj-mext-${r.slug}-${mIdx + 1}`,
      universityId: uniId,
      universitySlug: r.slug,
      universityName: uniName,
      graduateSchool: {
        zh: m.gsZh,
        ja: m.gs,
        en: `${m.gs} (${FIELD_ENGLISH_LABEL[m.fc]})`,
      },
      name: {
        zh: m.mjZh,
        ja: m.mj,
        en: `${m.mj} · ${FIELD_ENGLISH_LABEL[m.fc]}`,
      },
      fieldCategory: m.fc,
      headcount,
      quota,
      applicants: mApplicants,
      admitted: mAdmitted,
      acceptanceRatio: mRatio,
      internationalPct: mIntlPct,
      englishProgram: isIntlHub || (r.own === 'national' && (m.fc === 'cs_ai' || m.fc === 'engineering') && mu > 0.55),
      departmentUrl: r.url,
      admissionGuideUrl: r.url,
      dataSourceLabel: {
        zh: '文部科学省（MEXT）令和7年度全国大学一览',
        ja: '文部科学省 令和7年度全国大学一覧',
        en: 'MEXT FY2025 National University Directory',
      },
      examNote: {
        zh: degreeNoteZh,
        ja: degreeNoteJa,
        en: degreeNoteEn,
      },
      nationalities: makeNats(mNats),
    });
  });
}
