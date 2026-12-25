import { useState } from 'react';
import { ArrowLeft, BookOpen, Bookmark, BookmarkCheck, CheckCircle2, Download, Play, Sparkles, X } from 'lucide-react';
import type { Chapter, Concept, ConceptProgress, Subject } from '../types';
import { TEXTBOOK_PDFS } from '../data/syllabus';
import { InteractiveDiagram } from './InteractiveDiagram';

interface Props {
  subject: Subject;
  chapter: Chapter;
  concept: Concept;
  conceptIndex: number;
  totalConcepts: number;
  questionCount: number;
  bookmarked: boolean;
  progress?: ConceptProgress;
  onToggleBookmark: () => void;
  onBackToChapter: () => void;
  onStartQuiz: () => void;
}

export function ConceptView({
  subject,
  chapter,
  concept,
  conceptIndex,
  totalConcepts,
  questionCount,
  bookmarked,
  progress,
  onToggleBookmark,
  onBackToChapter,
  onStartQuiz,
}: Props) {
  const [showPdf, setShowPdf] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});
  const pdf = TEXTBOOK_PDFS[subject.id];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-gs-fade pb-8">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToChapter}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Chapter {chapter.number}: {chapter.title}</span>
        </button>
        <div className="flex items-center gap-2">
          {pdf && (
            <button
              type="button"
              onClick={() => setShowPdf(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              <BookOpen className="w-4 h-4" />
              <span>Textbook PDF</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleBookmark}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-amber-500/60 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
          >
            {bookmarked ? (
              <>
                <BookmarkCheck className="w-4 h-4 text-amber-500" />
                <span>Bookmarked</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Bookmark</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Title & unboxed metadata */}
      <div className="space-y-2.5">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {subject.name} · Concept {conceptIndex + 1} of {totalConcepts} · {concept.difficulty}
          {progress?.completed ? ' · Completed' : ''}
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
          {concept.title}
        </h1>
      </div>

      {/* 1. VISUAL FIRST: Concept Diagram & Interactive Illustration */}
      {(concept.diagramKey || concept.diagramImageUrl) && (
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              1. Visual Diagram — Understand First
            </h2>
            <span className="text-xs text-sky-600 dark:text-sky-400 font-medium">
              Interactive Visual Guide
            </span>
          </div>
          <InteractiveDiagram
            diagramKey={concept.diagramKey}
            caption={concept.diagramCaption}
            imageUrl={concept.diagramImageUrl}
          />
        </section>
      )}

      {/* 2. Simple English Explanation */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-2.5">
        <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
          2. Simple Explanation
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
          {concept.simpleExplanation}
        </p>
      </section>

      {/* 3. Detailed Explanation */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-2.5">
        <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
          3. Detailed Explanation
        </h2>
        <p className="text-[15px] leading-7 text-slate-700 dark:text-slate-300">
          {concept.detailedExplanation}
        </p>
      </section>

      {/* 4. Important Definitions & 5. Relevant Formulas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {concept.definitions.length > 0 && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 space-y-3.5">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Important Definitions
            </h2>
            <dl className="divide-y divide-slate-200 dark:divide-slate-800/80">
              {concept.definitions.map((d) => (
                <div key={d.term} className="py-2.5 first:pt-0 last:pb-0">
                  <dt className="text-sm font-semibold text-sky-600 dark:text-sky-400">{d.term}</dt>
                  <dd className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{d.meaning}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {concept.formulas.length > 0 && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 space-y-3.5">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Key Formulas
            </h2>
            <div className="space-y-3">
              {concept.formulas.map((f) => (
                <div key={f.label} className="p-3 rounded-xl bg-slate-50 dark:bg-[#070B16] border border-slate-200 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{f.label}</p>
                  <p className="font-mono text-sm sm:text-base font-semibold text-amber-600 dark:text-amber-400 mt-0.5 tabular-nums">
                    {f.expression}
                  </p>
                  {f.note && <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{f.note}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* 6. Interactive Visual Step-by-Step Solved Examples */}
      {concept.examples.length > 0 && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Visual Step-by-Step Solved Example
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Try solving before revealing each step
            </span>
          </div>
          {concept.examples.map((ex) => {
            const shown = revealedSteps[ex.title] ?? ex.steps.length;
            const allShown = shown >= ex.steps.length;
            return (
              <div key={ex.title} className="space-y-4">
                <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 dark:bg-[#070B16] p-4 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
                    Problem Setup · {ex.title}
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                    {ex.problem}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedSteps((prev) => ({
                        ...prev,
                        [ex.title]: allShown ? 0 : Math.min(ex.steps.length, shown + 1),
                      }))
                    }
                    className="px-3.5 py-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-600 dark:text-sky-400 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {allShown ? 'Practice Mode (Hide Steps)' : `Reveal Step ${shown + 1} of ${ex.steps.length}`}
                  </button>
                  {!allShown && (
                    <button
                      type="button"
                      onClick={() => setRevealedSteps((prev) => ({ ...prev, [ex.title]: ex.steps.length }))}
                      className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Show All Steps
                    </button>
                  )}
                </div>

                {shown > 0 && (
                  <ol className="space-y-2">
                    {ex.steps.slice(0, shown).map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-[#070B16] border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-200 animate-gs-fade"
                      >
                        <span className="w-6 h-6 rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-400 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}

                {allShown && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                      Final Answer
                    </span>
                    <span className="font-mono text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-300">
                      {ex.answer}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* 7. Real-life applications & 8. Key points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {concept.applications.length > 0 && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 space-y-3">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Real-Life Applications
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {concept.applications.map((app, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {concept.keyPoints.length > 0 && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 space-y-3">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Important Points to Remember
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {concept.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* CTA to launch Rapid Fire */}
      <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-r from-amber-500/10 via-violet-500/10 to-sky-500/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            Ready for Rapid Fire?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            Answer {questionCount} MCQs on this concept to unlock the next step and earn XP &amp; coins.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer shrink-0 min-h-[48px]"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>{progress?.completed ? 'Retry Rapid Fire' : 'Start Rapid Fire'}</span>
        </button>
      </div>

      {/* In-App Official Balbharati Textbook PDF Modal */}
      {showPdf && pdf && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={pdf.title}
        >
          <div className="w-full max-w-5xl h-[88vh] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1322] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {pdf.title}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  Chapter {chapter.number}: {chapter.title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdf.url}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400 hover:bg-sky-500/25 text-xs font-medium whitespace-nowrap transition-colors min-h-[40px]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdf(false)}
                  aria-label="Close textbook PDF viewer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={pdf.url}
              title={pdf.title}
              className="w-full flex-1 bg-white border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
}
