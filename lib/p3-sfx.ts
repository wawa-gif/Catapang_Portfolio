let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function playTone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  type: OscillatorType = 'triangle',
  volume = 0.045,
  delaySec = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), start + durationSec);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + durationSec + 0.01);
  } catch {
    // Ignore audio context blocks
  }
}

export function playMoveSfx(enabled: boolean) {
  if (!enabled) return;
  playTone(740, 1080, 0.055, 'triangle', 0.035);
}

export function playSelectSfx(enabled: boolean) {
  if (!enabled) return;
  playTone(620, 980, 0.075, 'triangle', 0.05, 0);
  playTone(980, 1480, 0.11, 'sine', 0.045, 0.045);
}

export function playCancelSfx(enabled: boolean) {
  if (!enabled) return;
  playTone(680, 360, 0.09, 'triangle', 0.045);
}

export function playDarkHourSfx(enabled: boolean) {
  if (!enabled) return;
  playTone(220, 110, 0.24, 'sawtooth', 0.03, 0);
  playTone(880, 660, 0.22, 'sine', 0.04, 0.04);
}
