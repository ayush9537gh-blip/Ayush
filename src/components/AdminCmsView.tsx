import { useEffect, useState } from 'react';
import { Archive, Flag, Plus, ShieldAlert } from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import type {
  Chapter,
  Concept,
  Difficulty,
  PublicProfile,
  Question,
  RewardConfig,
  Subject,
  SubjectId,
} from '../types';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { getIstWeekKey, isValidSafeUrl, sanitizeUsername } from '../lib/gamification';

interface Props {
  isAdmin: boolean;
  subjects: Subject[];
  chapters: Chapter[];
  concepts: Concept[];
  rewardConfig: RewardConfig;
  onRefreshCms: () => Promise<void>;
}

type AdminTab = 'content' | 'questions' | 'rewards' | 'students';

export function AdminCmsView({
  isAdmin,
  subjects,
  chapters,
  concepts,
  rewardConfig,
  onRefreshCms,
}: Props) {
  const [tab, setTab] = useState<AdminTab>('content');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  // Add/update concept form
  const [cSubject, setCSubject] = useState<SubjectId>('physics');
  const [cChapterId, setCChapterId] = useState('phy-4');
  const [cId, setCId] = useState('phy-4-c1');
  const [cTitle, setCTitle] = useState('');
  const [cSimple, setCSimple] = useState('');
  const [cDetailed, setCDetailed] = useState('');
  const [cFormula, setCFormula] = useState('');
  const [cImgUrl, setCImgUrl] = useState('');
  const [cDiff, setCDiff] = useState<Difficulty>('Medium');

  // Add/update MCQ form
  const [qId, setQId] = useState('');
  const [qConceptId, setQConceptId] = useState(concepts[0]?.id || 'phy-1-c1');
  const [qPrompt, setQPrompt] = useState('');
  const [qOpts, setQOpts] = useState<[string, string, string, string]>(['', '', '', '']);
  const [qCorrect, setQCorrect] = useState<0 | 1 | 2 | 3>(0);
  const [qExp, setQExp] = useState('');
  const [qDiff, setQDiff] = useState<Difficulty>('Medium');

  // Reward config state
  const [rc, setRc] = useState<RewardConfig>(rewardConfig);

  // Students moderation list
  const [students, setStudents] = useState<PublicProfile[]>([]);

  useEffect(() => {
    setRc(rewardConfig);
  }, [rewardConfig]);

  useEffect(() => {
    if (!isAdmin || tab !== 'students') return;
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, 'profiles'), limit(50)));
        const rows: PublicProfile[] = [];
        snap.forEach((d) => rows.push(d.data() as PublicProfile));
        rows.sort((a, b) => b.xp - a.xp);
        setStudents(rows.slice(0, 50));
      } catch (e) {
        handleFirestoreError(e, OperationType.LIST, 'profiles');
      }
    })();
  }, [isAdmin, tab]);

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-8 text-center space-y-3">
        <ShieldAlert className="w-10 h-10 text-rose-500 mx-auto" />
        <h2 className="font-display text-xl font-bold">Admin access required</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          This content management panel is strictly protected by role-based Firestore security rules.
        </p>
      </div>
    );
  }

  const handleSaveConcept = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg(null);
    setStatusMsg(null);
    const cleanId = cId.trim().replace(/[^a-zA-Z0-9_\-]/g, '');
    if (!cleanId || !cTitle.trim() || !cSimple.trim() || !cDetailed.trim()) {
      setErrMsg('Please fill concept ID, title, simple explanation, and detailed explanation.');
      return;
    }
    if (cImgUrl && !isValidSafeUrl(cImgUrl)) {
      setErrMsg('Diagram URL must start with https://, http://, or /');
      return;
    }
    try {
      const targetChapter = chapters.find((ch) => ch.id === cChapterId);
      const conceptDoc = {
        id: cleanId,
        chapterId: cChapterId,
        subjectId: cSubject,
        order: 1,
        title: cTitle.trim().slice(0, 160),
        simpleExplanation: cSimple.trim().slice(0, 2000),
        detailedExplanation: cDetailed.trim().slice(0, 4000),
        definitions: [],
        formulas: cFormula.trim() ? [{ label: 'Key Formula', expression: cFormula.trim() }] : [],
        applications: [],
        examples: [],
        keyPoints: [],
        diagramKey: cSubject === 'physics' ? 'vector-addition' : cSubject === 'chemistry' ? 'bohr-atom' : cSubject === 'biology' ? 'plant-cell' : 'unit-circle',
        diagramCaption: `${cTitle.trim()} visual diagram`,
        ...(cImgUrl.trim() ? { diagramImageUrl: cImgUrl.trim().slice(0, 600) } : {}),
        difficulty: cDiff,
        published: true,
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'concepts', cleanId), conceptDoc);

      if (targetChapter) {
        await setDoc(doc(db, 'chapters', targetChapter.id), {
          id: targetChapter.id,
          subjectId: targetChapter.subjectId,
          number: targetChapter.number,
          title: targetChapter.title,
          summary: targetChapter.summary,
          status: 'verified',
          published: true,
          updatedAt: serverTimestamp(),
        });
      }
      await onRefreshCms();
      setStatusMsg(`Saved concept "${cTitle.trim()}" and marked chapter verified.`);
      setCTitle('');
      setCSimple('');
      setCDetailed('');
      setCFormula('');
      setCImgUrl('');
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `concepts/${cleanId}`);
    }
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg(null);
    setStatusMsg(null);
    const concept = concepts.find((c) => c.id === qConceptId);
    if (!concept) {
      setErrMsg('Select a valid concept.');
      return;
    }
    const cleanId = (qId.trim() || `q-${Date.now()}`).replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 128);
    if (!qPrompt.trim() || qOpts.some((o) => !o.trim()) || !qExp.trim()) {
      setErrMsg('Complete prompt, all 4 options, and explanation.');
      return;
    }
    try {
      const payload: Omit<Question, 'updatedAt'> & { updatedAt: unknown } = {
        id: cleanId,
        conceptId: concept.id,
        chapterId: concept.chapterId,
        subjectId: concept.subjectId,
        prompt: qPrompt.trim().slice(0, 600),
        options: [qOpts[0].trim(), qOpts[1].trim(), qOpts[2].trim(), qOpts[3].trim()],
        correctIndex: qCorrect,
        explanation: qExp.trim().slice(0, 800),
        difficulty: qDiff,
        published: true,
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'questions', cleanId), payload);
      await onRefreshCms();
      setStatusMsg(`Saved MCQ "${cleanId}" to concept ${concept.title}.`);
      setQId('');
      setQPrompt('');
      setQOpts(['', '', '', '']);
      setQExp('');
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `questions/${cleanId}`);
    }
  };

  const handleSaveRewards = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg(null);
    setStatusMsg(null);
    try {
      await setDoc(doc(db, 'config', 'rewards'), {
        conceptXp: Math.min(200, Math.max(0, Number(rc.conceptXp) || 0)),
        conceptCoins: Math.min(100, Math.max(0, Number(rc.conceptCoins) || 0)),
        quizPerCorrectXp: Math.min(50, Math.max(0, Number(rc.quizPerCorrectXp) || 0)),
        quizPerCorrectCoins: Math.min(30, Math.max(0, Number(rc.quizPerCorrectCoins) || 0)),
        chapterXp: Math.min(500, Math.max(0, Number(rc.chapterXp) || 0)),
        chapterCoins: Math.min(300, Math.max(0, Number(rc.chapterCoins) || 0)),
        dailyQuizXp: Math.min(300, Math.max(0, Number(rc.dailyQuizXp) || 0)),
        dailyQuizCoins: Math.min(150, Math.max(0, Number(rc.dailyQuizCoins) || 0)),
        updatedAt: serverTimestamp(),
      });
      await onRefreshCms();
      setStatusMsg('Updated global XP and coin rewards.');
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, 'config/rewards');
    }
  };

  const handleToggleFlag = async (p: PublicProfile) => {
    try {
      await updateDoc(doc(db, 'profiles', p.uid), {
        isFlagged: !p.isFlagged,
        updatedAt: serverTimestamp(),
      });
      setStudents((prev) => prev.map((s) => (s.uid === p.uid ? { ...s, isFlagged: !p.isFlagged } : s)));
      setStatusMsg(`${!p.isFlagged ? 'Flagged' : 'Restored'} @${sanitizeUsername(p.username)}.`);
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `profiles/${p.uid}`);
    }
  };

  const handleArchiveWeek = async () => {
    setErrMsg(null);
    setStatusMsg(null);
    try {
      const weekKey = getIstWeekKey();
      const snap = await getDocs(query(collection(db, 'profiles'), limit(100)));
      const entries: { uid: string; displayName: string; username: string; avatarId: string; weeklyXp: number; level: number }[] = [];
      snap.forEach((d) => {
        const p = d.data() as PublicProfile;
        if (!p.isFlagged && p.weeklyKey === weekKey) {
          entries.push({
            uid: p.uid,
            displayName: p.displayName,
            username: p.username,
            avatarId: p.avatarId,
            weeklyXp: p.weeklyXp,
            level: p.level,
          });
        }
      });
      entries.sort((a, b) => b.weeklyXp - a.weeklyXp);
      await setDoc(doc(db, 'weeklyArchives', weekKey), {
        weekKey,
        entries: entries.slice(0, 50),
        closedAt: serverTimestamp(),
      });
      setStatusMsg(`Archived ${entries.length} students into weekly snapshot ${weekKey}.`);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, 'weeklyArchives');
    }
  };

  const subjectChapters = chapters.filter((ch) => ch.subjectId === cSubject);

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-gs-fade pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
            Admin Content Studio
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Add textbook chapters, concepts, diagrams, MCQs, reward rules, and moderate leaderboard accounts.
          </p>
        </div>
        <button
          type="button"
          onClick={handleArchiveWeek}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-500 text-xs font-semibold cursor-pointer min-h-[44px]"
        >
          <Archive className="w-4 h-4" />
          <span>Snapshot Weekly Board</span>
        </button>
      </div>

      <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800">
        {(
          [
            ['content', 'Concepts & Diagrams'],
            ['questions', 'MCQs & Answer Keys'],
            ['rewards', 'XP & Coin Config'],
            ['students', 'Student Moderation'],
          ] as [AdminTab, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer min-h-[40px] ${
              tab === k ? 'bg-white dark:bg-slate-800 text-amber-500' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {statusMsg && <p className="text-xs font-medium text-emerald-500">{statusMsg}</p>}
      {errMsg && <p className="text-xs font-medium text-rose-500">{errMsg}</p>}

      {tab === 'content' && (
        <form onSubmit={handleSaveConcept} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">Add or Update Textbook Concept</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Subject</span>
              <select
                value={cSubject}
                onChange={(e) => {
                  const s = e.target.value as SubjectId;
                  setCSubject(s);
                  const first = chapters.find((ch) => ch.subjectId === s);
                  if (first) {
                    setCChapterId(first.id);
                    setCId(`${first.id}-c1`);
                  }
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Chapter</span>
              <select
                value={cChapterId}
                onChange={(e) => {
                  setCChapterId(e.target.value);
                  setCId(`${e.target.value}-c1`);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm"
              >
                {subjectChapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>Ch {ch.number}: {ch.title}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Difficulty</span>
              <select
                value={cDiff}
                onChange={(e) => setCDiff(e.target.value as Difficulty)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Concept ID</span>
              <input value={cId} onChange={(e) => setCId(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm font-mono" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Concept Title</span>
              <input value={cTitle} onChange={(e) => setCTitle(e.target.value)} placeholder="e.g. Newton’s Second Law" className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm" />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-xs text-slate-500">Simple English Explanation</span>
            <textarea rows={2} value={cSimple} onChange={(e) => setCSimple(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm" />
          </label>
          <label className="block space-y-1">
            <span className="text-xs text-slate-500">Detailed Explanation</span>
            <textarea rows={3} value={cDetailed} onChange={(e) => setCDetailed(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm" />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Key Formula (optional)</span>
              <input value={cFormula} onChange={(e) => setCFormula(e.target.value)} placeholder="F = dp/dt = ma" className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm font-mono" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Educational Diagram URL (optional https://)</span>
              <input value={cImgUrl} onChange={(e) => setCImgUrl(e.target.value)} placeholder="https://..." className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm" />
            </label>
          </div>
          <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer min-h-[44px]">
            <Plus className="w-4 h-4" />
            <span>Save Concept</span>
          </button>
        </form>
      )}

      {tab === 'questions' && (
        <form onSubmit={handleSaveQuestion} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">Add or Edit Rapid Fire MCQ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1 sm:col-span-2">
              <span className="text-xs text-slate-500">Concept</span>
              <select value={qConceptId} onChange={(e) => setQConceptId(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm">
                {concepts.map((c) => (
                  <option key={c.id} value={c.id}>{c.id} — {c.title}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Difficulty</span>
              <select value={qDiff} onChange={(e) => setQDiff(e.target.value as Difficulty)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm">
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </label>
          </div>
          <label className="block space-y-1">
            <span className="text-xs text-slate-500">Question ID (blank for new)</span>
            <input value={qId} onChange={(e) => setQId(e.target.value)} placeholder="q-phy1c1-1" className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm font-mono" />
          </label>
          <label className="block space-y-1">
            <span className="text-xs text-slate-500">Question Prompt</span>
            <textarea rows={2} value={qPrompt} onChange={(e) => setQPrompt(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm" />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <label key={i} className="block space-y-1">
                <span className="text-xs text-slate-500">Option {String.fromCharCode(65 + i)}</span>
                <input
                  value={qOpts[i]}
                  onChange={(e) => {
                    const next: [string, string, string, string] = [...qOpts];
                    next[i] = e.target.value;
                    setQOpts(next);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm"
                />
              </label>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1">
              <span className="text-xs text-slate-500">Correct Answer Key</span>
              <select value={qCorrect} onChange={(e) => setQCorrect(Number(e.target.value) as 0 | 1 | 2 | 3)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm">
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
            </label>
            <label className="block space-y-1 sm:col-span-2">
              <span className="text-xs text-slate-500">Short Explanation</span>
              <input value={qExp} onChange={(e) => setQExp(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm" />
            </label>
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer min-h-[44px]">
            Save MCQ
          </button>
        </form>
      )}

      {tab === 'rewards' && (
        <form onSubmit={handleSaveRewards} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">Configurable XP &amp; Coin Rewards</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {(
              [
                ['conceptXp', 'Concept XP'],
                ['conceptCoins', 'Concept Coins'],
                ['quizPerCorrectXp', 'Per-Correct XP'],
                ['quizPerCorrectCoins', 'Per-Correct Coins'],
                ['chapterXp', 'Chapter XP'],
                ['chapterCoins', 'Chapter Coins'],
                ['dailyQuizXp', 'Daily Quiz XP'],
                ['dailyQuizCoins', 'Daily Quiz Coins'],
              ] as [keyof RewardConfig, string][]
            ).map(([field, label]) => (
              <label key={field} className="block space-y-1">
                <span className="text-xs text-slate-500">{label}</span>
                <input
                  type="number"
                  min={0}
                  max={500}
                  value={rc[field]}
                  onChange={(e) => setRc((prev) => ({ ...prev, [field]: Number(e.target.value) }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] font-mono text-sm tabular-nums"
                />
              </label>
            ))}
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer min-h-[44px]">
            Save Reward Config
          </button>
        </form>
      )}

      {tab === 'students' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                <tr>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">XP / Coins</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 px-4 text-center text-xs text-slate-500">
                      No registered students yet.
                    </td>
                  </tr>
                ) : (
                  students.map((s) => (
                    <tr key={s.uid}>
                      <td className="py-3 px-4">
                        <p className="font-semibold">{s.displayName}</p>
                        <p className="text-xs font-mono text-slate-500">@{s.username}</p>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums">
                        {s.xp} XP · {s.coins} coins
                      </td>
                      <td className="py-3 px-4 text-xs">
                        {s.isFlagged ? (
                          <span className="text-rose-500 font-semibold">Hidden (Flagged)</span>
                        ) : (
                          <span className="text-emerald-500">Visible</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleToggleFlag(s)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium hover:border-amber-500 cursor-pointer"
                        >
                          <Flag className="w-3.5 h-3.5" />
                          <span>{s.isFlagged ? 'Restore' : 'Hide'}</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
