// Original procedural Web Audio synthesizer for optional UI SFX.
// Audio remains muted by default until explicitly enabled by the user.

let audioCtx: AudioContext | null = null;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  try {
    if (!audioCtx) {
      audioCtx = new Ctor();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function triggerTone(
  startHz: number,
  endHz: number,
  durationSec: number,
  wave: OscillatorType,
  gainPeak: number,
  delaySec = 0
) {
  const ctx = ensureContext();
  if (!ctx) return;

  try {
    const t0 = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(startHz, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endHz), t0 + durationSec);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + durationSec + 0.01);
  } catch {
    // Ignore restricted audio state
  }
}

export function playNavMove(enabled: boolean) {
  if (!enabled) return;
  triggerTone(680, 960, 0.05, 'triangle', 0.032);
}

export function playNavSelect(enabled: boolean) {
  if (!enabled) return;
  triggerTone(540, 860, 0.065, 'triangle', 0.042, 0);
  triggerTone(860, 1280, 0.09, 'sine', 0.036, 0.04);
}

export function playNavBack(enabled: boolean) {
  if (!enabled) return;
  triggerTone(620, 340, 0.08, 'triangle', 0.038);
}
