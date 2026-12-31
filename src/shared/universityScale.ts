export interface OfficialUniversityScale {
  /** Official count of Graduate Schools (研究科 / 学府 / 学院) */
  officialGradSchoolCount: number;
  /** Official count of Graduate Departments / Majors (専攻・コース) */
  officialMajorCount: number;
  /** Approximate official graduate faculty / research lab scale (大学院担当専任教員・研究室規模) */
  officialFacultyCount: number;
}

/**
 * Official institutional graduate scale for all 61 indexed Japanese universities
 * (compiled from MEXT School Basic Survey & each university's published Fact Book / 大学概要).
 */
export const UNIVERSITY_OFFICIAL_SCALE: Record<string, OfficialUniversityScale> = {
  // Tier 1: Former Imperial Universities (7)
  utokyo: { officialGradSchoolCount: 15, officialMajorCount: 103, officialFacultyCount: 2460 },
  kyoto: { officialGradSchoolCount: 18, officialMajorCount: 95, officialFacultyCount: 2140 },
  tohoku: { officialGradSchoolCount: 15, officialMajorCount: 76, officialFacultyCount: 1890 },
  kyushu: { officialGradSchoolCount: 19, officialMajorCount: 72, officialFacultyCount: 1720 },
  hokkaido: { officialGradSchoolCount: 21, officialMajorCount: 84, officialFacultyCount: 1680 },
  osaka: { officialGradSchoolCount: 15, officialMajorCount: 71, officialFacultyCount: 1920 },
  nagoya: { officialGradSchoolCount: 13, officialMajorCount: 56, officialFacultyCount: 1460 },

  // Tier 2: Top National & Public (13)
  sciencetokyo: { officialGradSchoolCount: 7, officialMajorCount: 34, officialFacultyCount: 1520 },
  hitotsubashi: { officialGradSchoolCount: 6, officialMajorCount: 18, officialFacultyCount: 340 },
  kobe: { officialGradSchoolCount: 15, officialMajorCount: 48, officialFacultyCount: 1180 },
  tsukuba: { officialGradSchoolCount: 6, officialMajorCount: 58, officialFacultyCount: 1480 },
  ynu: { officialGradSchoolCount: 5, officialMajorCount: 22, officialFacultyCount: 560 },
  chiba: { officialGradSchoolCount: 11, officialMajorCount: 42, officialFacultyCount: 980 },
  tmu: { officialGradSchoolCount: 7, officialMajorCount: 28, officialFacultyCount: 640 },
  omu: { officialGradSchoolCount: 15, officialMajorCount: 52, officialFacultyCount: 1120 },
  hiroshima: { officialGradSchoolCount: 4, officialMajorCount: 36, officialFacultyCount: 1150 },
  kanazawa: { officialGradSchoolCount: 7, officialMajorCount: 31, officialFacultyCount: 890 },
  okayama: { officialGradSchoolCount: 9, officialMajorCount: 35, officialFacultyCount: 940 },
  tuat: { officialGradSchoolCount: 4, officialMajorCount: 16, officialFacultyCount: 380 },
  uec: { officialGradSchoolCount: 1, officialMajorCount: 10, officialFacultyCount: 290 },

  // Tier 3: Sokeijori (4)
  waseda: { officialGradSchoolCount: 21, officialMajorCount: 78, officialFacultyCount: 1820 },
  keio: { officialGradSchoolCount: 14, officialMajorCount: 52, officialFacultyCount: 1410 },
  sophia: { officialGradSchoolCount: 10, officialMajorCount: 26, officialFacultyCount: 490 },
  tus: { officialGradSchoolCount: 7, officialMajorCount: 32, officialFacultyCount: 680 },

  // Tier 4: Kankandoritsu (4)
  doshisha: { officialGradSchoolCount: 16, officialMajorCount: 41, officialFacultyCount: 740 },
  ritsumeikan: { officialGradSchoolCount: 21, officialMajorCount: 46, officialFacultyCount: 920 },
  kwansei: { officialGradSchoolCount: 14, officialMajorCount: 31, officialFacultyCount: 610 },
  kansai: { officialGradSchoolCount: 13, officialMajorCount: 34, officialFacultyCount: 690 },

  // Tier 5: MARCH (5)
  meiji: { officialGradSchoolCount: 16, officialMajorCount: 42, officialFacultyCount: 860 },
  aoyama: { officialGradSchoolCount: 12, officialMajorCount: 29, officialFacultyCount: 540 },
  rikkyo: { officialGradSchoolCount: 15, officialMajorCount: 33, officialFacultyCount: 580 },
  chuo: { officialGradSchoolCount: 9, officialMajorCount: 31, officialFacultyCount: 690 },
  hosei: { officialGradSchoolCount: 15, officialMajorCount: 36, officialFacultyCount: 720 },

  // Tier 6: 5S & Regional National (10)
  nitech: { officialGradSchoolCount: 1, officialMajorCount: 12, officialFacultyCount: 340 },
  kit: { officialGradSchoolCount: 1, officialMajorCount: 13, officialFacultyCount: 280 },
  kyutech: { officialGradSchoolCount: 3, officialMajorCount: 14, officialFacultyCount: 350 },
  saitama: { officialGradSchoolCount: 3, officialMajorCount: 18, officialFacultyCount: 430 },
  niigata: { officialGradSchoolCount: 6, officialMajorCount: 27, officialFacultyCount: 820 },
  shizuoka: { officialGradSchoolCount: 4, officialMajorCount: 22, officialFacultyCount: 590 },
  shinshu: { officialGradSchoolCount: 4, officialMajorCount: 25, officialFacultyCount: 760 },
  shiga: { officialGradSchoolCount: 3, officialMajorCount: 11, officialFacultyCount: 220 },
  kumamoto: { officialGradSchoolCount: 7, officialMajorCount: 26, officialFacultyCount: 740 },
  nagasaki: { officialGradSchoolCount: 7, officialMajorCount: 24, officialFacultyCount: 780 },

  // Tier 7: Seiseimeigaku & 4-Tech (10)
  seikei: { officialGradSchoolCount: 4, officialMajorCount: 11, officialFacultyCount: 240 },
  seijo: { officialGradSchoolCount: 4, officialMajorCount: 9, officialFacultyCount: 170 },
  meijigakuin: { officialGradSchoolCount: 7, officialMajorCount: 14, officialFacultyCount: 290 },
  dokkyo: { officialGradSchoolCount: 4, officialMajorCount: 8, officialFacultyCount: 180 },
  kokugakuin: { officialGradSchoolCount: 3, officialMajorCount: 9, officialFacultyCount: 230 },
  musashi: { officialGradSchoolCount: 2, officialMajorCount: 7, officialFacultyCount: 150 },
  shibaura: { officialGradSchoolCount: 1, officialMajorCount: 11, officialFacultyCount: 330 },
  tcu: { officialGradSchoolCount: 2, officialMajorCount: 12, officialFacultyCount: 270 },
  dendai: { officialGradSchoolCount: 4, officialMajorCount: 15, officialFacultyCount: 310 },
  kogakuin: { officialGradSchoolCount: 1, officialMajorCount: 8, officialFacultyCount: 210 },

  // Tier 8: Nittokomasen & Sankinkoryu (8)
  nihon: { officialGradSchoolCount: 20, officialMajorCount: 72, officialFacultyCount: 1620 },
  toyo: { officialGradSchoolCount: 15, officialMajorCount: 39, officialFacultyCount: 680 },
  komazawa: { officialGradSchoolCount: 7, officialMajorCount: 16, officialFacultyCount: 310 },
  senshu: { officialGradSchoolCount: 5, officialMajorCount: 14, officialFacultyCount: 340 },
  kyotosangyo: { officialGradSchoolCount: 9, officialMajorCount: 17, officialFacultyCount: 360 },
  kindai: { officialGradSchoolCount: 11, officialMajorCount: 38, officialFacultyCount: 1090 },
  konan: { officialGradSchoolCount: 4, officialMajorCount: 13, officialFacultyCount: 260 },
  ryukoku: { officialGradSchoolCount: 10, officialMajorCount: 24, officialFacultyCount: 450 },
};

export function getUniversityOfficialScale(slug: string): OfficialUniversityScale {
  return (
    UNIVERSITY_OFFICIAL_SCALE[slug] ?? {
      officialGradSchoolCount: 5,
      officialMajorCount: 15,
      officialFacultyCount: 300,
    }
  );
}

export function buildFacultyDirectoryUrl(jaName: string): string {
  return `https://researchmap.jp/researchers?affiliation=${encodeURIComponent(jaName)}`;
}
