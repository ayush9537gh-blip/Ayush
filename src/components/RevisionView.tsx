import { Bookmark, CheckCircle2, RotateCcw } from 'lucide-react';
import type { Chapter, Concept, ConceptProgress, Question, Subject } from '../types';
import { QuestionVisualCard, VisualSolutionSteps } from './QuestionVisualCard';

interface Props {
  subjects: Subject[];
  chapters: Chapter[];
  concepts: Concept[];
  questions: Question[];
  bookmarks: string[];
  progressMap: Record<string, ConceptProgress>;
  onOpenConcept: (concept: Concept) => void;
  onStartQuizForConcept: (concept: Concept) => void;
}

export function RevisionView({
  subjects,
  chapters,
  concepts,
  questions,
  bookmarks,
  progressMap,
  onOpenConcept,
  onStartQuizForConcept,
}: Props) {
  const bookmarkedConcepts = concepts.filter((c) => bookmarks.includes(c.id));
  const completedConcepts = concepts.filter((c) => progressMap[c.id]?.completed);
  const missedQuestions = Object.values(progressMap).flatMap((rec) =>
    rec.wrongQuestionIds.map((qid) => questions.find((q) => q.id === qid)).filter(Boolean)
  ) as Question[];

  const uniqueMissed = Array.from(new Map(missedQuestions.map((q) => [q.id, q])).values());

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-gs-fade pb-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          Revision &amp; Bookmarks
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Revisit saved concepts, completed lessons, and review questions you previously missed.
        </p>
      </div>

      {/* Bookmarks */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-amber-500" />
          Bookmarked Concepts ({bookmarkedConcepts.length})
        </h2>
        {bookmarkedConcepts.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5">
            Bookmark any concept while studying to pin it here for quick exam revision.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookmarkedConcepts.map((c) => {
              const subj = subjects.find((s) => s.id === c.subjectId);
              const ch = chapters.find((x) => x.id === c.chapterId);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onOpenConcept(c)}
                  className="text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] hover:border-amber-500/60 transition-colors cursor-pointer space-y-1"
                >
                  <p className="text-xs text-slate-500">
                    {subj?.name} · Ch {ch?.number} · {c.difficulty}
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{c.title}</p>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Missed Questions */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-rose-500" />
          Questions to Review ({uniqueMissed.length})
        </h2>
        {uniqueMissed.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5">
            No missed questions right now. Great accuracy!
          </p>
        ) : (
          <div className="space-y-3">
            {uniqueMissed.slice(0, 12).map((q) => {
              const concept = concepts.find((c) => c.id === q.conceptId);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{concept?.title || q.conceptId} · {q.difficulty}</span>
                    {concept && (
                      <button
                        type="button"
                        onClick={() => onStartQuizForConcept(concept)}
                        className="text-amber-500 font-semibold hover:underline cursor-pointer"
                      >
                        Retry Quiz
                      </button>
                    )}
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{q.prompt}</p>
                  <QuestionVisualCard
                    question={q}
                    concept={concept}
                    answered
                    compact
                  />
                  <div className="rounded-xl bg-emerald-500/8 border border-emerald-500/25 p-3 space-y-1.5">
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Correct Answer: {q.options[q.correctIndex]}
                    </p>
                    <VisualSolutionSteps
                      explanation={q.explanation}
                      formula={concept?.formulas?.[0]}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Completed Concepts */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          Completed Concepts ({completedConcepts.length})
        </h2>
        {completedConcepts.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5">
            Finish your first Rapid Fire quiz to build your revision log.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {completedConcepts.map((c) => {
              const rec = progressMap[c.id];
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onOpenConcept(c)}
                  className="text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] hover:border-emerald-500/50 transition-colors cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">{c.title}</p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums">
                      Best score: {rec?.bestScore ?? 0}/5 · Attempts: {rec?.attempts ?? 1}
                    </p>
                  </div>
                  <span className="text-xs text-emerald-500 font-medium shrink-0">Revise</span>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
