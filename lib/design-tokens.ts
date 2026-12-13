export const P3_COLORS = {
  deepNavy: '#020B24',
  darkBlue: '#061C54',
  electricBlue: '#0055FF',
  brightBlue: '#008CFF',
  cyan: '#00D9FF',
  lightCyan: '#8CEAFF',
  white: '#FFFFFF',
  black: '#050505',
  accentRed: '#FF304F',
} as const;

export const P3_MOTION = {
  easing: [0.22, 1, 0.36, 1] as const,
  entranceDuration: 0.72,
  sectionTransitionDuration: 0.32,
  cursorSnapDuration: 0.08,
  twitchPeriodSeconds: 1.25,
  staggerStep: 0.045,
} as const;

export const P3_BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;
