export const limits = {
  pieces: 28,
  coordinate: { min: -6, max: 8 },
  lean: { min: -360, max: 360 },
  barThickness: { min: 0.02, max: 4 },
  barLength: { min: 0.02 },
  side: { min: 0.04, max: 9 },
} as const;
