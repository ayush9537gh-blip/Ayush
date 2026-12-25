import { useEffect } from 'react';
import { ArrowRight, Award, Coins, Trophy } from 'lucide-react';
import type { Chapter, Subject } from '../types';
import { getLevelInfo, getLevelProgressPercent } from '../lib/gamification';
import { soundFx } from '../lib/sound';

interface Props {
  subject: Subject;
  chapter: Chapter;
  xpAwarded: number;
  coinsAwarded: number;
  totalXp: number;
  totalCoins: number;
  alreadyClaimed: boolean;
  soundMuted: boolean;
  nextChapter?: Chapter;
  onNextChapter: () => void;
  onBackToSubject: () => void;
}

const CONFETTI_PIECES = [
  { left: '12%', delay: '0s', bg: '#F59E0B' },
  { left: '24%', delay: '0.12s', bg: '#38BDF8' },
  { left: '38%', delay: '0.05s', bg: '#A78BFA' },
  { left: '52%', delay: '0.2s', bg: '#34D399' },
  { left: '66%', delay: '0.08s', bg: '#F59E0B' },
  { left: '78%', delay: '0.16s', bg: '#60A5FA' },
  { left: '89%', delay: '0.03s', bg: '#A78BFA' },
];

export function ChapterRewardView({
  subject,
  chapter,
  xpAwarded,
  coinsAwarded,
  totalXp,
  totalCoins,
  alreadyClaimed,
  soundMuted,
  nextChapter,
  onNextChapter,
  onBackToSubject,
}: Props) {
  useEffect(() => {
    soundFx.chapterClear(soundMuted);
  }, [soundMuted]);

  const lvl = getLevelInfo(totalXp);
  const pct = getLevelProgressPercent(totalXp);

  return (
    <div className="max-w-xl mx-auto relative overflow-hidden rounded-3xl border border-amber-500/35 bg-white dark:bg-[#0D1322] p-6 sm:p-10 text-center space-y-6 animate-gs-reward">
      {!alreadyClaimed && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden">
          {CONFETTI_PIECES.map((c, i) => (
            <span
              key={i}
              className="absolute top-0 w-2.5 h-2.5 rounded-sm animate-gs-confetti"
              style={{ left: c.left, animationDelay: c.delay, backgroundColor: c.bg }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 text-slate-950 flex items-center justify-center">
        <Trophy className="w-8 h-8" />
      </div>

      <div className="relative z-10 space-y-1.5">
        <p className="text-xs font-semibold tracking-[0.2em] text-amber-500">CHAPTER CLEARED!</p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
          {chapter.title}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {subject.name} · Chapter {chapter.number} · 100% Complete
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-4 py-4 border-y border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
            <Award className="w-3.5 h-3.5 text-sky-500" /> XP Reward
          </p>
          <p className="font-mono text-2xl font-bold text-sky-600 dark:text-sky-400 tabular-nums mt-1">
            +{xpAwarded} XP
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
            <Coins className="w-3.5 h-3.5 text-amber-500" /> Coin Bonus
          </p>
          <p className="font-mono text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-1">
            +{coinsAwarded}
          </p>
        </div>
      </div>

      <div className="relative z-10 space-y-2 text-left">
        <div className="flex justify-between text-xs font-mono tabular-nums">
          <span className="text-slate-600 dark:text-slate-300">
            Level {lvl.level}: {lvl.title}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {totalXp} XP · {totalCoins} Coins
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sky-500 via-violet-500 to-amber-400 transition-transform duration-500 origin-left"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </div>
      </div>

      {alreadyClaimed && (
        <p className="relative z-10 text-xs text-slate-500 dark:text-slate-400">
          You already claimed the completion bonus for this chapter earlier.
        </p>
      )}

      <div className="relative z-10 flex flex-col sm:flex-row gap-3 justify-center pt-2">
        <button
          type="button"
          onClick={onBackToSubject}
          className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[48px]"
        >
          All Chapters
        </button>
        {nextChapter && (
          <button
            type="button"
            onClick={onNextChapter}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer min-h-[48px]"
          >
            <span>Next: {nextChapter.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
