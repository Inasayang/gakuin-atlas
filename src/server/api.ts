import { createHash } from 'node:crypto';
import { gzipSync as nodeGzipSync } from 'node:zlib';
import { type Context, Hono } from 'hono';
import {
  aggregateLabStats,
  filterAndSortMajors,
  filterAndSortUniversities,
  filterProfessors,
} from '../shared/analytics';
import type { FieldCategory, NationalityCode, OwnershipType, UniversityTier } from '../shared/types';
import {
  getAllMajorsFromDb,
  getAllProfessorsFromDb,
  getAllUniversitiesFromDb,
  getOverviewStatsFromDb,
  getProfessorByIdFromDb,
  getUniversityBySlugFromDb,
} from './db';
import { annotateJapaneseBatch } from './furigana';

interface EncodedPayload {
  raw: Uint8Array<ArrayBuffer>;
  gzip: Uint8Array<ArrayBuffer>;
  etag: string;
}

const encoder = new TextEncoder();

function compressBytes(raw: Uint8Array<ArrayBuffer>): Uint8Array<ArrayBuffer> {
  if (typeof Bun !== 'undefined' && typeof Bun.gzipSync === 'function') {
    return Bun.gzipSync(raw) as Uint8Array<ArrayBuffer>;
  }
  const buf = nodeGzipSync(raw);
  const out = new Uint8Array(new ArrayBuffer(buf.byteLength));
  out.set(buf);
  return out;
}

function buildEncodedPayload(data: unknown): EncodedPayload {
  const json = JSON.stringify(data);
  const raw = encoder.encode(json) as Uint8Array<ArrayBuffer>;
  const gzip = compressBytes(raw);
  const hash = createHash('sha1').update(raw).digest('base64url').slice(0, 16);
  return { raw, gzip, etag: `"${hash}"` };
}

function acceptsGzip(c: Context): boolean {
  const enc = c.req.header('accept-encoding') || '';
  return enc.includes('gzip');
}

function sendEncoded(
  c: Context,
  payload: EncodedPayload,
  cacheControl = 'public, max-age=300, stale-while-revalidate=3600'
): Response {
  const ifNoneMatch = c.req.header('if-none-match');
  if (ifNoneMatch && ifNoneMatch === payload.etag) {
    return new Response(null, {
      status: 304,
      headers: {
        ETag: payload.etag,
        'Cache-Control': cacheControl,
        Vary: 'Accept-Encoding',
      },
    });
  }

  const useGzip = acceptsGzip(c) && payload.raw.byteLength >= 512;
  const body = useGzip ? payload.gzip : payload.raw;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl,
    ETag: payload.etag,
    Vary: 'Accept-Encoding',
  };
  if (useGzip) {
    headers['Content-Encoding'] = 'gzip';
  }
  return new Response(body, { status: 200, headers });
}

function sendDynamicJson(
  c: Context,
  data: unknown,
  cacheControl = 'public, max-age=60, stale-while-revalidate=300'
): Response {
  const raw = encoder.encode(JSON.stringify(data)) as Uint8Array<ArrayBuffer>;
  const useGzip = acceptsGzip(c) && raw.byteLength >= 1024;
  const body = useGzip ? compressBytes(raw) : raw;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl,
    Vary: 'Accept-Encoding',
  };
  if (useGzip) {
    headers['Content-Encoding'] = 'gzip';
  }
  return new Response(body, { status: 200, headers });
}

// Pre-serialized, pre-gzipped static payload cache for zero-cost hot reads
let cachedOverview: EncodedPayload | null = null;
let cachedAllUniversities: EncodedPayload | null = null;
let cachedAllMajors: EncodedPayload | null = null;
let cachedAllProfessors: EncodedPayload | null = null;
const cachedUniDetailBySlug = new Map<string, EncodedPayload>();
const cachedProfDetailById = new Map<string, EncodedPayload>();

export function warmApiCaches(): void {
  if (!cachedOverview) {
    cachedOverview = buildEncodedPayload(getOverviewStatsFromDb());
  }
  if (!cachedAllUniversities) {
    const items = filterAndSortUniversities(getAllUniversitiesFromDb(), { sortBy: 'tier' });
    cachedAllUniversities = buildEncodedPayload({ items, total: items.length });
  }
  if (!cachedAllMajors) {
    const items = filterAndSortMajors(getAllMajorsFromDb(), { sortBy: 'ratio_desc' });
    cachedAllMajors = buildEncodedPayload({ items, total: items.length });
  }
  if (!cachedAllProfessors) {
    const items = getAllProfessorsFromDb();
    cachedAllProfessors = buildEncodedPayload({ items, total: items.length });
  }
}

export const apiApp = new Hono().basePath('/api');

apiApp.get('/health', (c) => {
  const stats = getOverviewStatsFromDb();
  return c.json({
    ok: true,
    runtime: typeof Bun !== 'undefined' ? `Bun ${Bun.version}` : 'Node',
    stats,
  });
});

apiApp.get('/overview', (c) => {
  if (!cachedOverview) {
    cachedOverview = buildEncodedPayload(getOverviewStatsFromDb());
  }
  return sendEncoded(c, cachedOverview);
});

apiApp.get('/universities', (c) => {
  const search = c.req.query('search') || '';
  const tier = (c.req.query('tier') || 'all') as UniversityTier | 'all';
  const ownership = (c.req.query('ownership') || 'all') as OwnershipType | 'all';
  const region = c.req.query('region') || 'all';
  const maxRatioRaw = c.req.query('maxRatio');
  const minIntlRaw = c.req.query('minIntlPct');
  const sortBy = (c.req.query('sortBy') || 'tier') as
    | 'tier'
    | 'founded'
    | 'ratio_asc'
    | 'ratio_desc'
    | 'students_desc'
    | 'intl_desc';

  const isDefaultQuery =
    !search &&
    tier === 'all' &&
    ownership === 'all' &&
    region === 'all' &&
    !maxRatioRaw &&
    !minIntlRaw &&
    sortBy === 'tier';

  if (isDefaultQuery) {
    if (!cachedAllUniversities) {
      const items = filterAndSortUniversities(getAllUniversitiesFromDb(), { sortBy: 'tier' });
      cachedAllUniversities = buildEncodedPayload({ items, total: items.length });
    }
    return sendEncoded(c, cachedAllUniversities);
  }

  const maxRatio = maxRatioRaw ? Number(maxRatioRaw) : null;
  const minIntlPct = minIntlRaw ? Number(minIntlRaw) : null;

  const all = getAllUniversitiesFromDb();
  const items = filterAndSortUniversities(all, {
    search,
    tier,
    ownership,
    region,
    maxRatio: maxRatio !== null && !Number.isNaN(maxRatio) ? maxRatio : null,
    minIntlPct: minIntlPct !== null && !Number.isNaN(minIntlPct) ? minIntlPct : null,
    sortBy,
  });

  return sendDynamicJson(c, { items, total: items.length });
});

apiApp.get('/universities/:slug', (c) => {
  const slug = c.req.param('slug').trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return c.json({ error: 'Invalid university slug' }, 400);
  }

  let cached = cachedUniDetailBySlug.get(slug);
  if (!cached) {
    const university = getUniversityBySlugFromDb(slug);
    if (!university) {
      return c.json({ error: 'University not found' }, 404);
    }
    const majors = getAllMajorsFromDb(slug);
    const professors = getAllProfessorsFromDb(slug);
    cached = buildEncodedPayload({ university, majors, professors });
    cachedUniDetailBySlug.set(slug, cached);
  }

  return sendEncoded(c, cached);
});

apiApp.get('/majors', (c) => {
  const search = c.req.query('search') || '';
  const universitySlug = c.req.query('university') || 'all';
  const fieldCategory = (c.req.query('field') || 'all') as FieldCategory | 'all';
  const englishOnly = c.req.query('englishOnly') === 'true';
  const sortBy = (c.req.query('sortBy') || 'ratio_desc') as
    | 'ratio_desc'
    | 'ratio_asc'
    | 'headcount_desc'
    | 'intl_desc';

  const isDefaultQuery =
    !search &&
    universitySlug === 'all' &&
    fieldCategory === 'all' &&
    !englishOnly &&
    sortBy === 'ratio_desc';

  if (isDefaultQuery) {
    if (!cachedAllMajors) {
      const items = filterAndSortMajors(getAllMajorsFromDb(), { sortBy: 'ratio_desc' });
      cachedAllMajors = buildEncodedPayload({ items, total: items.length });
    }
    return sendEncoded(c, cachedAllMajors);
  }

  const all = getAllMajorsFromDb();
  const items = filterAndSortMajors(all, {
    search,
    universitySlug,
    fieldCategory,
    englishOnly,
    sortBy,
  });

  return sendDynamicJson(c, { items, total: items.length });
});

apiApp.get('/professors', (c) => {
  const search = c.req.query('search') || '';
  const universitySlug = c.req.query('university') || 'all';
  const fieldCategory = (c.req.query('field') || 'all') as FieldCategory | 'all';
  const nationalityCode = (c.req.query('nationality') || 'all') as NationalityCode | 'all';
  const englishOnly = c.req.query('englishOnly') === 'true';
  const acceptingOnly = c.req.query('acceptingOnly') === 'true';

  const isDefaultQuery =
    !search &&
    universitySlug === 'all' &&
    fieldCategory === 'all' &&
    nationalityCode === 'all' &&
    !englishOnly &&
    !acceptingOnly;

  if (isDefaultQuery) {
    if (!cachedAllProfessors) {
      const items = getAllProfessorsFromDb();
      cachedAllProfessors = buildEncodedPayload({ items, total: items.length });
    }
    return sendEncoded(c, cachedAllProfessors);
  }

  const all = getAllProfessorsFromDb();
  const items = filterProfessors(all, {
    search,
    universitySlug,
    fieldCategory,
    nationalityCode,
    englishOnly,
    acceptingOnly,
  });

  return sendDynamicJson(c, { items, total: items.length });
});

apiApp.get('/professors/:id', (c) => {
  const id = c.req.param('id').trim();
  if (!/^[a-z0-9-]+$/i.test(id)) {
    return c.json({ error: 'Invalid professor id' }, 400);
  }

  let cached = cachedProfDetailById.get(id);
  if (!cached) {
    const professor = getProfessorByIdFromDb(id);
    if (!professor) {
      return c.json({ error: 'Professor not found' }, 404);
    }
    const labStats = aggregateLabStats(professor);
    cached = buildEncodedPayload({ professor, labStats });
    cachedProfDetailById.set(id, cached);
  }

  return sendEncoded(c, cached);
});

apiApp.post('/furigana', async (c) => {
  let body: { texts?: unknown };
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: 'Invalid JSON payload' }, 400);
  }

  if (!Array.isArray(body.texts)) {
    return c.json({ error: 'texts must be an array of strings' }, 400);
  }

  const sanitized = body.texts
    .filter((v): v is string => typeof v === 'string' && v.length > 0 && v.length <= 2500)
    .slice(0, 500);

  const items = await annotateJapaneseBatch(sanitized);
  return sendDynamicJson(c, { items }, 'no-store');
});
