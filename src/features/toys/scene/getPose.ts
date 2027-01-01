import type { Move } from "@/features/toys/pieceSchema";

export interface Pose {
  turn: number;
  lift: number;
  opacity: number;
  glow: number;
}

export const PLAY_SECONDS = 4;

const FADE_IN_SECONDS = 0.25;
const FADE_OUT_SECONDS = 0.8;
const FULL_TURNS = 2;

const rest: Pose = { turn: 0, lift: 0, opacity: 1, glow: 0 };

function getStrength(seconds: number): number {
  return Math.min(
    1,
    seconds / FADE_IN_SECONDS,
    (PLAY_SECONDS - seconds) / FADE_OUT_SECONDS,
  );
}

function easeInOut(progress: number): number {
  return (1 - Math.cos(progress * Math.PI)) / 2;
}

const poses: Record<Move, (seconds: number, id: number) => Partial<Pose>> = {
  still: () => ({}),
  glow: (seconds) => ({
    glow: getStrength(seconds) * (0.9 + Math.sin(seconds * 5) * 0.15),
  }),
  spin: (seconds) => ({
    turn: easeInOut(seconds / PLAY_SECONDS) * FULL_TURNS * Math.PI * 2,
  }),
  sway: (seconds, id) => ({
    turn: getStrength(seconds) * Math.sin(seconds * 6 + id) * 0.13,
  }),
  rise: (seconds, id) => {
    const height = (seconds * 0.5 + id * 0.37) % 1;
    const strength = getStrength(seconds);
    return { lift: strength * height * 1.3, opacity: 1 - strength * height * 0.95 };
  },
};

export function getPose(move: Move, seconds: number, id: number): Pose {
  const isPlaying = seconds > 0 && seconds < PLAY_SECONDS;
  return isPlaying ? { ...rest, ...poses[move](seconds, id) } : rest;
}
