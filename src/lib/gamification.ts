import type { PublicProfile, RewardConfig, SubjectId } from '../types';

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
  accent: string;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, title: 'Beginner', minXp: 0, nextXp: 250, accent: '#94A3B8' },
  { level: 2, title: 'Explorer', minXp: 250, nextXp: 650, accent: '#38BDF8' },
  { level: 3, title: 'Scholar', minXp: 650, nextXp: 1300, accent: '#6366F1' },
  { level: 4, title: 'Master', minXp: 1300, nextXp: 2200, accent: '#A855F7' },
  { level: 5, title: 'Champion', minXp: 2200, nextXp: 3500, accent: '#F59E0B' },
  { level: 6, title: 'Legend', minXp: 3500, nextXp: null, accent: '#EAB308' },
];

export const DEFAULT_REWARD_CONFIG: RewardConfig = {
  conceptXp: 25,
  conceptCoins: 10,
  quizPerCorrectXp: 10,
  quizPerCorrectCoins: 5,
  chapterXp: 100,
  chapterCoins: 50,
  dailyQuizXp: 60,
  dailyQuizCoins: 30,
};

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  symbol: string;
}

export const BADGE_DEFINITIONS: BadgeDef[] = [
  { id: 'first_concept', title: 'First Step', description: 'Completed your first concept', symbol: 'I' },
  { id: 'perfect_fire', title: 'Sharpshooter', description: 'Scored 5/5 in a Rapid Fire quiz', symbol: '5' },
  { id: 'chapter_clear', title: 'Chapter Victor', description: 'Cleared a full textbook chapter', symbol: 'C' },
  { id: 'streak_3', title: 'Consistent', description: 'Reached a 3-day study streak', symbol: '3D' },
  { id: 'streak_7', title: 'Iron Habit', description: 'Reached a 7-day study streak', symbol: '7D' },
  { id: 'xp_500', title: 'Rising Scholar', description: 'Earned 500 total XP', symbol: 'XP' },
  { id: 'xp_1500', title: 'Board Master', description: 'Earned 1,500 total XP', symbol: 'M' },
  { id: 'all_rounder', title: 'All-Rounder', description: 'Earned XP in all 5 Class XI subjects', symbol: '5S' },
];

export const AVATAR_OPTIONS = [
  { id: 'crest_gold', label: 'Gold Shield', bg: 'from-amber-500 to-yellow-700', glyph: 'GS' },
  { id: 'cobalt_atom', label: 'Atom Blue', bg: 'from-blue-500 to-indigo-700', glyph: 'AT' },
  { id: 'violet_prism', label: 'Prism Violet', bg: 'from-violet-500 to-purple-800', glyph: 'PR' },
  { id: 'emerald_helix', label: 'Bio Emerald', bg: 'from-emerald-500 to-teal-800', glyph: 'BX' },
  { id: 'slate_vector', label: 'Vector Slate', bg: 'from-slate-500 to-slate-800', glyph: 'VT' },
  { id: 'crimson_pi', label: 'Pi Crimson', bg: 'from-rose-500 to-red-800', glyph: 'π' },
  { id: 'sky_orbit', label: 'Orbit Sky', bg: 'from-sky-500 to-blue-800', glyph: 'OB' },
  { id: 'amber_sigma', label: 'Sigma Amber', bg: 'from-orange-500 to-amber-800', glyph: 'Σ' },
];

export const ADMIN_EMAIL = 'ayush9537gh@gmail.com';

export const USERNAME_PATTERN = /^[a-z0-9_]{3,24}$/;
export const SAFE_ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;

export function getLevelInfo(xp: number): LevelInfo {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) {
      current = lvl;
    }
  }
  return current;
}

export function getLevelProgressPercent(xp: number): number {
  const info = getLevelInfo(xp);
  if (info.nextXp === null) return 100;
  const span = info.nextXp - info.minXp;
  if (span <= 0) return 100;
  return Math.min(100, Math.max(0, Math.round(((xp - info.minXp) / span) * 100)));
}

/**
 * Computes current date/week/month keys strictly in IST (UTC+5:30).
 * Weekly key rotates every Monday at 12:00 AM IST.
 */
export function getIstNow(date: Date = new Date()): Date {
  const utcMs = date.getTime() + date.getTimezoneOffset() * 60000;
  return new Date(utcMs + 5.5 * 60 * 60000);
}

export function getIstDateKey(date: Date = new Date()): string {
  const ist = getIstNow(date);
  const y = ist.getFullYear();
  const m = String(ist.getMonth() + 1).padStart(2, '0');
  const d = String(ist.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getIstWeekKey(date: Date = new Date()): string {
  const ist = getIstNow(date);
  // Shift to Monday of current IST week (Monday = 0 .. Sunday = 6)
  const day = (ist.getDay() + 6) % 7;
  const monday = new Date(ist);
  monday.setDate(ist.getDate() - day);
  monday.setHours(0, 0, 0, 0);
  const y = monday.getFullYear();
  const m = String(monday.getMonth() + 1).padStart(2, '0');
  const d = String(monday.getDate()).padStart(2, '0');
  return `${y}-W${m}${d}`;
}

export function getIstMonthKey(date: Date = new Date()): string {
  const ist = getIstNow(date);
  const y = ist.getFullYear();
  const m = String(ist.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function computeNextStreak(lastStudyDate: string, currentStreak: number): number {
  const today = getIstDateKey();
  if (lastStudyDate === today) {
    return Math.max(1, currentStreak);
  }
  const istToday = getIstNow();
  istToday.setDate(istToday.getDate() - 1);
  const yesterday = `${istToday.getFullYear()}-${String(istToday.getMonth() + 1).padStart(2, '0')}-${String(istToday.getDate()).padStart(2, '0')}`;
  if (lastStudyDate === yesterday) {
    return currentStreak + 1;
  }
  return 1;
}

export function getNextMondayIstCountdown(): string {
  const ist = getIstNow();
  const day = (ist.getDay() + 6) % 7; // Mon=0..Sun=6
  const nextMonday = new Date(ist);
  nextMonday.setDate(ist.getDate() + (7 - day));
  nextMonday.setHours(0, 0, 0, 0);
  const diffMs = Math.max(0, nextMonday.getTime() - ist.getTime());
  const days = Math.floor(diffMs / 86400000);
  const hours = Math.floor((diffMs % 86400000) / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  if (days > 0) return `${days}d ${hours}h`;
  return `${hours}h ${mins}m`;
}

export function computeUnlockedBadges(
  existing: string[],
  next: {
    xp: number;
    streakDays: number;
    completedConceptsCount: number;
    completedChaptersCount: number;
    subjectXp: PublicProfile['subjectXp'];
    perfectQuiz?: boolean;
  }
): string[] {
  const set = new Set(existing);
  if (next.completedConceptsCount >= 1) set.add('first_concept');
  if (next.perfectQuiz) set.add('perfect_fire');
  if (next.completedChaptersCount >= 1) set.add('chapter_clear');
  if (next.streakDays >= 3) set.add('streak_3');
  if (next.streakDays >= 7) set.add('streak_7');
  if (next.xp >= 500) set.add('xp_500');
  if (next.xp >= 1500) set.add('xp_1500');
  const s = next.subjectXp;
  if (s.physics > 0 && s.chemistry > 0 && s.maths1 > 0 && s.maths2 > 0 && s.biology > 0) {
    set.add('all_rounder');
  }
  return Array.from(set).slice(0, 16);
}

export function generateReferralCode(username: string, uid: string): string {
  const clean = username.replace(/[^a-z0-9]/g, '').slice(0, 6).toUpperCase() || 'GS';
  const tail = uid.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase();
  return `${clean}-${tail}`.slice(0, 20);
}

export function sanitizeUsername(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 24);
}

export function sanitizeDisplayName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').slice(0, 40);
}

export function isValidSafeUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getSubjectLabel(id: SubjectId): string {
  switch (id) {
    case 'physics':
      return 'Physics';
    case 'chemistry':
      return 'Chemistry';
    case 'maths1':
      return 'Mathematics I';
    case 'maths2':
      return 'Mathematics II';
    case 'biology':
      return 'Biology';
  }
}

export function getAvatarById(avatarId: string) {
  return AVATAR_OPTIONS.find((a) => a.id === avatarId) ?? AVATAR_OPTIONS[0];
}
