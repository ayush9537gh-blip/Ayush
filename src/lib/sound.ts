let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctor) {
      audioCtx = new Ctor();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0
): void {
  const ctx = getCtx();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const soundFx = {
  tap(muted: boolean) {
    if (muted) return;
    playTone(520, 0.06, 'triangle', 0.04);
  },
  correct(muted: boolean) {
    if (muted) return;
    playTone(587.33, 0.12, 'sine', 0.07, 0);
    playTone(880, 0.18, 'sine', 0.08, 0.08);
  },
  wrong(muted: boolean) {
    if (muted) return;
    playTone(240, 0.14, 'sawtooth', 0.045, 0);
    playTone(190, 0.18, 'sawtooth', 0.04, 0.1);
  },
  chapterClear(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.14, 'triangle', 0.08, 0);
    playTone(659.25, 0.14, 'triangle', 0.08, 0.09);
    playTone(783.99, 0.16, 'triangle', 0.08, 0.18);
    playTone(1046.5, 0.34, 'sine', 0.09, 0.27);
  },
};
