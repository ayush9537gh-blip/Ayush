import { useEffect } from 'react';
import { SafeImage } from './AvatarBadge';

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 1950);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060913] text-slate-100 px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(59,130,246,0.16), rgba(124,58,237,0.10) 38%, transparent 68%)',
        }}
      />

      <div className="relative flex flex-col items-center text-center max-w-sm w-full animate-gs-fade">
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border border-amber-400/25 bg-[#0A1020] animate-gs-crest mb-7">
          <SafeImage
            src="/src/assets/images/gurukul_crest_1798037762058.jpg"
            alt="Gurukul Survivor crest"
            className="w-full h-full object-cover"
            fallbackTitle="GS"
          />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-50">
          GURUKUL SURVIVOR
        </h1>
        <p className="mt-2 text-sm text-sky-300/90 font-medium">Learn. Survive. Conquer.</p>

        <div className="mt-6 pt-5 border-t border-slate-800/80 w-48">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-400">MADE BY AYUSH</p>
        </div>

        <div className="mt-8 w-56 h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-amber-400 animate-gs-progress" />
        </div>

        <p className="mt-3 text-xs text-slate-400">Class 11 Maharashtra State Board · English Medium</p>

        <button
          type="button"
          onClick={onFinish}
          className="mt-6 px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
