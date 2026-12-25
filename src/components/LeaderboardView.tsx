import { useEffect, useMemo, useState } from 'react';
import { Clock, History, Medal, Trophy } from 'lucide-react';
import { collection, getDocs, limit, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import type { PublicProfile, SubjectId, WeeklyArchive } from '../types';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  getIstMonthKey,
  getIstWeekKey,
  getLevelInfo,
  getNextMondayIstCountdown,
  getSubjectLabel,
} from '../lib/gamification';
import { AvatarBadge } from './AvatarBadge';

type BoardTab = 'global' | 'weekly' | 'monthly' | 'subject';

interface Props {
  currentUserId?: string;
  onSignInPrompt: () => void;
}

export function LeaderboardView({ currentUserId, onSignInPrompt }: Props) {
  const [tab, setTab] = useState<BoardTab>('global');
  const [subject, setSubject] = useState<SubjectId>('physics');
  const [profiles, setProfiles] = useState<PublicProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [archives, setArchives] = useState<WeeklyArchive[]>([]);
  const [showArchives, setShowArchives] = useState(false);

  const currentWeekKey = getIstWeekKey();
  const currentMonthKey = getIstMonthKey();

  useEffect(() => {
    setLoading(true);
    const q = query(
      collection(db, 'profiles'),
      where('isFlagged', '==', false),
      limit(100)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: PublicProfile[] = [];
        snap.forEach((docSnap) => {
          list.push(docSnap.data() as PublicProfile);
        });
        setProfiles(list);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        handleFirestoreError(error, OperationType.LIST, 'profiles');
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!showArchives) return;
    let active = true;
    (async () => {
      try {
        const q = query(collection(db, 'weeklyArchives'), orderBy('weekKey', 'desc'), limit(8));
        const snap = await getDocs(q);
        if (!active) return;
        const rows: WeeklyArchive[] = [];
        snap.forEach((d) => rows.push(d.data() as WeeklyArchive));
        setArchives(rows);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'weeklyArchives');
      }
    })();
    return () => {
      active = false;
    };
  }, [showArchives]);

  const ranked = useMemo(() => {
    const scored = profiles.map((p) => {
      let score = p.xp;
      if (tab === 'weekly') {
        score = p.weeklyKey === currentWeekKey ? p.weeklyXp : 0;
      } else if (tab === 'monthly') {
        score = p.monthlyKey === currentMonthKey ? p.monthlyXp : 0;
      } else if (tab === 'subject') {
        score = p.subjectXp?.[subject] ?? 0;
      }
      return { profile: p, score };
    });
    return scored
      .sort((a, b) => b.score - a.score || b.profile.xp - a.profile.xp)
      .slice(0, 50);
  }, [profiles, tab, subject, currentWeekKey, currentMonthKey]);

  const myRank = ranked.findIndex((r) => r.profile.uid === currentUserId);

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-gs-fade pb-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
            Global Leaderboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Live Class 11 Maharashtra State Board rankings synced in real time.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            Weekly reset in {getNextMondayIstCountdown()}
          </span>
          <button
            type="button"
            onClick={() => setShowArchives((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-slate-700 dark:text-slate-200 hover:border-amber-500/50 cursor-pointer"
          >
            <History className="w-3.5 h-3.5" />
            <span>{showArchives ? 'Live Standings' : 'Past Weeks'}</span>
          </button>
        </div>
      </div>

      {/* Category tabs */}
      {!showArchives && (
        <div className="space-y-3">
          <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800">
            {(
              [
                ['global', 'Global'],
                ['weekly', 'Weekly'],
                ['monthly', 'Monthly'],
                ['subject', 'By Subject'],
              ] as [BoardTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                  tab === key
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-amber-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'subject' && (
            <div className="flex flex-wrap gap-2">
              {(['physics', 'chemistry', 'maths1', 'maths2', 'biology'] as SubjectId[]).map((sid) => (
                <button
                  key={sid}
                  type="button"
                  onClick={() => setSubject(sid)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    subject === sid
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {getSubjectLabel(sid)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {showArchives ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Weekly Archive History
          </h2>
          {archives.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No archived weekly snapshots yet. Snapshots are created at the end of each Monday 12:00 AM IST cycle.
            </p>
          ) : (
            <div className="space-y-4">
              {archives.map((arc) => (
                <div key={arc.weekKey} className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <p className="font-mono text-xs font-semibold text-amber-500">Week {arc.weekKey}</p>
                  <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {arc.entries.slice(0, 5).map((entry, idx) => (
                      <div key={entry.uid} className="flex items-center justify-between py-2 text-sm">
                        <span className="flex items-center gap-2.5">
                          <span className="font-mono w-6 text-slate-500 tabular-nums">#{idx + 1}</span>
                          <span className="font-medium">{entry.displayName}</span>
                          <span className="text-xs text-slate-500">@{entry.username}</span>
                        </span>
                        <span className="font-mono text-xs text-sky-500 tabular-nums">{entry.weeklyXp} XP</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : loading ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-10 text-center text-sm text-slate-500">
          Loading live leaderboard...
        </div>
      ) : ranked.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-10 text-center space-y-4">
          <Trophy className="w-10 h-10 text-amber-500/80 mx-auto" />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Be the first on the board
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No student scores recorded yet. Sign in and complete your first concept to claim rank #1.
            </p>
          </div>
          {!currentUserId && (
            <button
              type="button"
              onClick={onSignInPrompt}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer"
            >
              Sign In to Compete
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {myRank >= 0 && (
            <div className="flex items-center justify-between px-4 py-3 rounded-xl border border-amber-500/35 bg-amber-500/10 text-sm">
              <span className="font-medium text-slate-900 dark:text-slate-100">
                Your current rank: <span className="font-mono font-bold text-amber-500 tabular-nums">#{myRank + 1}</span>
              </span>
              <span className="font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums">
                {ranked[myRank].score} XP
              </span>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="py-3 px-4 font-medium w-16">Rank</th>
                    <th className="py-3 px-4 font-medium">Student</th>
                    <th className="py-3 px-4 font-medium hidden sm:table-cell">Level</th>
                    <th className="py-3 px-4 font-medium hidden md:table-cell">Badges</th>
                    <th className="py-3 px-4 font-medium text-right">
                      {tab === 'subject' ? `${getSubjectLabel(subject)} XP` : tab === 'weekly' ? 'Weekly XP' : tab === 'monthly' ? 'Monthly XP' : 'Total XP'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
                  {ranked.map(({ profile, score }, i) => {
                    const rank = i + 1;
                    const lvl = getLevelInfo(profile.xp);
                    const isMe = profile.uid === currentUserId;
                    return (
                      <tr
                        key={profile.uid}
                        className={isMe ? 'bg-amber-500/8' : 'hover:bg-slate-50 dark:hover:bg-slate-800/35'}
                      >
                        <td className="py-3 px-4 font-mono tabular-nums font-bold">
                          {rank <= 3 ? (
                            <span className="inline-flex items-center gap-1 text-amber-500">
                              <Medal className="w-4 h-4" />
                              {rank}
                            </span>
                          ) : (
                            <span className="text-slate-500">#{rank}</span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <AvatarBadge avatarId={profile.avatarId} size="sm" />
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                                {profile.displayName} {isMe ? '(You)' : ''}
                              </p>
                              <p className="text-xs font-mono text-slate-500 truncate">@{profile.username}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 hidden sm:table-cell text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          Lv.{lvl.level} · {lvl.title}
                        </td>
                        <td className="py-3 px-4 hidden md:table-cell font-mono text-xs text-slate-500 tabular-nums">
                          {profile.badges?.length ?? 0}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-sky-600 dark:text-sky-400 tabular-nums whitespace-nowrap">
                          {score}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
