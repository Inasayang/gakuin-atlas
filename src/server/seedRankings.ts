export interface GlobalRankingRecord {
  /** Times Higher Education World University Rankings 2026 */
  theRank?: string;
  /** U.S. News Best Global Universities 2025–2026 */
  usNewsRank?: string;
  /** CSRankings (csrankings.org, 2016–2026 all 27 CS areas) */
  csRank?: string;
}

/**
 * Verified global university rankings for Japanese universities:
 * - THE: Times Higher Education World University Rankings 2026
 * - U.S. News: Best Global Universities Rankings 2025–2026
 * - CSRankings: csrankings.org (2016–2026 all 27 CS areas, global & Japan rank)
 *
 * Universities not published in a given index are intentionally left undefined
 * (no synthetic estimates).
 */
export const GLOBAL_UNIVERSITY_RANKINGS: Record<string, GlobalRankingRecord> = {
  // Former Imperial Universities (旧帝大)
  utokyo: { theRank: '#26', usNewsRank: '#84', csRank: '#108 (JP #1)' },
  kyoto: { theRank: '#61', usNewsRank: '#187', csRank: '#240 (JP #5)' },
  tohoku: { theRank: '#103', usNewsRank: '#308', csRank: '#287 (JP #7)' },
  osaka: { theRank: '#151', usNewsRank: '#314', csRank: '#218 (JP #4)' },
  nagoya: { theRank: '#201–250', usNewsRank: '#354' },
  kyushu: { theRank: '#301–350', usNewsRank: '#352' },
  hokkaido: { theRank: '#351–400', usNewsRank: '#434' },

  // Top National & Public Universities (上位国公立)
  sciencetokyo: { theRank: '#166', usNewsRank: '#370', csRank: '#194 (JP #3)' },
  tsukuba: { theRank: '#351–400', usNewsRank: '#510', csRank: '#253 (JP #6)' },
  kobe: { theRank: '#601–800', usNewsRank: '#601–800' },
  hiroshima: { theRank: '#601–800', usNewsRank: '#601–800' },
  chiba: { theRank: '#1001–1200', usNewsRank: '#1001–1200' },
  kanazawa: { theRank: '#1001–1200', usNewsRank: '#1001–1200' },
  okayama: { theRank: '#1001–1200', usNewsRank: '#951–1000' },
  hitotsubashi: { theRank: '#1201–1500' },
  ynu: { theRank: '#1201–1500' },
  tuat: { theRank: '#1201–1500' },
  uec: { theRank: '#1201–1500' },
  omu: { theRank: '#1201–1500', usNewsRank: '#901–950' },
  tmu: { theRank: '#1201–1500', usNewsRank: '#1001–1200' },

  // Sokeijori (早庆上理)
  keio: { theRank: '#601–800', usNewsRank: '#550', csRank: '#347 (JP #9)' },
  waseda: { theRank: '#801–1000', usNewsRank: '#578', csRank: '#327 (JP #8)' },
  tus: { theRank: '#1201–1500', usNewsRank: '#1201–1400' },
  sophia: { theRank: '#1501+' },

  // Kankandoritsu & GMARCH (关关同立・GMARCH)
  doshisha: { theRank: '#1501+' },
  ritsumeikan: { theRank: '#1501+' },
  kwansei: { theRank: '#1501+' },
  kansai: { theRank: '#1501+' },
  meiji: { theRank: '#1501+' },
  hosei: { theRank: '#1501+' },
  rikkyo: { theRank: '#1501+' },
  chuo: { theRank: '#1501+' },
  aoyama: { theRank: '#1501+' },

  // Regional National Universities (地方国立)
  kumamoto: { theRank: '#1001–1200', usNewsRank: '#951–1000' },
  nitech: { theRank: '#1201–1500' },
  kyutech: { theRank: '#1201–1500' },
  niigata: { theRank: '#1201–1500', usNewsRank: '#1001–1200' },
  shinshu: { theRank: '#1201–1500', usNewsRank: '#1001–1400' },
  nagasaki: { theRank: '#1201–1500', usNewsRank: '#1201–1500' },
  kit: { theRank: '#1501+' },
  saitama: { theRank: '#1501+' },
  shizuoka: { theRank: '#1501+', usNewsRank: '#1001–1400' },

  // Four Tech / Nittokomasen / Sankinkoryu
  kindai: { theRank: '#1201–1500', usNewsRank: '#1201–1400' },
  shibaura: { theRank: '#1501+' },
  tcu: { theRank: '#1501+' },
  dendai: { theRank: '#1501+' },
  kogakuin: { theRank: '#1501+' },
  nihon: { theRank: '#1501+' },
  toyo: { theRank: '#1501+' },
  ryukoku: { theRank: '#1501+' },

  // Ranked Graduate-Only, Medical & Specialized MEXT Universities
  'graduate-university-for-advanced-studies-sok': { csRank: '#149 (JP #2)' },
  'nara-institute-of-science-and-technology': { csRank: '#349 (JP #10)' },
  'juntendo-university': { theRank: '#501–600', usNewsRank: '#501–700' },
  'university-of-aizu': { theRank: '#601–800' },
  'okinawa-institute-of-science-and-technology': { usNewsRank: '#701–900' },
  'yokohama-city-university': { theRank: '#1001–1200' },
  'nippon-medical-school': { theRank: '#1001–1200' },
  'tokyo-medical-university': { theRank: '#1001–1200' },
  'kansai-medical-university': { theRank: '#1201–1500' },
};
