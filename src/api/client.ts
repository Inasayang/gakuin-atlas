import type {
  FuriganaSegment,
  Major,
  OverviewStats,
  Professor,
  University,
  UniversityDetailResponse,
} from '../shared/types';

// In-memory client response & in-flight deduplication caches
const responseCache = new Map<string, unknown>();
const inflightRequests = new Map<string, Promise<unknown>>();

async function fetchJsonCached<T>(url: string): Promise<T> {
  if (responseCache.has(url)) {
    return responseCache.get(url) as T;
  }

  const inflight = inflightRequests.get(url);
  if (inflight) {
    return inflight as Promise<T>;
  }

  const promise = fetch(url, {
    headers: { Accept: 'application/json' },
  })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`API error ${res.status}: ${res.statusText}`);
      }
      const data = (await res.json()) as T;
      responseCache.set(url, data);
      return data;
    })
    .finally(() => {
      inflightRequests.delete(url);
    });

  inflightRequests.set(url, promise);
  return promise;
}

export function clearApiCache(): void {
  responseCache.clear();
}

export async function fetchOverview(): Promise<OverviewStats> {
  return fetchJsonCached<OverviewStats>('/api/overview');
}

export async function fetchUniversities(params?: {
  search?: string;
  tier?: string;
  ownership?: string;
  region?: string;
  maxRatio?: number | null;
  sortBy?: string;
}): Promise<University[]> {
  const qs = new URLSearchParams();
  if (params?.search) qs.set('search', params.search);
  if (params?.tier && params.tier !== 'all') qs.set('tier', params.tier);
  if (params?.ownership && params.ownership !== 'all') qs.set('ownership', params.ownership);
  if (params?.region && params.region !== 'all') qs.set('region', params.region);
  if (params?.maxRatio) qs.set('maxRatio', String(params.maxRatio));
  if (params?.sortBy && params.sortBy !== 'tier') qs.set('sortBy', params.sortBy);
  const query = qs.toString();
  const data = await fetchJsonCached<{ items: University[] }>(
    `/api/universities${query ? `?${query}` : ''}`
  );
  return data.items;
}

export async function fetchUniversityDetail(slug: string): Promise<UniversityDetailResponse> {
  return fetchJsonCached<UniversityDetailResponse>(
    `/api/universities/${encodeURIComponent(slug)}`
  );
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
  if (params?.sortBy && params.sortBy !== 'ratio_desc') qs.set('sortBy', params.sortBy);
  const query = qs.toString();
  const data = await fetchJsonCached<{ items: Major[] }>(
    `/api/majors${query ? `?${query}` : ''}`
  );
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
  const data = await fetchJsonCached<{ items: Professor[] }>(
    `/api/professors${query ? `?${query}` : ''}`
  );
  return data.items;
}

export async function fetchFuriganaBatch(
  texts: string[]
): Promise<Record<string, FuriganaSegment[]>> {
  if (texts.length === 0) return {};
  const res = await fetch('/api/furigana', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ texts }),
  });
  if (!res.ok) {
    throw new Error(`Furigana API error ${res.status}`);
  }
  const data = (await res.json()) as { items: Record<string, FuriganaSegment[]> };
  return data.items ?? {};
}
