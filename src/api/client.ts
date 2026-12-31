import type {
  Major,
  OverviewStats,
  Professor,
  University,
  UniversityDetailResponse,
} from '../shared/types';

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }
  return (await res.json()) as T;
}

export async function fetchOverview(): Promise<OverviewStats> {
  return fetchJson<OverviewStats>('/api/overview');
}

export async function fetchUniversities(params?: {
  search?: string;
  tier?: string;
  region?: string;
  maxRatio?: number | null;
  sortBy?: string;
}): Promise<University[]> {
  const qs = new URLSearchParams();
  if (params?.search) qs.set('search', params.search);
  if (params?.tier && params.tier !== 'all') qs.set('tier', params.tier);
  if (params?.region && params.region !== 'all') qs.set('region', params.region);
  if (params?.maxRatio) qs.set('maxRatio', String(params.maxRatio));
  if (params?.sortBy) qs.set('sortBy', params.sortBy);
  const query = qs.toString();
  const data = await fetchJson<{ items: University[] }>(`/api/universities${query ? `?${query}` : ''}`);
  return data.items;
}

export async function fetchUniversityDetail(slug: string): Promise<UniversityDetailResponse> {
  return fetchJson<UniversityDetailResponse>(`/api/universities/${encodeURIComponent(slug)}`);
}

export async function fetchMajors(params?: {
  search?: string;
  university?: string;
  field?: string;
  englishOnly?: boolean;
  sortBy?: string;
}): Promise<Major[]> {
  const qs = new URLSearchParams();
  if (params?.search) qs.set('search', params.search);
  if (params?.university && params.university !== 'all') qs.set('university', params.university);
  if (params?.field && params.field !== 'all') qs.set('field', params.field);
  if (params?.englishOnly) qs.set('englishOnly', 'true');
  if (params?.sortBy) qs.set('sortBy', params.sortBy);
  const query = qs.toString();
  const data = await fetchJson<{ items: Major[] }>(`/api/majors${query ? `?${query}` : ''}`);
  return data.items;
}

export async function fetchProfessors(params?: {
  search?: string;
  university?: string;
  field?: string;
  nationality?: string;
  englishOnly?: boolean;
  acceptingOnly?: boolean;
}): Promise<Professor[]> {
  const qs = new URLSearchParams();
  if (params?.search) qs.set('search', params.search);
  if (params?.university && params.university !== 'all') qs.set('university', params.university);
  if (params?.field && params.field !== 'all') qs.set('field', params.field);
  if (params?.nationality && params.nationality !== 'all') qs.set('nationality', params.nationality);
  if (params?.englishOnly) qs.set('englishOnly', 'true');
  if (params?.acceptingOnly) qs.set('acceptingOnly', 'true');
  const query = qs.toString();
  const data = await fetchJson<{ items: Professor[] }>(`/api/professors${query ? `?${query}` : ''}`);
  return data.items;
}
