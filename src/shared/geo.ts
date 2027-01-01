import type { LocalizedText, University, UniversityTier } from './types';

export interface LatLng {
  lat: number;
  lng: number;
}

export type MapDisplayMode = 'all' | 'university' | 'graduate';

export interface MapRegionPreset {
  id: string;
  label: LocalizedText;
  center: LatLng;
  zoom: number;
}

/**
 * Verified main-campus coordinates for all 61 Japanese universities
 * (sourced from Japanese Wikipedia / Wikidata P625 campus geocoordinates).
 */
export const UNIVERSITY_COORDS: Record<string, LatLng> = {
  // Tier 1: Former Imperial Universities (7)
  utokyo: { lat: 35.71339, lng: 139.76232 },
  kyoto: { lat: 35.02611, lng: 135.78083 },
  tohoku: { lat: 38.25417, lng: 140.87361 },
  kyushu: { lat: 33.59572, lng: 130.21778 },
  hokkaido: { lat: 43.07472, lng: 141.34083 },
  osaka: { lat: 34.81917, lng: 135.52667 },
  nagoya: { lat: 35.1525, lng: 136.96861 },

  // Tier 2: Top National & Public (13)
  sciencetokyo: { lat: 35.605, lng: 139.68389 },
  hitotsubashi: { lat: 35.69374, lng: 139.44509 },
  kobe: { lat: 34.72636, lng: 135.23539 },
  tsukuba: { lat: 36.11139, lng: 140.10389 },
  ynu: { lat: 35.474, lng: 139.59 },
  chiba: { lat: 35.63111, lng: 140.09664 },
  tmu: { lat: 35.61667, lng: 139.37722 },
  omu: { lat: 34.54715, lng: 135.50687 },
  hiroshima: { lat: 34.38222, lng: 132.45806 },
  kanazawa: { lat: 36.54641, lng: 136.70875 },
  okayama: { lat: 34.68877, lng: 133.91961 },
  tuat: { lat: 35.68399, lng: 139.47865 },
  uec: { lat: 35.65608, lng: 139.54406 },

  // Tier 3: Sokeijori (4)
  waseda: { lat: 35.7092, lng: 139.71933 },
  keio: { lat: 35.64917, lng: 139.74278 },
  sophia: { lat: 35.68333, lng: 139.7325 },
  tus: { lat: 35.69939, lng: 139.74139 },

  // Tier 4: Kankandoritsu (4)
  doshisha: { lat: 35.02974, lng: 135.76073 },
  ritsumeikan: { lat: 35.03258, lng: 135.72404 },
  kwansei: { lat: 34.76794, lng: 135.34656 },
  kansai: { lat: 34.77033, lng: 135.50819 },

  // Tier 5: MARCH (5)
  meiji: { lat: 35.69747, lng: 139.76159 },
  aoyama: { lat: 35.66036, lng: 139.70958 },
  rikkyo: { lat: 35.7305, lng: 139.70394 },
  chuo: { lat: 35.70814, lng: 139.74897 },
  hosei: { lat: 35.69556, lng: 139.74139 },

  // Tier 6: 5S & Regional National (10)
  nitech: { lat: 35.15643, lng: 136.92478 },
  kit: { lat: 35.04978, lng: 135.77946 },
  kyutech: { lat: 33.89414, lng: 130.83928 },
  saitama: { lat: 35.86419, lng: 139.60803 },
  niigata: { lat: 37.86747, lng: 138.9415 },
  shizuoka: { lat: 34.96417, lng: 138.43194 },
  shinshu: { lat: 36.25006, lng: 137.97894 },
  shiga: { lat: 35.27797, lng: 136.24697 },
  kumamoto: { lat: 32.81339, lng: 130.72806 },
  nagasaki: { lat: 32.78575, lng: 129.86644 },

  // Tier 7: Seiseimeigaku & 4-Tech (10)
  seikei: { lat: 35.71123, lng: 139.57315 },
  seijo: { lat: 35.64223, lng: 139.60097 },
  meijigakuin: { lat: 35.6377, lng: 139.7311 },
  dokkyo: { lat: 35.83986, lng: 139.79437 },
  kokugakuin: { lat: 35.65564, lng: 139.71164 },
  musashi: { lat: 35.73694, lng: 139.66778 },
  shibaura: { lat: 35.66028, lng: 139.79444 },
  tcu: { lat: 35.59889, lng: 139.65134 },
  dendai: { lat: 35.74842, lng: 139.80625 },
  kogakuin: { lat: 35.69066, lng: 139.69543 },

  // Tier 8: Nittokomasen & Sankinkoryu (8)
  nihon: { lat: 35.691, lng: 139.73761 },
  toyo: { lat: 35.72358, lng: 139.74967 },
  komazawa: { lat: 35.62889, lng: 139.65808 },
  senshu: { lat: 35.69683, lng: 139.75383 },
  kyotosangyo: { lat: 35.07028, lng: 135.75833 },
  kindai: { lat: 34.65139, lng: 135.58673 },
  konan: { lat: 34.72972, lng: 135.26797 },
  ryukoku: { lat: 34.96429, lng: 135.76724 },
};

export const JAPAN_DEFAULT_CENTER: LatLng = { lat: 36.45, lng: 137.85 };
export const JAPAN_DEFAULT_ZOOM = 5.4;

export const MAP_REGION_PRESETS: MapRegionPreset[] = [
  {
    id: 'all',
    label: { zh: '全日本', ja: '全国', en: 'All Japan' },
    center: JAPAN_DEFAULT_CENTER,
    zoom: JAPAN_DEFAULT_ZOOM,
  },
  {
    id: 'Kanto',
    label: { zh: '东京圈・关东', ja: '首都圏・関東', en: 'Tokyo / Kanto' },
    center: { lat: 35.685, lng: 139.71 },
    zoom: 11,
  },
  {
    id: 'Kansai',
    label: { zh: '京阪神・关西', ja: '京阪神・関西', en: 'Kansai' },
    center: { lat: 34.86, lng: 135.58 },
    zoom: 10,
  },
  {
    id: 'Chubu',
    label: { zh: '中部・北陆', ja: '中部・北陸', en: 'Chubu' },
    center: { lat: 35.85, lng: 137.55 },
    zoom: 7.4,
  },
  {
    id: 'Kyushu',
    label: { zh: '九州・冲绳', ja: '九州・沖縄', en: 'Kyushu & Okinawa' },
    center: { lat: 32.85, lng: 130.45 },
    zoom: 7.2,
  },
  {
    id: 'Tohoku',
    label: { zh: '东北', ja: '東北', en: 'Tohoku' },
    center: { lat: 38.254, lng: 140.874 },
    zoom: 7.8,
  },
  {
    id: 'Chugoku',
    label: { zh: '中国地方', ja: '中国地方', en: 'Chugoku' },
    center: { lat: 34.53, lng: 133.2 },
    zoom: 8.2,
  },
  {
    id: 'Shikoku',
    label: { zh: '四国', ja: '四国', en: 'Shikoku' },
    center: { lat: 33.75, lng: 133.55 },
    zoom: 8.4,
  },
  {
    id: 'Hokkaido',
    label: { zh: '北海道', ja: '北海道', en: 'Hokkaido' },
    center: { lat: 43.075, lng: 141.341 },
    zoom: 7.5,
  },
];

// Flat solid editorial colors (strictly zero purple hues, zero gradients)
export const TIER_MARKER_COLORS: Record<UniversityTier, { light: string; dark: string }> = {
  teidai: { light: '#B83B2A', dark: '#F26B58' },
  top_national: { light: '#1B3B5A', dark: '#5B9BD5' },
  sokeijori: { light: '#B45309', dark: '#F59E0B' },
  kankandoritsu: { light: '#0F766E', dark: '#2DD4BF' },
  march: { light: '#1D4ED8', dark: '#60A5FA' },
  regional_national: { light: '#3F6212', dark: '#A3E635' },
  seiseimeigaku: { light: '#9A3412', dark: '#FB923C' },
  nittokomasen: { light: '#475569', dark: '#94A3B8' },
  national_other: { light: '#0369A1', dark: '#38BDF8' },
  public_uni: { light: '#15803D', dark: '#4ADE80' },
  private_uni: { light: '#64748B', dark: '#CBD5E1' },
};

export function getUniversityCoords(slug: string): LatLng {
  return UNIVERSITY_COORDS[slug] ?? JAPAN_DEFAULT_CENTER;
}

export function getTierMarkerColor(tier: UniversityTier, isDark: boolean): string {
  const palette = TIER_MARKER_COLORS[tier];
  return isDark ? palette.dark : palette.light;
}

export function getBeaconScale(totalGradStudents: number): 'lg' | 'md' | 'sm' {
  if (totalGradStudents >= 4500) return 'lg';
  if (totalGradStudents >= 1400) return 'md';
  return 'sm';
}

export function sortUniversitiesByLatitudeDesc(list: University[]): University[] {
  return [...list].sort((a, b) => {
    const latA = a.lat ?? getUniversityCoords(a.slug).lat;
    const latB = b.lat ?? getUniversityCoords(b.slug).lat;
    return latB - latA;
  });
}

export function formatCoordPair(lat: number, lng: number): string {
  return `${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`;
}
