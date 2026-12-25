import { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import {
  AVATAR_OPTIONS,
  USERNAME_PATTERN,
  sanitizeDisplayName,
  sanitizeUsername,
} from '../lib/gamification';
import { AvatarBadge } from './AvatarBadge';

interface Props {
  initialName: string;
  defaultUsername: string;
  referredBy?: string;
  onComplete: (payload: { displayName: string; username: string; avatarId: string; referredBy?: string }) => Promise<string | null>;
  onCancel?: () => void;
}

export function ProfileSetupModal({ initialName, defaultUsername, referredBy, onComplete, onCancel }: Props) {
  const [displayName, setDisplayName] = useState(initialName);
  const [username, setUsername] = useState(sanitizeUsername(defaultUsername || 'student'));
  const [avatarId, setAvatarId] = useState(AVATAR_OPTIONS[0].id);
  const [inviteCode, setInviteCode] = useState(referredBy || '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeDisplayName(displayName);
    const cleanUser = sanitizeUsername(username);
    if (cleanName.length < 2) {
      setError('Display name must be at least 2 characters.');
      return;
    }
    if (!USERNAME_PATTERN.test(cleanUser)) {
      setError('Username must be 3–24 lowercase letters, numbers, or underscores.');
      return;
    }
    setError(null);
    setSaving(true);
    const err = await onComplete({
      displayName: cleanName,
      username: cleanUser,
      avatarId,
      referredBy: inviteCode.trim().slice(0, 24) || undefined,
    });
    setSaving(false);
    if (err) setError(err);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-6 space-y-5 animate-gs-fade max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              Create your student profile
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Your email stays private. Only your display name, username, and avatar appear on the leaderboard.
            </p>
          </div>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close"
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Display name</span>
            <input
              type="text"
              required
              maxLength={40}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g. Aarav Kulkarni"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Unique username</span>
            <input
              type="text"
              required
              maxLength={24}
              value={username}
              onChange={(e) => setUsername(sanitizeUsername(e.target.value))}
              placeholder="e.g. aarav_xi"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
            />
            <span className="block text-[11px] text-slate-500">Lowercase letters, numbers, and underscores only.</span>
          </label>

          <div className="space-y-2">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Choose avatar</span>
            <div className="grid grid-cols-4 gap-2.5">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => setAvatarId(av.id)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-colors cursor-pointer ${
                    avatarId === av.id
                      ? 'border-amber-500 bg-amber-500/10'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  <AvatarBadge avatarId={av.id} size="md" />
                </button>
              ))}
            </div>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Invite code <span className="text-slate-500 font-normal">(optional)</span>
            </span>
            <input
              type="text"
              maxLength={24}
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder="Friend’s referral code"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
            />
          </label>

          {error && (
            <p className="text-xs text-rose-500 font-medium">{error}</p>
          )}

          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Progress syncs securely to Cloud Firestore with anti-cheat XP caps.</span>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            {saving ? 'Creating profile...' : 'Save and Start Learning'}
          </button>
        </form>
      </div>
    </div>
  );
}
