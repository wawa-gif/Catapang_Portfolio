export const P3_BASE_PATH = '/Catapang_Portfolio';

const SOUND_URLS = {
  move: `${P3_BASE_PATH}/p3/sounds/menu1.wav`,
  select: `${P3_BASE_PATH}/p3/sounds/splash.wav`,
  cancel: `${P3_BASE_PATH}/p3/sounds/plum_softening.wav`,
  openPause: `${P3_BASE_PATH}/p3/sounds/bubbles.wav`,
} as const;

const audioCache: Partial<Record<keyof typeof SOUND_URLS, HTMLAudioElement>> = {};

function playSample(
  key: keyof typeof SOUND_URLS,
  playbackRate: number,
  volume: number,
  enabled: boolean
) {
  if (!enabled || typeof window === 'undefined') return;

  try {
    let baseAudio = audioCache[key];
    if (!baseAudio) {
      baseAudio = new Audio(SOUND_URLS[key]);
      baseAudio.preload = 'auto';
      audioCache[key] = baseAudio;
    }

    const instance = baseAudio.cloneNode(true) as HTMLAudioElement;
    instance.volume = volume;
    instance.playbackRate = playbackRate;
    void instance.play().catch(() => {
      // Autoplay blocked before user gesture
    });
  } catch {
    // Audio playback unavailable
  }
}

export function playMoveSfx(enabled: boolean) {
  playSample('move', 1.0, 0.42, enabled);
}

export function playSelectSfx(enabled: boolean) {
  playSample('select', 4.0, 0.45, enabled);
}

export function playCancelSfx(enabled: boolean) {
  playSample('cancel', 0.9, 0.45, enabled);
}

export function playOpenPauseSfx(enabled: boolean) {
  playSample('openPause', 1.7, 0.48, enabled);
}

export function playDarkHourSfx(enabled: boolean) {
  playSample('openPause', 1.15, 0.5, enabled);
}
