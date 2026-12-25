import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { Concept, Question, RewardConfig } from '../types';
import { soundFx } from '../lib/sound';
import { QuestionVisualCard, VisualSolutionSteps } from './QuestionVisualCard';

interface Props {
  title: string;
  subtitle: string;
  questions: Question[];
  concepts?: Concept[];
  rewardConfig: RewardConfig;
  alreadyClaimed: boolean;
  isDailyQuiz?: boolean;
  soundMuted: boolean;
  onExit: () => void;
  onFinishQuiz: (result: {
    score: number;
    total: number;
    wrongQuestionIds: string[];
    xpEarned: number;
    coinsEarned: number;
  }) => Promise<void>;
  onProceedNext?: () => void;
  nextLabel?: string;
}

export function RapidFireQuiz({
  title,
  subtitle,
  questions,
  concepts = [],
  rewardConfig,
  alreadyClaimed,
  isDailyQuiz = false,
  soundMuted,
  onExit,
  onFinishQuiz,
  onProceedNext,
  nextLabel = 'Next Concept',
}: Props) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeSet, setActiveSet] = useState<Question[]>(questions);
  const [retryMode, setRetryMode] = useState(false);

  const current = activeSet[idx];
  const currentConcept = current ? concepts.find((c) => c.id === current.conceptId) : undefined;

  const handleSelect = (optIndex: number) => {
    if (selected !== null || !current) return;
    setSelected(optIndex);
    if (optIndex === current.correctIndex) {
      setScore((s) => s + 1);
      soundFx.correct(soundMuted);
    } else {
      setWrongIds((prev) => [...prev, current.id]);
      soundFx.wrong(soundMuted);
    }
  };

  const handleNext = async () => {
    if (idx + 1 < activeSet.length) {
      setIdx((i) => i + 1);
      setSelected(null);
      return;
    }

    const total = activeSet.length;
    const isRewardEligible = !alreadyClaimed && !retryMode;
    const xpEarned = isRewardEligible
      ? isDailyQuiz
        ? Math.max(10, Math.round((rewardConfig.dailyQuizXp * score) / Math.max(1, total)))
        : rewardConfig.conceptXp + score * rewardConfig.quizPerCorrectXp
      : 0;
    const coinsEarned = isRewardEligible
      ? isDailyQuiz
        ? Math.max(5, Math.round((rewardConfig.dailyQuizCoins * score) / Math.max(1, total)))
        : rewardConfig.conceptCoins + score * rewardConfig.quizPerCorrectCoins
      : 0;

    setSaving(true);
    if (!retryMode) {
      await onFinishQuiz({ score, total, wrongQuestionIds: wrongIds, xpEarned, coinsEarned });
    }
    setSaving(false);
    setDone(true);
  };

  const handleRetryWrong = () => {
    const missed = questions.filter((q) => wrongIds.includes(q.id));
    if (missed.length === 0) return;
    setActiveSet(missed);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setWrongIds([]);
    setRetryMode(true);
    setDone(false);
  };

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-center space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">No MCQs have been added for this concept yet.</p>
        <button
          type="button"
          onClick={onExit}
          className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm cursor-pointer"
        >
          Back to Concept
        </button>
      </div>
    );
  }

  if (done) {
    const total = activeSet.length;
    const accuracy = Math.round((score / Math.max(1, total)) * 100);
    const isRewardEligible = !alreadyClaimed && !retryMode;
    const xpEarned = isRewardEligible
      ? isDailyQuiz
        ? Math.max(10, Math.round((rewardConfig.dailyQuizXp * score) / Math.max(1, total)))
        : rewardConfig.conceptXp + score * rewardConfig.quizPerCorrectXp
      : 0;
    const coinsEarned = isRewardEligible
      ? isDailyQuiz
        ? Math.max(5, Math.round((rewardConfig.dailyQuizCoins * score) / Math.max(1, total)))
        : rewardConfig.conceptCoins + score * rewardConfig.quizPerCorrectCoins
      : 0;

    return (
      <div className="max-w-xl mx-auto animate-gs-reward">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-6 sm:p-8 text-center space-y-6">
          <div className="space-y-2">
            <p className="text-xs text-amber-500 font-semibold tracking-wider">
              {retryMode ? 'REVIEW ROUND COMPLETE' : 'RAPID FIRE COMPLETE'}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums">
              {score} / {total} Correct
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Accuracy: <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">{accuracy}%</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">XP Earned</p>
              <p className="font-mono text-2xl font-bold text-sky-600 dark:text-sky-400 tabular-nums mt-0.5">
                +{xpEarned}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Coins Earned</p>
              <p className="font-mono text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
                +{coinsEarned}
              </p>
            </div>
          </div>

          {alreadyClaimed && !retryMode && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              First-clear rewards were already awarded for this quiz. Practice attempts remain free for revision.
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {wrongIds.length > 0 && (
              <button
                type="button"
                onClick={handleRetryWrong}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[48px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retry {wrongIds.length} Missed</span>
              </button>
            )}
            {onProceedNext ? (
              <button
                type="button"
                onClick={onProceedNext}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer min-h-[48px]"
              >
                <span>{nextLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer min-h-[48px]"
              >
                <span>Done</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((idx + (selected !== null ? 1 : 0)) / activeSet.length) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-gs-fade pb-8">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Quiz</span>
        </button>
        <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          Q{idx + 1} / {activeSet.length} · {current.difficulty}
        </p>
      </div>

      <div className="space-y-1.5">
        <h1 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">{title}</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-3">
          <div
            className="h-full bg-gradient-to-r from-sky-500 via-violet-500 to-amber-400 transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-5">
        <p className="text-base sm:text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
          {current.prompt}
        </p>

        {/* Visual Diagram & Numerical Setup BEFORE Answering */}
        <QuestionVisualCard
          key={current.id}
          question={current}
          concept={currentConcept}
          answered={selected !== null}
          defaultShowConceptDiagram
        />

        <div className="space-y-2.5">
          {current.options.map((option, optIdx) => {
            const isSelected = selected === optIdx;
            const isCorrect = optIdx === current.correctIndex;
            let style =
              'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B16] text-slate-800 dark:text-slate-200 hover:border-sky-500/60';
            if (selected !== null) {
              if (isCorrect) {
                style =
                  'border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold';
              } else if (isSelected && !isCorrect) {
                style =
                  'border-rose-500 bg-rose-500/12 text-rose-700 dark:text-rose-300';
              } else {
                style =
                  'border-slate-200 dark:border-slate-800/60 bg-slate-50/60 dark:bg-[#070B16]/50 text-slate-400';
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={selected !== null}
                onClick={() => handleSelect(optIdx)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default min-h-[48px] ${style}`}
              >
                <span className="flex items-start gap-3">
                  <span className="font-mono text-xs opacity-70 mt-0.5">
                    {String.fromCharCode(65 + optIdx)}.
                  </span>
                  <span>{option}</span>
                </span>
                {selected !== null && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                )}
                {selected !== null && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="rounded-xl bg-slate-100 dark:bg-slate-800/60 p-4 space-y-2 text-sm animate-gs-fade">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              {selected === current.correctIndex
                ? 'Correct! Visual Step-by-Step Solution:'
                : `Correct answer: ${String.fromCharCode(65 + current.correctIndex)}. ${current.options[current.correctIndex]}`}
            </p>
            <VisualSolutionSteps
              explanation={current.explanation}
              formula={currentConcept?.formulas?.[0]}
            />
          </div>
        )}

        {selected !== null && (
          <button
            type="button"
            disabled={saving}
            onClick={handleNext}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer min-h-[48px]"
          >
            <span>
              {saving
                ? 'Saving progress...'
                : idx + 1 < activeSet.length
                  ? 'Next Question'
                  : 'See Results'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
