export type SubjectId = 'physics' | 'chemistry' | 'maths1' | 'maths2' | 'biology';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type AppView =
  | 'home'
  | 'subjects'
  | 'subject'
  | 'chapter'
  | 'concept'
  | 'quiz'
  | 'chapter-reward'
  | 'leaderboard'
  | 'revision'
  | 'daily-quiz'
  | 'profile'
  | 'admin';

export interface DefinitionItem {
  term: string;
  meaning: string;
}

export interface FormulaItem {
  label: string;
  expression: string;
  note?: string;
}

export interface SolvedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  accentHex: string;
  accentTextClass: string;
  accentBgClass: string;
  accentBorderClass: string;
  imageUrl: string;
  totalChapters: number;
  published?: boolean;
}

export interface Chapter {
  id: string;
  subjectId: SubjectId;
  number: number;
  title: string;
  summary: string;
  status: 'verified' | 'pending';
  published?: boolean;
}

export interface Concept {
  id: string;
  chapterId: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  simpleExplanation: string;
  detailedExplanation: string;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  applications: string[];
  examples: SolvedExample[];
  keyPoints: string[];
  diagramKey?: string;
  diagramCaption?: string;
  diagramImageUrl?: string;
  difficulty: Difficulty;
  published?: boolean;
}

export interface Question {
  id: string;
  conceptId: string;
  chapterId: string;
  subjectId: SubjectId;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: Difficulty;
  published?: boolean;
}

export interface SubjectXpMap {
  physics: number;
  chemistry: number;
  maths1: number;
  maths2: number;
  biology: number;
}

export interface PublicProfile {
  uid: string;
  displayName: string;
  username: string;
  avatarId: string;
  xp: number;
  coins: number;
  level: number;
  streakDays: number;
  lastStudyDate: string;
  weeklyXp: number;
  weeklyKey: string;
  monthlyXp: number;
  monthlyKey: string;
  subjectXp: SubjectXpMap;
  completedConceptsCount: number;
  completedChaptersCount: number;
  badges: string[];
  referralCode: string;
  referredBy?: string;
  isFlagged: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PrivateUser {
  uid: string;
  email: string;
  theme: 'dark' | 'light';
  soundMuted: boolean;
  notificationsEnabled: boolean;
  bookmarks: string[];
  lastConceptId?: string;
  lastChapterId?: string;
  lastSubjectId?: SubjectId;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ConceptProgress {
  uid: string;
  conceptId: string;
  chapterId: string;
  subjectId: SubjectId;
  completed: boolean;
  rewardClaimed: boolean;
  bestScore: number;
  attempts: number;
  wrongQuestionIds: string[];
  updatedAt?: unknown;
}

export interface ChapterProgress {
  uid: string;
  chapterId: string;
  subjectId: SubjectId;
  rewardClaimed: boolean;
  completedAt?: unknown;
}

export interface RewardConfig {
  conceptXp: number;
  conceptCoins: number;
  quizPerCorrectXp: number;
  quizPerCorrectCoins: number;
  chapterXp: number;
  chapterCoins: number;
  dailyQuizXp: number;
  dailyQuizCoins: number;
}

export interface WeeklyArchiveEntry {
  uid: string;
  displayName: string;
  username: string;
  avatarId: string;
  weeklyXp: number;
  level: number;
}

export interface WeeklyArchive {
  weekKey: string;
  entries: WeeklyArchiveEntry[];
  closedAt?: unknown;
}
