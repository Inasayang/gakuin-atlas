import { Database } from 'bun:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import type {
  LabMember,
  Major,
  OverviewStats,
  Professor,
  ResearchSubTeam,
  University,
} from '../shared/types';
import { SEED_PROFESSORS } from './seedProfessors';
import { SEED_MAJORS, SEED_UNIVERSITIES } from './seedUniversities';

let dbInstance: Database | null = null;
const SEED_VERSION = 'v17-the-usnews-csrankings-added';

function ensureSchema(db: Database): void {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS universities (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      short_code TEXT NOT NULL,
      founded_year INTEGER NOT NULL,
      region_en TEXT NOT NULL,
      acceptance_ratio REAL NOT NULL,
      total_grad_students INTEGER NOT NULL,
      international_ratio_pct REAL NOT NULL,
      payload TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS majors (
      id TEXT PRIMARY KEY,
      university_id TEXT NOT NULL,
      university_slug TEXT NOT NULL,
      field_category TEXT NOT NULL,
      acceptance_ratio REAL NOT NULL,
      headcount INTEGER NOT NULL,
      english_program INTEGER NOT NULL,
      payload TEXT NOT NULL,
      FOREIGN KEY (university_id) REFERENCES universities(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS professors (
      id TEXT PRIMARY KEY,
      university_id TEXT NOT NULL,
      university_slug TEXT NOT NULL,
      major_id TEXT NOT NULL,
      field_category TEXT NOT NULL,
      english_supervision INTEGER NOT NULL,
      accepting_master INTEGER NOT NULL,
      accepting_phd INTEGER NOT NULL,
      payload TEXT NOT NULL,
      FOREIGN KEY (university_id) REFERENCES universities(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS sub_teams (
      id TEXT PRIMARY KEY,
      professor_id TEXT NOT NULL,
      sort_order INTEGER NOT NULL,
      payload TEXT NOT NULL,
      FOREIGN KEY (professor_id) REFERENCES professors(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS lab_members (
      id TEXT PRIMARY KEY,
      sub_team_id TEXT NOT NULL,
      professor_id TEXT NOT NULL,
      nationality_code TEXT NOT NULL,
      birth_year INTEGER NOT NULL,
      role TEXT NOT NULL,
      sort_order INTEGER NOT NULL,
      payload TEXT NOT NULL,
      FOREIGN KEY (sub_team_id) REFERENCES sub_teams(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_majors_uni ON majors(university_slug);
    CREATE INDEX IF NOT EXISTS idx_majors_uni_id ON majors(university_id);
    CREATE INDEX IF NOT EXISTS idx_profs_uni ON professors(university_slug);
    CREATE INDEX IF NOT EXISTS idx_profs_uni_id ON professors(university_id);
    CREATE INDEX IF NOT EXISTS idx_teams_prof ON sub_teams(professor_id);
    CREATE INDEX IF NOT EXISTS idx_members_team ON lab_members(sub_team_id);
  `);
}

interface DataSnapshot {
  universities: University[];
  universitiesBySlug: Map<string, University>;
  majors: Major[];
  majorsBySlug: Map<string, Major[]>;
  professors: Professor[];
  professorsBySlug: Map<string, Professor[]>;
  professorsById: Map<string, Professor>;
  overview: OverviewStats;
}

let snapshotCache: DataSnapshot | null = null;

function seedIfNeeded(db: Database): void {
  const versionRow = db
    .query("SELECT value FROM meta WHERE key = 'seed_version'")
    .get() as { value: string } | null;
  const row = db.query('SELECT COUNT(*) as cnt FROM universities').get() as { cnt: number };
  if (versionRow?.value === SEED_VERSION && row && row.cnt >= SEED_UNIVERSITIES.length) {
    return;
  }

  snapshotCache = null;

  const clearAndSeed = db.transaction(() => {
    db.exec('DELETE FROM lab_members; DELETE FROM sub_teams; DELETE FROM professors; DELETE FROM majors; DELETE FROM universities;');
    db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('seed_version', ?)").run(SEED_VERSION);

    const insertUni = db.prepare(`
      INSERT INTO universities (id, slug, short_code, founded_year, region_en, acceptance_ratio, total_grad_students, international_ratio_pct, payload)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const u of SEED_UNIVERSITIES) {
      insertUni.run(
        u.id,
        u.slug,
        u.shortCode,
        u.foundedYear,
        u.region.en,
        u.acceptanceRatio,
        u.totalGradStudents,
        u.internationalRatioPct,
        JSON.stringify(u)
      );
    }

    const insertMajor = db.prepare(`
      INSERT INTO majors (id, university_id, university_slug, field_category, acceptance_ratio, headcount, english_program, payload)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const m of SEED_MAJORS) {
      insertMajor.run(
        m.id,
        m.universityId,
        m.universitySlug,
        m.fieldCategory,
        m.acceptanceRatio,
        m.headcount,
        m.englishProgram ? 1 : 0,
        JSON.stringify(m)
      );
    }

    const insertProf = db.prepare(`
      INSERT INTO professors (id, university_id, university_slug, major_id, field_category, english_supervision, accepting_master, accepting_phd, payload)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertTeam = db.prepare(`
      INSERT INTO sub_teams (id, professor_id, sort_order, payload)
      VALUES (?, ?, ?, ?)
    `);

    const insertMember = db.prepare(`
      INSERT INTO lab_members (id, sub_team_id, professor_id, nationality_code, birth_year, role, sort_order, payload)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of SEED_PROFESSORS) {
      const { subTeams, ...profBase } = p;
      insertProf.run(
        p.id,
        p.universityId,
        p.universitySlug,
        p.majorId,
        p.fieldCategory,
        p.englishSupervision ? 1 : 0,
        p.acceptingMaster ? 1 : 0,
        p.acceptingPhd ? 1 : 0,
        JSON.stringify(profBase)
      );

      subTeams.forEach((team, tIdx) => {
        const { members, ...teamBase } = team;
        insertTeam.run(team.id, p.id, tIdx, JSON.stringify(teamBase));

        members.forEach((member, mIdx) => {
          insertMember.run(
            member.id,
            team.id,
            p.id,
            member.nationalityCode,
            member.birthYear,
            member.role,
            mIdx,
            JSON.stringify(member)
          );
        });
      });
    }
  });

  clearAndSeed();
}

export function getDatabase(): Database {
  if (dbInstance) return dbInstance;

  const dataDir = path.resolve(process.cwd(), '.data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const dbPath = path.join(dataDir, 'teidai_atlas.sqlite');
  const db = new Database(dbPath, { create: true });
  ensureSchema(db);
  seedIfNeeded(db);
  dbInstance = db;
  return db;
}

function loadSnapshotFromDb(): DataSnapshot {
  const db = getDatabase();

  // Single O(N) GROUP BY join instead of O(N^2) correlated subqueries
  const uniRows = db
    .query(`
      SELECT
        u.payload,
        COALESCE(mc.cnt, 0) AS major_count,
        COALESCE(pc.cnt, 0) AS prof_count
      FROM universities u
      LEFT JOIN (SELECT university_id, COUNT(*) AS cnt FROM majors GROUP BY university_id) mc
        ON mc.university_id = u.id
      LEFT JOIN (SELECT university_id, COUNT(*) AS cnt FROM professors GROUP BY university_id) pc
        ON pc.university_id = u.id
      ORDER BY u.founded_year ASC
    `)
    .all() as { payload: string; major_count: number; prof_count: number }[];

  const universities: University[] = new Array(uniRows.length);
  const universitiesBySlug = new Map<string, University>();
  let totalGradStudents = 0;
  let ratioSum = 0;
  let intlSum = 0;

  for (let i = 0; i < uniRows.length; i++) {
    const r = uniRows[i];
    const uni: University = {
      ...(JSON.parse(r.payload) as University),
      majorCount: r.major_count,
      professorCount: r.prof_count,
    };
    universities[i] = uni;
    universitiesBySlug.set(uni.slug, uni);
    totalGradStudents += uni.totalGradStudents;
    ratioSum += uni.acceptanceRatio;
    intlSum += uni.internationalRatioPct;
  }

  const majorRows = db
    .query('SELECT payload FROM majors ORDER BY acceptance_ratio DESC')
    .all() as { payload: string }[];

  const majors: Major[] = new Array(majorRows.length);
  const majorsBySlug = new Map<string, Major[]>();

  for (let i = 0; i < majorRows.length; i++) {
    const m = JSON.parse(majorRows[i].payload) as Major;
    majors[i] = m;
    let bucket = majorsBySlug.get(m.universitySlug);
    if (!bucket) {
      bucket = [];
      majorsBySlug.set(m.universitySlug, bucket);
    }
    bucket.push(m);
  }

  const profRows = db
    .query('SELECT id, payload FROM professors')
    .all() as { id: string; payload: string }[];
  const teamRows = db
    .query('SELECT id, professor_id, payload FROM sub_teams ORDER BY sort_order ASC')
    .all() as { id: string; professor_id: string; payload: string }[];
  const memberRows = db
    .query('SELECT sub_team_id, payload FROM lab_members ORDER BY sort_order ASC')
    .all() as { sub_team_id: string; payload: string }[];

  const membersByTeam = new Map<string, LabMember[]>();
  for (let i = 0; i < memberRows.length; i++) {
    const mr = memberRows[i];
    let arr = membersByTeam.get(mr.sub_team_id);
    if (!arr) {
      arr = [];
      membersByTeam.set(mr.sub_team_id, arr);
    }
    arr.push(JSON.parse(mr.payload) as LabMember);
  }

  const teamsByProf = new Map<string, ResearchSubTeam[]>();
  for (let i = 0; i < teamRows.length; i++) {
    const tr = teamRows[i];
    const base = JSON.parse(tr.payload) as Omit<ResearchSubTeam, 'members'>;
    const team: ResearchSubTeam = {
      ...base,
      members: membersByTeam.get(tr.id) || [],
    };
    let arr = teamsByProf.get(tr.professor_id);
    if (!arr) {
      arr = [];
      teamsByProf.set(tr.professor_id, arr);
    }
    arr.push(team);
  }

  const professors: Professor[] = new Array(profRows.length);
  const professorsBySlug = new Map<string, Professor[]>();
  const professorsById = new Map<string, Professor>();

  for (let i = 0; i < profRows.length; i++) {
    const pr = profRows[i];
    const base = JSON.parse(pr.payload) as Omit<Professor, 'subTeams'>;
    const prof: Professor = {
      ...base,
      subTeams: teamsByProf.get(pr.id) || [],
    };
    professors[i] = prof;
    professorsById.set(prof.id, prof);
    let bucket = professorsBySlug.get(prof.universitySlug);
    if (!bucket) {
      bucket = [];
      professorsBySlug.set(prof.universitySlug, bucket);
    }
    bucket.push(prof);
  }

  const uniCount = universities.length;
  const overview: OverviewStats = {
    universityCount: uniCount,
    majorCount: majors.length,
    professorCount: professors.length,
    subTeamCount: teamRows.length,
    memberCount: memberRows.length,
    totalGradStudents,
    averageAcceptanceRatio: uniCount > 0 ? Math.round((ratioSum / uniCount) * 100) / 100 : 0,
    averageInternationalPct: uniCount > 0 ? Math.round((intlSum / uniCount) * 10) / 10 : 0,
  };

  return {
    universities,
    universitiesBySlug,
    majors,
    majorsBySlug,
    professors,
    professorsBySlug,
    professorsById,
    overview,
  };
}

export function getSnapshot(): DataSnapshot {
  if (!snapshotCache) {
    snapshotCache = loadSnapshotFromDb();
  }
  return snapshotCache;
}

export function warmDatabaseSnapshot(): DataSnapshot {
  return getSnapshot();
}

export function getAllUniversitiesFromDb(): University[] {
  return getSnapshot().universities;
}

export function getUniversityBySlugFromDb(slug: string): University | null {
  return getSnapshot().universitiesBySlug.get(slug) ?? null;
}

export function getAllMajorsFromDb(universitySlug?: string): Major[] {
  const snap = getSnapshot();
  if (universitySlug) {
    return snap.majorsBySlug.get(universitySlug) ?? [];
  }
  return snap.majors;
}

export function getAllProfessorsFromDb(universitySlug?: string): Professor[] {
  const snap = getSnapshot();
  if (universitySlug) {
    return snap.professorsBySlug.get(universitySlug) ?? [];
  }
  return snap.professors;
}

export function getProfessorByIdFromDb(id: string): Professor | null {
  return getSnapshot().professorsById.get(id) ?? null;
}

export function getOverviewStatsFromDb(): OverviewStats {
  return getSnapshot().overview;
}

