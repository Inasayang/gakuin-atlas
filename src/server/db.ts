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
const SEED_VERSION = 'v7-official-scale-imperial-expansion';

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
    CREATE INDEX IF NOT EXISTS idx_profs_uni ON professors(university_slug);
    CREATE INDEX IF NOT EXISTS idx_teams_prof ON sub_teams(professor_id);
    CREATE INDEX IF NOT EXISTS idx_members_team ON lab_members(sub_team_id);
  `);
}

function seedIfNeeded(db: Database): void {
  const versionRow = db
    .query("SELECT value FROM meta WHERE key = 'seed_version'")
    .get() as { value: string } | null;
  const row = db.query('SELECT COUNT(*) as cnt FROM universities').get() as { cnt: number };
  if (versionRow?.value === SEED_VERSION && row && row.cnt >= SEED_UNIVERSITIES.length) {
    return;
  }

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

export function getAllUniversitiesFromDb(): University[] {
  const db = getDatabase();
  const rows = db
    .query(`
      SELECT u.payload,
        (SELECT COUNT(*) FROM majors m WHERE m.university_id = u.id) as major_count,
        (SELECT COUNT(*) FROM professors p WHERE p.university_id = u.id) as prof_count
      FROM universities u
      ORDER BY u.founded_year ASC
    `)
    .all() as { payload: string; major_count: number; prof_count: number }[];

  return rows.map((r) => ({
    ...(JSON.parse(r.payload) as University),
    majorCount: r.major_count,
    professorCount: r.prof_count,
  }));
}

export function getUniversityBySlugFromDb(slug: string): University | null {
  const db = getDatabase();
  const row = db
    .query(`
      SELECT u.payload,
        (SELECT COUNT(*) FROM majors m WHERE m.university_id = u.id) as major_count,
        (SELECT COUNT(*) FROM professors p WHERE p.university_id = u.id) as prof_count
      FROM universities u
      WHERE u.slug = ?
    `)
    .get(slug) as { payload: string; major_count: number; prof_count: number } | null;

  if (!row) return null;
  return {
    ...(JSON.parse(row.payload) as University),
    majorCount: row.major_count,
    professorCount: row.prof_count,
  };
}

export function getAllMajorsFromDb(universitySlug?: string): Major[] {
  const db = getDatabase();
  const rows = universitySlug
    ? (db
        .query('SELECT payload FROM majors WHERE university_slug = ? ORDER BY acceptance_ratio DESC')
        .all(universitySlug) as { payload: string }[])
    : (db
        .query('SELECT payload FROM majors ORDER BY acceptance_ratio DESC')
        .all() as { payload: string }[]);

  return rows.map((r) => JSON.parse(r.payload) as Major);
}

function hydrateProfessors(profRows: { id: string; payload: string }[]): Professor[] {
  if (profRows.length === 0) return [];
  const db = getDatabase();

  const teamRows = db
    .query('SELECT id, professor_id, payload FROM sub_teams ORDER BY sort_order ASC')
    .all() as { id: string; professor_id: string; payload: string }[];

  const memberRows = db
    .query('SELECT sub_team_id, payload FROM lab_members ORDER BY sort_order ASC')
    .all() as { sub_team_id: string; payload: string }[];

  const membersByTeam = new Map<string, LabMember[]>();
  for (const mr of memberRows) {
    const arr = membersByTeam.get(mr.sub_team_id) || [];
    arr.push(JSON.parse(mr.payload) as LabMember);
    membersByTeam.set(mr.sub_team_id, arr);
  }

  const teamsByProf = new Map<string, ResearchSubTeam[]>();
  for (const tr of teamRows) {
    const base = JSON.parse(tr.payload) as Omit<ResearchSubTeam, 'members'>;
    const team: ResearchSubTeam = {
      ...base,
      members: membersByTeam.get(tr.id) || [],
    };
    const arr = teamsByProf.get(tr.professor_id) || [];
    arr.push(team);
    teamsByProf.set(tr.professor_id, arr);
  }

  return profRows.map((pr) => {
    const base = JSON.parse(pr.payload) as Omit<Professor, 'subTeams'>;
    return {
      ...base,
      subTeams: teamsByProf.get(pr.id) || [],
    };
  });
}

export function getAllProfessorsFromDb(universitySlug?: string): Professor[] {
  const db = getDatabase();
  const rows = universitySlug
    ? (db
        .query('SELECT id, payload FROM professors WHERE university_slug = ?')
        .all(universitySlug) as { id: string; payload: string }[])
    : (db.query('SELECT id, payload FROM professors').all() as { id: string; payload: string }[]);
  return hydrateProfessors(rows);
}

export function getProfessorByIdFromDb(id: string): Professor | null {
  const db = getDatabase();
  const row = db
    .query('SELECT id, payload FROM professors WHERE id = ?')
    .get(id) as { id: string; payload: string } | null;
  if (!row) return null;
  return hydrateProfessors([row])[0] || null;
}

export function getOverviewStatsFromDb(): OverviewStats {
  const db = getDatabase();
  const uniStats = db
    .query(`
      SELECT
        COUNT(*) as universityCount,
        SUM(total_grad_students) as totalGradStudents,
        AVG(acceptance_ratio) as avgRatio,
        AVG(international_ratio_pct) as avgIntl
      FROM universities
    `)
    .get() as {
    universityCount: number;
    totalGradStudents: number;
    avgRatio: number;
    avgIntl: number;
  };

  const majorCount = (db.query('SELECT COUNT(*) as c FROM majors').get() as { c: number }).c;
  const professorCount = (db.query('SELECT COUNT(*) as c FROM professors').get() as { c: number }).c;
  const subTeamCount = (db.query('SELECT COUNT(*) as c FROM sub_teams').get() as { c: number }).c;
  const memberCount = (db.query('SELECT COUNT(*) as c FROM lab_members').get() as { c: number }).c;

  return {
    universityCount: uniStats.universityCount,
    majorCount,
    professorCount,
    subTeamCount,
    memberCount,
    totalGradStudents: uniStats.totalGradStudents,
    averageAcceptanceRatio: Math.round(uniStats.avgRatio * 100) / 100,
    averageInternationalPct: Math.round(uniStats.avgIntl * 10) / 10,
  };
}
