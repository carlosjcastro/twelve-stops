import type { PlacedPiece } from "@/features/toys/placePiece";
import { PieceMesh } from "@/features/toys/scene/PieceMesh";
import { usePlayback } from "@/features/toys/scene/usePlayback";
import { usePrefersReducedMotion } from "@/features/toys/scene/usePrefersReducedMotion";

const LARGEST_SLIP = 6;

export interface ToyModelProps {
  pieces: readonly PlacedPiece[];
  turn: number;
  touches: number;
  onTouch: () => void;
}

function keepOnlyLight(piece: PlacedPiece): PlacedPiece {
  return piece.move === "glow" ? piece : { ...piece, move: "still" };
}

export function ToyModel({ pieces, turn, touches, onTouch }: ToyModelProps) {
  const playback = usePlayback(touches);
  const prefersReducedMotion = usePrefersReducedMotion();
  const visiblePieces = prefersReducedMotion ? pieces.map(keepOnlyLight) : pieces;

  return (
    <group
      rotation-y={(turn * Math.PI) / 180}
      onClick={(event) => {
        event.stopPropagation();
        if (event.delta <= LARGEST_SLIP) onTouch();
      }}
    >
      {visiblePieces.map((piece) => (
        <PieceMesh key={piece.id} piece={piece} playback={playback} />
      ))}
    </group>
  );
}
