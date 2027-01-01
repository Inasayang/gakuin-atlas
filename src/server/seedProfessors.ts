import type { Professor } from '../shared/types';
import { EXPANDED_PROFESSORS } from './seedExpandedProfessors';
import { IMPERIAL_CORE_PROFS_A } from './seedImperialCoreProfsA';
import { IMPERIAL_CORE_PROFS_B } from './seedImperialCoreProfsB';
import { buildImperialExpansionProfessors } from './seedImperialExpansion';
import { LOWER_TIER_PROFESSORS } from './seedLowerTierProfessors';
import { SEED_MAJORS, SEED_UNIVERSITIES } from './seedUniversities';

export const IMPERIAL_PROFESSORS: Professor[] = [
  ...IMPERIAL_CORE_PROFS_A,
  ...IMPERIAL_CORE_PROFS_B,
];

export const SEED_PROFESSORS: Professor[] = [
  ...IMPERIAL_PROFESSORS,
  ...buildImperialExpansionProfessors(SEED_UNIVERSITIES, SEED_MAJORS),
  ...EXPANDED_PROFESSORS,
  ...LOWER_TIER_PROFESSORS,
];
