import {Easing} from 'remotion';

export const tokens = {
  colors: {
    bg: '#121415',
    surface: '#1c1e20',
    surfaceAlt: '#23272a',
    surfaceStrong: '#1b1f22',
    text: '#f4f0e8',
    textStrong: '#ffffff',
    muted: '#aab2b7',
    dim: '#888888',
    accent: '#5fc8b8',
    accentDeep: '#034f46',
    accentSoft: 'rgba(95, 200, 184, 0.1)',
    warn: '#e6b450',
    border: 'rgba(244, 240, 232, 0.08)',
    borderStrong: 'rgba(244, 240, 232, 0.16)'
  },
  spring: {
    gentle: {damping: 18, stiffness: 90} as const,
    snappy: {damping: 14, stiffness: 110} as const,
    bouncy: {damping: 12, stiffness: 140} as const,
    soft: {damping: 20, stiffness: 80} as const
  }
};

export const easings = {
  inOutCubic: Easing.inOut(Easing.cubic),
  outCubic: Easing.out(Easing.cubic),
  inOutQuart: Easing.inOut(Easing.cubic),
  outBack: Easing.out((t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  })
};
