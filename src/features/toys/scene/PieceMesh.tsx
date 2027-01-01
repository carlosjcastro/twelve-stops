import { useEffect, useMemo } from "react";
import { Quaternion, Vector3 } from "three";
import { palette } from "@/features/toys/palette";
import type { PlacedPiece } from "@/features/toys/placePiece";
import { createBox, getScale, unitGeometries } from "@/features/toys/scene/pieceGeometry";
import { usePieceMotion } from "@/features/toys/scene/usePieceMotion";
import type { Playback } from "@/features/toys/scene/usePlayback";

const UP = new Vector3(0, 1, 0);

interface PieceMeshProps {
  piece: PlacedPiece;
  playback: Playback;
}

function usePieceGeometry({ shape, size }: PlacedPiece) {
  const box = useMemo(() => (shape === "box" ? createBox(size) : null), [shape, size]);

  useEffect(() => () => box?.dispose(), [box]);

  return shape === "box" ? box : unitGeometries[shape];
}

export function PieceMesh({ piece, playback }: PieceMeshProps) {
  const geometry = usePieceGeometry(piece);
  const { body, material } = usePieceMotion(piece, playback);
  const tilt = useMemo(
    () => new Quaternion().setFromUnitVectors(UP, new Vector3(...piece.direction)),
    [piece.direction],
  );

  if (!geometry) return null;

  const canFade = piece.move === "rise";
  const color = palette[piece.color];

  return (
    <group ref={body} position={piece.center}>
      <mesh
        castShadow={!canFade}
        receiveShadow
        geometry={geometry}
        quaternion={tilt}
        scale={getScale(piece.shape, piece.size)}
      >
        <meshStandardMaterial
          ref={material}
          color={color}
          emissive={color}
          emissiveIntensity={0}
          roughness={0.82}
          transparent={canFade}
        />
      </mesh>
    </group>
  );
}
