import { useEffect, useMemo } from "react";
import { Quaternion, Vector3 } from "three";
import { palette } from "@/features/toys/palette";
import type { PlacedPiece } from "@/features/toys/placePiece";
import { createBox, getScale, unitGeometries } from "@/features/toys/scene/pieceGeometry";

const UP = new Vector3(0, 1, 0);

interface PieceMeshProps {
  piece: PlacedPiece;
}

function usePieceGeometry({ shape, size }: PlacedPiece) {
  const box = useMemo(() => (shape === "box" ? createBox(size) : null), [shape, size]);

  useEffect(() => () => box?.dispose(), [box]);

  return shape === "box" ? box : unitGeometries[shape];
}

export function PieceMesh({ piece }: PieceMeshProps) {
  const geometry = usePieceGeometry(piece);
  const turn = useMemo(
    () => new Quaternion().setFromUnitVectors(UP, new Vector3(...piece.direction)),
    [piece.direction],
  );

  if (!geometry) return null;

  return (
    <mesh
      castShadow
      receiveShadow
      geometry={geometry}
      position={piece.center}
      quaternion={turn}
      scale={getScale(piece.shape, piece.size)}
    >
      <meshStandardMaterial color={palette[piece.color]} roughness={0.82} />
    </mesh>
  );
}
