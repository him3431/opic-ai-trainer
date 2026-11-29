import type {
  PhrasalVerb,
  Question,
  SeedTopicsData,
  SkeletonPatternTemplate,
  Topic,
} from '../types/opic';
import rawPhrasalVerbs from './seedPhrasalVerbs.json';
import rawSkeletonTemplates from './seedSkeletonTemplates.json';
import rawTopicsData from './seedTopics.json';

const typedTopicsData = rawTopicsData as SeedTopicsData;

export const UNIVERSAL_FILLERS: readonly string[] =
  typedTopicsData.universalFillers;

export const SEED_TOPICS: readonly Topic[] = typedTopicsData.topics;

export const SEED_QUESTIONS: readonly Question[] = typedTopicsData.questions;

export const SEED_PHRASAL_VERBS: readonly PhrasalVerb[] =
  rawPhrasalVerbs as PhrasalVerb[];

export const SEED_SKELETON_TEMPLATES: readonly SkeletonPatternTemplate[] =
  rawSkeletonTemplates as SkeletonPatternTemplate[];
