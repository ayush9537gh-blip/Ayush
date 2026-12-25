import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { getAvatarById } from '../lib/gamification';

export function AvatarBadge({ avatarId, size = 'md' }: { avatarId: string; size?: 'sm' | 'md' | 'lg' }) {
  const avatar = getAvatarById(avatarId);
  const dims =
    size === 'sm' ? 'w-8 h-8 text-[11px]' : size === 'lg' ? 'w-14 h-14 text-lg' : 'w-10 h-10 text-xs';
  return (
    <div
      className={`${dims} rounded-xl bg-gradient-to-br ${avatar.bg} text-white font-display font-bold flex items-center justify-center shrink-0 select-none`}
      aria-label={avatar.label}
    >
      {avatar.glyph}
    </div>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-950 text-slate-300 p-4 ${className}`}
      >
        <BookOpen className="w-7 h-7 text-amber-400/80" />
        {fallbackTitle && <span className="text-xs font-medium text-center">{fallbackTitle}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
