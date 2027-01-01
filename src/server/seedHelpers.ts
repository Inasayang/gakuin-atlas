import type { LocalizedText, NationalityCode, NationalityStat } from '../shared/types';

export const NAT_LABELS: Record<NationalityCode, LocalizedText> = {
  JP: { zh: '日本', ja: '日本', en: 'Japan' },
  CN: { zh: '中国大陆', ja: '中国', en: 'China' },
  KR: { zh: '韩国', ja: '韓国', en: 'South Korea' },
  TW: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' },
  VN: { zh: '越南', ja: 'ベトナム', en: 'Vietnam' },
  IN: { zh: '印度', ja: 'インド', en: 'India' },
  ID: { zh: '印度尼西亚', ja: 'インドネシア', en: 'Indonesia' },
  TH: { zh: '泰国', ja: 'タイ', en: 'Thailand' },
  DE: { zh: '德国', ja: 'ドイツ', en: 'Germany' },
  US: { zh: '美国', ja: 'アメリカ', en: 'United States' },
  FR: { zh: '法国', ja: 'フランス', en: 'France' },
  UK: { zh: '英国', ja: 'イギリス', en: 'United Kingdom' },
  SG: { zh: '新加坡', ja: 'シンガポール', en: 'Singapore' },
  OTHER: { zh: '其他国家/地区', ja: 'その他', en: 'Other Regions' },
};

export function makeNats(entries: [NationalityCode, number][]): NationalityStat[] {
  const total = entries.reduce((acc, [, count]) => acc + count, 0);
  return entries.map(([code, count]) => ({
    code,
    name: NAT_LABELS[code],
    count,
    percentage: total > 0 ? Math.round((count / total) * 1000) / 10 : 0,
  }));
}

export const OFFICIAL_CONTACT_NOTE = '研究室公式サイト参照 / Via Official Lab Page';

export function buildResearchmapUrl(uniNameJa: string, profNameJa: string): string {
  const cleanName = profNameJa.replace(/\s+/g, '');
  return `https://researchmap.jp/researchers?affiliation=${encodeURIComponent(uniNameJa)}&q=${encodeURIComponent(cleanName)}`;
}

export function buildKakenUrl(uniNameJa: string, profNameJa: string): string {
  return `https://kaken.nii.ac.jp/ja/search/?kw=${encodeURIComponent(`${uniNameJa} ${profNameJa}`)}`;
}

