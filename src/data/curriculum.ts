import type { Chapter, Concept, Question, Subject, SubjectId } from '../types';
import { CHAPTERS, SUBJECTS } from './syllabus';
import { MATHS2_FULL_CONCEPTS, MATHS2_FULL_QUESTIONS } from './maths2Full';
import { PHYSICS_FULL_CONCEPTS, PHYSICS_FULL_QUESTIONS } from './physicsFull';
import { CHEMISTRY_FULL_CONCEPTS, CHEMISTRY_FULL_QUESTIONS } from './chemistryFull';
import { MATHS1_FULL_CONCEPTS, MATHS1_FULL_QUESTIONS } from './maths1Full';
import { BIOLOGY_FULL_CONCEPTS, BIOLOGY_FULL_QUESTIONS } from './biologyFull';

export const BUILTIN_SUBJECTS: Subject[] = SUBJECTS;
export const BUILTIN_CHAPTERS: Chapter[] = CHAPTERS;
export const BUILTIN_CONCEPTS: Concept[] = [
  ...PHYSICS_FULL_CONCEPTS,
  ...CHEMISTRY_FULL_CONCEPTS,
  ...MATHS1_FULL_CONCEPTS,
  ...MATHS2_FULL_CONCEPTS,
  ...BIOLOGY_FULL_CONCEPTS,
];
export const BUILTIN_QUESTIONS: Question[] = [
  ...PHYSICS_FULL_QUESTIONS,
  ...CHEMISTRY_FULL_QUESTIONS,
  ...MATHS1_FULL_QUESTIONS,
  ...MATHS2_FULL_QUESTIONS,
  ...BIOLOGY_FULL_QUESTIONS,
];

export function mergeById<T extends { id: string }>(base: T[], overrides: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of base) map.set(item.id, item);
  for (const item of overrides) map.set(item.id, item);
  return Array.from(map.values());
}

export function getSubjectCompletionStats(
  subjectId: SubjectId,
  chapters: Chapter[],
  concepts: Concept[]
) {
  const subjChapters = chapters.filter((c) => c.subjectId === subjectId);
  const verifiedChapters = subjChapters.filter((c) => {
    if (c.status === 'verified') return true;
    return concepts.some((k) => k.chapterId === c.id);
  });
  return {
    totalChapters: subjChapters.length,
    verifiedChapters: verifiedChapters.length,
    percentContent: subjChapters.length
      ? Math.round((verifiedChapters.length / subjChapters.length) * 100)
      : 0,
  };
}
