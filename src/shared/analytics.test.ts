import assert from 'node:assert/strict';
import test from 'node:test';
import {
  aggregateLabStats,
  calculateAcceptanceRatio,
  calculateAdmissionRatePct,
  filterAndSortMajors,
  filterAndSortUniversities,
  filterProfessors,
  getCompetitionLevel,
  TIER_ORDER,
} from './analytics';
import { SEED_PROFESSORS } from '../server/seedProfessors';
import { SEED_MAJORS, SEED_UNIVERSITIES } from '../server/seedUniversities';
import type { UniversityTier } from './types';

const CURATED_TIERS = new Set<UniversityTier>([
  'teidai',
  'top_national',
  'sokeijori',
  'kankandoritsu',
  'march',
  'regional_national',
  'seiseimeigaku',
  'nittokomasen',
]);

test('calculateAcceptanceRatio and calculateAdmissionRatePct compute accurate metrics', () => {
  assert.equal(calculateAcceptanceRatio(300, 100), 3);
  assert.equal(calculateAcceptanceRatio(446, 112), 3.98);
  assert.equal(calculateAcceptanceRatio(0, 100), 0);
  assert.equal(calculateAdmissionRatePct(400, 100), 25);
  assert.equal(getCompetitionLevel(3.2), 'high');
  assert.equal(getCompetitionLevel(2.5), 'medium');
  assert.equal(getCompetitionLevel(2.0), 'moderate');
});

test('all 670 active MEXT graduate universities span all 11 tiers and 3 ownership types with zero duplicates', () => {
  assert.equal(SEED_UNIVERSITIES.length, 670);

  const expectedTierCounts: Record<UniversityTier, number> = {
    teidai: 7,
    top_national: 13,
    sokeijori: 4,
    kankandoritsu: 4,
    march: 5,
    regional_national: 10,
    seiseimeigaku: 10,
    nittokomasen: 8,
    national_other: 57,
    public_uni: 88,
    private_uni: 464,
  };

  for (const [tier, expected] of Object.entries(expectedTierCounts) as [UniversityTier, number][]) {
    const filtered = filterAndSortUniversities(SEED_UNIVERSITIES, { tier });
    assert.equal(filtered.length, expected, `Tier ${tier} should have ${expected} universities`);
  }

  // Verify official MEXT FY2025 active graduate school ownership breakdown
  assert.equal(filterAndSortUniversities(SEED_UNIVERSITIES, { ownership: 'national' }).length, 85);
  assert.equal(filterAndSortUniversities(SEED_UNIVERSITIES, { ownership: 'public' }).length, 90);
  assert.equal(filterAndSortUniversities(SEED_UNIVERSITIES, { ownership: 'private' }).length, 495);

  const slugs = new Set(SEED_UNIVERSITIES.map((u) => u.slug));
  const ids = new Set(SEED_UNIVERSITIES.map((u) => u.id));
  const jaNames = new Set(SEED_UNIVERSITIES.map((u) => u.name.ja));
  assert.equal(slugs.size, SEED_UNIVERSITIES.length, 'Duplicate university slugs found');
  assert.equal(ids.size, SEED_UNIVERSITIES.length, 'Duplicate university IDs found');
  assert.equal(jaNames.size, SEED_UNIVERSITIES.length, 'Duplicate university names found');

  // Verify default tier sort keeps tiers monotonically ordered
  const sortedByTier = filterAndSortUniversities(SEED_UNIVERSITIES, { sortBy: 'tier' });
  for (let i = 1; i < sortedByTier.length; i++) {
    assert.ok(
      TIER_ORDER[sortedByTier[i - 1].tier] <= TIER_ORDER[sortedByTier[i].tier],
      `Tier order violation between ${sortedByTier[i - 1].slug} and ${sortedByTier[i].slug}`
    );
  }

  // Verify region filters including Chugoku & Shikoku
  const chugoku = filterAndSortUniversities(SEED_UNIVERSITIES, { region: 'Chugoku' });
  assert.ok(chugoku.some((u) => u.slug === 'hiroshima') && chugoku.some((u) => u.slug === 'okayama'));
  assert.ok(chugoku.length >= 25, `Expected Chugoku to have >= 25 graduate universities, got ${chugoku.length}`);

  const shikoku = filterAndSortUniversities(SEED_UNIVERSITIES, { region: 'Shikoku' });
  assert.ok(shikoku.length >= 10, `Expected Shikoku to have >= 10 graduate universities, got ${shikoku.length}`);
  assert.ok(shikoku.some((u) => u.name.ja === '愛媛大学'), 'Expected Ehime University in Shikoku');

  // Verify search across flagship curated and nationwide MEXT graduate universities
  assert.equal(filterAndSortUniversities(SEED_UNIVERSITIES, { search: '早稻田' })[0]?.slug, 'waseda');
  assert.equal(filterAndSortUniversities(SEED_UNIVERSITIES, { search: '明治大学' })[0]?.slug, 'meiji');
  assert.equal(filterAndSortUniversities(SEED_UNIVERSITIES, { search: '芝浦工業' })[0]?.slug, 'shibaura');
  assert.equal(filterAndSortUniversities(SEED_UNIVERSITIES, { search: '近畿大学' })[0]?.slug, 'kindai');
  assert.ok(
    filterAndSortUniversities(SEED_UNIVERSITIES, { search: '沖縄科学技術大学院大学' }).length === 1,
    'OIST should be searchable'
  );
  assert.ok(
    filterAndSortUniversities(SEED_UNIVERSITIES, { search: '奈良先端科学技術大学院大学' }).length === 1,
    'NAIST should be searchable'
  );
  assert.ok(
    filterAndSortUniversities(SEED_UNIVERSITIES, { search: '東京芸術大学' }).length === 1 &&
      filterAndSortUniversities(SEED_UNIVERSITIES, { search: '东京艺术大学' }).length === 1,
    'Tokyo Geidai should be searchable in both ja and zh'
  );
});

test('strict mathematical and demographic consistency across all 670 universities', () => {
  for (const u of SEED_UNIVERSITIES) {
    assert.equal(
      u.totalGradStudents,
      u.masterStudents + u.doctoralStudents,
      `${u.slug}: totalGradStudents !== masterStudents + doctoralStudents`
    );

    const calcRatio = calculateAcceptanceRatio(u.annualApplicants, u.annualAdmitted);
    assert.equal(
      u.acceptanceRatio,
      calcRatio,
      `${u.slug}: acceptanceRatio (${u.acceptanceRatio}) !== ${calcRatio}`
    );

    const natSum = u.nationalities.reduce((sum, n) => sum + n.count, 0);
    assert.equal(
      natSum,
      u.totalGradStudents,
      `${u.slug}: nationalities sum (${natSum}) !== totalGradStudents (${u.totalGradStudents})`
    );

    const jpCount = u.nationalities.find((n) => n.code === 'JP')?.count ?? 0;
    const calcIntlPct = Math.round(((u.totalGradStudents - jpCount) / u.totalGradStudents) * 1000) / 10;
    assert.ok(
      Math.abs(u.internationalRatioPct - calcIntlPct) <= 0.2,
      `${u.slug}: internationalRatioPct (${u.internationalRatioPct}) diverges from ${calcIntlPct}`
    );

    const latestTrend = u.yearlyTrends[u.yearlyTrends.length - 1];
    assert.equal(latestTrend.year, 2026, `${u.slug}: missing 2026 trend`);
    assert.equal(latestTrend.applicants, u.annualApplicants, `${u.slug}: 2026 applicants mismatch`);
    assert.equal(latestTrend.admitted, u.annualAdmitted, `${u.slug}: 2026 admitted mismatch`);
    assert.equal(latestTrend.ratio, u.acceptanceRatio, `${u.slug}: 2026 ratio mismatch`);

    if (u.ownership === 'national') {
      assert.ok(
        u.tuitionJpy >= 535800 && u.tuitionJpy <= 650000,
        `${u.slug}: national university tuition (${u.tuitionJpy}) out of authentic 535,800–650,000 JPY range`
      );
    } else if (u.ownership === 'private') {
      assert.ok(u.tuitionJpy >= 400000, `${u.slug}: private university tuition unrealistically low (${u.tuitionJpy})`);
    }
  }
});

test('all 1,451 majors align mathematically and every university has at least 1 real graduate major', () => {
  assert.equal(SEED_MAJORS.length, 1451);
  const uniMap = new Map(SEED_UNIVERSITIES.map((u) => [u.slug, u]));
  const majorIds = new Set<string>();
  const majorsPerUni = new Map<string, number>();

  for (const m of SEED_MAJORS) {
    assert.ok(!majorIds.has(m.id), `Duplicate major ID: ${m.id}`);
    majorIds.add(m.id);

    const uni = uniMap.get(m.universitySlug);
    assert.ok(uni, `Major ${m.id} references unknown universitySlug ${m.universitySlug}`);
    assert.equal(m.universityId, uni.id, `Major ${m.id} universityId mismatch`);

    const calcRatio = calculateAcceptanceRatio(m.applicants, m.admitted);
    assert.equal(m.acceptanceRatio, calcRatio, `Major ${m.id}: ratio ${m.acceptanceRatio} !== ${calcRatio}`);

    const natSum = m.nationalities.reduce((s, n) => s + n.count, 0);
    assert.equal(natSum, m.headcount, `Major ${m.id}: nationalities sum (${natSum}) !== headcount (${m.headcount})`);

    const jpCount = m.nationalities.find((n) => n.code === 'JP')?.count ?? 0;
    const calcIntlPct = Math.round(((m.headcount - jpCount) / m.headcount) * 1000) / 10;
    assert.ok(
      Math.abs(m.internationalPct - calcIntlPct) <= 0.2,
      `Major ${m.id}: internationalPct (${m.internationalPct}) diverges from ${calcIntlPct}`
    );

    majorsPerUni.set(m.universitySlug, (majorsPerUni.get(m.universitySlug) ?? 0) + 1);
  }

  for (const u of SEED_UNIVERSITIES) {
    const count = majorsPerUni.get(u.slug) ?? 0;
    if (CURATED_TIERS.has(u.tier)) {
      assert.ok(count >= 2, `Curated university ${u.slug} has fewer than 2 majors (${count})`);
    } else {
      assert.ok(count >= 1, `MEXT university ${u.slug} has no indexed graduate majors`);
    }
  }

  assert.equal(majorsPerUni.get('utokyo'), 15, 'UTokyo should cover all 15 official graduate schools');
  for (const imperialSlug of ['kyoto', 'tohoku', 'kyushu', 'hokkaido', 'osaka', 'nagoya']) {
    assert.equal(majorsPerUni.get(imperialSlug), 6, `${imperialSlug} should have 6 profiled majors`);
  }

  const csMajors = filterAndSortMajors(SEED_MAJORS, { fieldCategory: 'cs_ai', sortBy: 'ratio_desc' });
  assert.ok(csMajors.length >= 40);
  assert.ok(csMajors[0].acceptanceRatio >= csMajors[1].acceptanceRatio);
});

test('all 88 curated professors align with flagship universities & majors and have valid sub-teams', () => {
  assert.equal(SEED_PROFESSORS.length, 88);
  const uniMap = new Map(SEED_UNIVERSITIES.map((u) => [u.slug, u]));
  const majorMap = new Map(SEED_MAJORS.map((m) => [m.id, m]));
  const profIds = new Set<string>();
  const teamIds = new Set<string>();
  const memberIds = new Set<string>();
  const profsPerUni = new Map<string, number>();

  for (const p of SEED_PROFESSORS) {
    assert.ok(!profIds.has(p.id), `Duplicate professor ID: ${p.id}`);
    profIds.add(p.id);

    const uni = uniMap.get(p.universitySlug);
    assert.ok(uni, `Professor ${p.id} references unknown university ${p.universitySlug}`);
    assert.equal(p.universityId, uni.id, `Professor ${p.id} universityId mismatch`);

    const major = majorMap.get(p.majorId);
    assert.ok(major, `Professor ${p.id} references unknown majorId ${p.majorId}`);
    assert.equal(
      major.universitySlug,
      p.universitySlug,
      `Professor ${p.id} major ${p.majorId} belongs to ${major.universitySlug}, not ${p.universitySlug}`
    );
    assert.equal(p.universityName.ja, uni.name.ja, `Professor ${p.id} universityName mismatch`);
    assert.equal(p.majorName.ja, major.name.ja, `Professor ${p.id} majorName mismatch`);
    assert.equal(p.graduateSchool.ja, major.graduateSchool.ja, `Professor ${p.id} graduateSchool mismatch`);
    assert.equal(p.fieldCategory, major.fieldCategory, `Professor ${p.id} fieldCategory mismatch`);

    const stats = aggregateLabStats(p);
    assert.ok(stats.teamCount >= 2, `Professor ${p.id} should have at least 2 sub-teams`);
    assert.ok(stats.totalMembers >= 5, `Professor ${p.id} should have at least 5 members`);
    assert.equal(
      stats.nationalityBreakdown.reduce((s, n) => s + n.count, 0),
      stats.totalMembers
    );
    assert.equal(
      stats.birthYearDistribution.reduce((s, b) => s + b.count, 0),
      stats.totalMembers
    );

    for (const t of p.subTeams) {
      assert.ok(!teamIds.has(t.id), `Duplicate subTeam ID: ${t.id}`);
      teamIds.add(t.id);
      for (const m of t.members) {
        assert.ok(!memberIds.has(m.id), `Duplicate member ID: ${m.id}`);
        memberIds.add(m.id);
        assert.ok(m.birthYear >= 1975 && m.birthYear <= 2005, `Unrealistic birthYear on ${m.id}`);
      }
    }

    assert.ok(
      p.researchmapUrl.startsWith('https://researchmap.jp/researchers?affiliation='),
      `Invalid researchmapUrl on ${p.id}: ${p.researchmapUrl}`
    );
    assert.ok(p.kakenUrl.startsWith('https://kaken.nii.ac.jp/'), `Invalid kakenUrl on ${p.id}`);
    assert.ok(p.labUrl.startsWith('https://'), `Invalid labUrl on ${p.id}`);

    profsPerUni.set(p.universitySlug, (profsPerUni.get(p.universitySlug) ?? 0) + 1);
  }

  for (const u of SEED_UNIVERSITIES) {
    if (CURATED_TIERS.has(u.tier)) {
      assert.ok(
        (profsPerUni.get(u.slug) ?? 0) >= 1,
        `Flagship university ${u.slug} has no indexed professor/lab`
      );
    }
  }

  assert.equal(profsPerUni.get('utokyo'), 10, 'UTokyo should have 10 profiled multi-team labs');
  assert.ok((profsPerUni.get('kyoto') ?? 0) >= 4, 'Kyoto should have at least 4 profiled labs');
  for (const imperialSlug of ['tohoku', 'kyushu', 'hokkaido', 'osaka', 'nagoya']) {
    assert.ok((profsPerUni.get(imperialSlug) ?? 0) >= 3, `${imperialSlug} should have at least 3 profiled labs`);
  }

  const byGerman = filterProfessors(SEED_PROFESSORS, { nationalityCode: 'DE' });
  assert.ok(byGerman.length >= 1);
});

test('all 670 universities and 1,451 majors include valid HTTPS official links, scale metadata, and data sources', () => {
  for (const u of SEED_UNIVERSITIES) {
    assert.ok(u.officialUrl.startsWith('https://'), `Missing officialUrl on ${u.slug}`);
    assert.ok(u.logoUrl?.startsWith('https://'), `Missing logoUrl on ${u.slug}`);
    assert.ok(u.admissionsUrl.startsWith('https://'), `Missing admissionsUrl on ${u.slug}`);
    assert.ok(u.dataSourceUrl.startsWith('https://'), `Missing dataSourceUrl on ${u.slug}`);
    assert.ok(
      u.facultyDirectoryUrl?.startsWith('https://researchmap.jp/researchers?affiliation='),
      `Missing facultyDirectoryUrl on ${u.slug}`
    );
    assert.ok((u.officialGradSchoolCount ?? 0) >= 1, `Missing officialGradSchoolCount on ${u.slug}`);
    assert.ok((u.officialMajorCount ?? 0) >= 1, `Missing officialMajorCount on ${u.slug}`);
    assert.ok((u.officialFacultyCount ?? 0) >= 10, `Missing officialFacultyCount on ${u.slug}`);
    assert.ok(u.dataSourceLabel.zh.length > 0 && u.dataSourceLabel.ja.length > 0 && u.dataSourceLabel.en.length > 0);
  }
  for (const m of SEED_MAJORS) {
    assert.ok(m.departmentUrl.startsWith('https://'), `Missing departmentUrl on ${m.id}`);
    assert.ok(m.admissionGuideUrl.startsWith('https://'), `Missing admissionGuideUrl on ${m.id}`);
    assert.ok(m.dataSourceLabel.zh.length > 0);
  }
});

test('all 670 universities have verified Japan campus coordinates and pure geo helpers work accurately', async () => {
  const {
    UNIVERSITY_COORDS,
    getUniversityCoords,
    getTierMarkerColor,
    getBeaconScale,
    sortUniversitiesByLatitudeDesc,
    MAP_REGION_PRESETS,
  } = await import('./geo');

  assert.equal(Object.keys(UNIVERSITY_COORDS).length, 61);
  for (const u of SEED_UNIVERSITIES) {
    const lat = u.lat ?? getUniversityCoords(u.slug).lat;
    const lng = u.lng ?? getUniversityCoords(u.slug).lng;
    assert.ok(typeof u.lat === 'number' && typeof u.lng === 'number', `${u.slug}: missing direct lat/lng`);
    if (UNIVERSITY_COORDS[u.slug]) {
      assert.equal(u.lat, UNIVERSITY_COORDS[u.slug].lat, `${u.slug}: lat mismatch`);
      assert.equal(u.lng, UNIVERSITY_COORDS[u.slug].lng, `${u.slug}: lng mismatch`);
    }
    assert.ok(lat >= 24.0 && lat <= 45.6, `${u.slug}: lat ${lat} outside Japan bounds`);
    assert.ok(lng >= 123.0 && lng <= 146.0, `${u.slug}: lng ${lng} outside Japan bounds`);
    assert.ok(getTierMarkerColor(u.tier, false).startsWith('#'));
    assert.ok(getTierMarkerColor(u.tier, true).startsWith('#'));
  }

  assert.equal(getBeaconScale(13840), 'lg');
  assert.equal(getBeaconScale(2000), 'md');
  assert.equal(getBeaconScale(450), 'sm');

  const sorted = sortUniversitiesByLatitudeDesc(SEED_UNIVERSITIES);
  assert.ok((sorted[0].lat ?? 0) >= 43.0, 'Northernmost university should be in Hokkaido');
  assert.ok((sorted[sorted.length - 1].lat ?? 99) <= 27.0, 'Southernmost university should be in Okinawa');
  assert.equal(MAP_REGION_PRESETS.length, 9);
});
