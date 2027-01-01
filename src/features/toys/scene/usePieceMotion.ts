import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, MeshStandardMaterial } from "three";
import type { PlacedPiece } from "@/features/toys/placePiece";
import { getPose } from "@/features/toys/scene/getPose";
import type { Playback } from "@/features/toys/scene/usePlayback";

export function usePieceMotion({ id, move, center }: PlacedPiece, playback: Playback) {
  const body = useRef<Group>(null);
  const material = useRef<MeshStandardMaterial>(null);

  useFrame(() => {
    if (move === "still" || !body.current || !material.current) return;

    const pose = getPose(move, playback.current, id);
    body.current.rotation.z = pose.turn;
    body.current.position.y = center[1] + pose.lift;
    material.current.opacity = pose.opacity;
    material.current.emissiveIntensity = pose.glow;
  });

  return { body, material };
}
