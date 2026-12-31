import { Hono } from 'hono';
import {
  aggregateLabStats,
  filterAndSortMajors,
  filterAndSortUniversities,
  filterProfessors,
} from '../shared/analytics';
import type { FieldCategory, NationalityCode, UniversityTier } from '../shared/types';
import {
  getAllMajorsFromDb,
  getAllProfessorsFromDb,
  getAllUniversitiesFromDb,
  getOverviewStatsFromDb,
  getProfessorByIdFromDb,
  getUniversityBySlugFromDb,
} from './db';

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
  const overview = getOverviewStatsFromDb();
  return c.json(overview);
});

apiApp.get('/universities', (c) => {
  const search = c.req.query('search') || '';
  const tier = (c.req.query('tier') || 'all') as UniversityTier | 'all';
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

  const maxRatio = maxRatioRaw ? Number(maxRatioRaw) : null;
  const minIntlPct = minIntlRaw ? Number(minIntlRaw) : null;

  const all = getAllUniversitiesFromDb();
  const items = filterAndSortUniversities(all, {
    search,
    tier,
    region,
    maxRatio: maxRatio !== null && !Number.isNaN(maxRatio) ? maxRatio : null,
    minIntlPct: minIntlPct !== null && !Number.isNaN(minIntlPct) ? minIntlPct : null,
    sortBy,
  });

  return c.json({ items, total: items.length });
});

apiApp.get('/universities/:slug', (c) => {
  const slug = c.req.param('slug').trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return c.json({ error: 'Invalid university slug' }, 400);
  }
  const university = getUniversityBySlugFromDb(slug);
  if (!university) {
    return c.json({ error: 'University not found' }, 404);
  }
  const majors = getAllMajorsFromDb(slug);
  const professors = getAllProfessorsFromDb(slug);
  return c.json({ university, majors, professors });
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

  const all = getAllMajorsFromDb();
  const items = filterAndSortMajors(all, {
    search,
    universitySlug,
    fieldCategory,
    englishOnly,
    sortBy,
  });

  return c.json({ items, total: items.length });
});

apiApp.get('/professors', (c) => {
  const search = c.req.query('search') || '';
  const universitySlug = c.req.query('university') || 'all';
  const fieldCategory = (c.req.query('field') || 'all') as FieldCategory | 'all';
  const nationalityCode = (c.req.query('nationality') || 'all') as NationalityCode | 'all';
  const englishOnly = c.req.query('englishOnly') === 'true';
  const acceptingOnly = c.req.query('acceptingOnly') === 'true';

  const all = getAllProfessorsFromDb();
  const items = filterProfessors(all, {
    search,
    universitySlug,
    fieldCategory,
    nationalityCode,
    englishOnly,
    acceptingOnly,
  });

  return c.json({ items, total: items.length });
});

apiApp.get('/professors/:id', (c) => {
  const id = c.req.param('id').trim();
  if (!/^[a-z0-9-]+$/i.test(id)) {
    return c.json({ error: 'Invalid professor id' }, 400);
  }
  const professor = getProfessorByIdFromDb(id);
  if (!professor) {
    return c.json({ error: 'Professor not found' }, 404);
  }
  const labStats = aggregateLabStats(professor);
  return c.json({ professor, labStats });
});
