import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useRef } from "react";
import { PLAY_SECONDS } from "@/features/toys/scene/getPose";

const LONGEST_STEP = 0.05;

export type Playback = RefObject<number>;

export function usePlayback(touches: number): Playback {
  const seconds = useRef(PLAY_SECONDS);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (touches === 0) return;
    seconds.current = 0;
    invalidate();
  }, [touches, invalidate]);

  useFrame((_state, delta) => {
    if (seconds.current >= PLAY_SECONDS) return;
    seconds.current += Math.min(delta, LONGEST_STEP);
    invalidate();
  });

  return seconds;
}
