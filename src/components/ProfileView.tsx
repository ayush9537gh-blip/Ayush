import { useState } from 'react';
import { Bell, Check, Copy, LogOut, Moon, Share2, Sun, Volume2, VolumeX } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import type { PrivateUser, PublicProfile } from '../types';
import {
  AVATAR_OPTIONS,
  BADGE_DEFINITIONS,
  LEVELS,
  USERNAME_PATTERN,
  getLevelInfo,
  getLevelProgressPercent,
  sanitizeDisplayName,
  sanitizeUsername,
} from '../lib/gamification';
import { AvatarBadge } from './AvatarBadge';

interface Props {
  signedIn: boolean;
  profile: PublicProfile | null;
  privateUser: PrivateUser | null;
  theme: 'dark' | 'light';
  soundMuted: boolean;
  notificationsEnabled: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onToggleTheme: () => void;
  onToggleMute: () => void;
  onToggleNotifications: () => void;
  onUpdateProfile: (data: { displayName: string; username: string; avatarId: string }) => Promise<string | null>;
}

export function ProfileView({
  signedIn,
  profile,
  privateUser,
  theme,
  soundMuted,
  notificationsEnabled,
  onSignIn,
  onSignOut,
  onToggleTheme,
  onToggleMute,
  onToggleNotifications,
  onUpdateProfile,
}: Props) {
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [username, setUsername] = useState(profile?.username || '');
  const [avatarId, setAvatarId] = useState(profile?.avatarId || AVATAR_OPTIONS[0].id);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const inviteUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?ref=${encodeURIComponent(profile?.referralCode || 'GURUKUL')}`
      : '';

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeDisplayName(displayName);
    const cleanUser = sanitizeUsername(username);
    if (cleanName.length < 2) {
      setErr('Display name must be at least 2 characters.');
      return;
    }
    if (!USERNAME_PATTERN.test(cleanUser)) {
      setErr('Username must be 3–24 lowercase letters, numbers, or underscores.');
      return;
    }
    setErr(null);
    setMsg(null);
    setSaving(true);
    const res = await onUpdateProfile({ displayName: cleanName, username: cleanUser, avatarId });
    setSaving(false);
    if (res) {
      setErr(res);
    } else {
      setMsg('Profile updated.');
    }
  };

  const xp = profile?.xp ?? 0;
  const lvl = getLevelInfo(xp);
  const pct = getLevelProgressPercent(xp);

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-gs-fade pb-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
          Profile &amp; Settings
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Manage your student identity, preferences, badges, and invite friends.
        </p>
      </div>

      {!signedIn || !profile ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-6 sm:p-8 text-center space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            Save your Class XI progress online
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Sign in with Google to unlock cloud saves, XP &amp; coin tracking, daily streaks, and the real-time global leaderboard.
          </p>
          <button
            type="button"
            onClick={onSignIn}
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer min-h-[48px]"
          >
            Sign In with Google
          </button>
        </div>
      ) : (
        <>
          {/* Summary header */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <AvatarBadge avatarId={profile.avatarId} size="lg" />
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    {profile.displayName}
                  </h2>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    @{profile.username} · Level {lvl.level}: {lvl.title}
                  </p>
                  {privateUser?.email && (
                    <p className="text-[11px] text-slate-500 mt-0.5">Private: {privateUser.email}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer min-h-[44px]"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 font-mono tabular-nums">
              <div>
                <p className="text-[11px] text-slate-500 font-sans">Total XP</p>
                <p className="text-xl font-bold text-sky-600 dark:text-sky-400">{profile.xp}</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500 font-sans">Coins</p>
                <p className="text-xl font-bold text-amber-600 dark:text-amber-400">{profile.coins}</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500 font-sans">Streak</p>
                <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{profile.streakDays}d</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500 font-sans">Concepts</p>
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100">{profile.completedConceptsCount}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                <span>Level {lvl.level}: {lvl.title}</span>
                <span>{lvl.nextXp !== null ? `${xp} / ${lvl.nextXp} XP` : 'Max level reached'}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 via-violet-500 to-amber-400 transition-transform duration-300 origin-left"
                  style={{ transform: `scaleX(${pct / 100})` }}
                />
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500 pt-1">
                {LEVELS.map((l) => (
                  <span key={l.level} className={l.level <= lvl.level ? 'text-amber-500 font-medium' : ''}>
                    Lv.{l.level} {l.title}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Edit Profile + Invite QR */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <form
              onSubmit={handleSave}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 space-y-4"
            >
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Edit Display Profile
              </h2>
              <label className="block space-y-1">
                <span className="text-xs text-slate-600 dark:text-slate-300">Display name</span>
                <input
                  type="text"
                  maxLength={40}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm focus:outline-none focus:border-amber-500"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-slate-600 dark:text-slate-300">Username</span>
                <input
                  type="text"
                  maxLength={24}
                  value={username}
                  onChange={(e) => setUsername(sanitizeUsername(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm font-mono focus:outline-none focus:border-amber-500"
                />
              </label>
              <div className="grid grid-cols-4 gap-2">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setAvatarId(av.id)}
                    className={`flex justify-center p-1.5 rounded-xl border cursor-pointer ${
                      avatarId === av.id ? 'border-amber-500 bg-amber-500/10' : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <AvatarBadge avatarId={av.id} size="sm" />
                  </button>
                ))}
              </div>
              {err && <p className="text-xs text-rose-500">{err}</p>}
              {msg && <p className="text-xs text-emerald-500">{msg}</p>}
              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer min-h-[44px]"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </form>

            {/* Invite QR */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-amber-500" />
                  Invite Classmates
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Share your link or QR code so classmates can join the same Class XI leaderboard.
                </p>
              </div>
              <div className="flex justify-center py-3">
                <div className="p-3 bg-white rounded-2xl border border-slate-200">
                  <QRCodeSVG value={inviteUrl || 'https://gurukul-survivor.app'} size={136} />
                </div>
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs text-center text-slate-600 dark:text-slate-300">
                  Code: <span className="text-amber-500 font-bold">{profile.referralCode}</span>
                </p>
                <button
                  type="button"
                  onClick={copyInvite}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer min-h-[44px]"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Invite Link Copied' : 'Copy Invite Link'}</span>
                </button>
              </div>
            </section>
          </div>

          {/* Achievement Badges */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 space-y-4">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Achievement Badges ({profile.badges.length} / {BADGE_DEFINITIONS.length})
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BADGE_DEFINITIONS.map((b) => {
                const earned = profile.badges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`p-3 rounded-xl border transition-opacity ${
                      earned
                        ? 'border-amber-500/40 bg-amber-500/10'
                        : 'border-slate-200 dark:border-slate-800 opacity-50'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 font-mono text-xs font-bold flex items-center justify-center text-amber-500 mb-2">
                      {b.symbol}
                    </div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{b.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{b.description}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* App Preferences (always available) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 space-y-4">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
          Preferences
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-3 text-sm">
              {theme === 'dark' ? <Moon className="w-4 h-4 text-violet-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
              <span>Appearance ({theme === 'dark' ? 'Dark Navy' : 'Light Mode'})</span>
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-3.5 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer min-h-[40px]"
            >
              Switch to {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-3 text-sm">
              {soundMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-emerald-500" />}
              <span>Quiz Sound Effects</span>
            </span>
            <button
              type="button"
              onClick={onToggleMute}
              className="px-3.5 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer min-h-[40px]"
            >
              {soundMuted ? 'Muted' : 'Enabled'}
            </button>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-3 text-sm">
              <Bell className="w-4 h-4 text-sky-500" />
              <span>Daily Streak Reminders</span>
            </span>
            <button
              type="button"
              onClick={onToggleNotifications}
              className="px-3.5 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer min-h-[40px]"
            >
              {notificationsEnabled ? 'On' : 'Off'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
