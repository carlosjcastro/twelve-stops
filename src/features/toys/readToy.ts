import { limits } from "@/features/toys/limits";
import { pieceSchema } from "@/features/toys/pieceSchema";
import { type PlacedPiece, placePiece } from "@/features/toys/placePiece";
import { settleToy } from "@/features/toys/settleToy";

export interface Toy {
  pieces: PlacedPiece[];
  discarded: number;
}

export function readToy(candidates: readonly unknown[]): Toy {
  const accepted = candidates.slice(0, limits.pieces).flatMap((candidate, index) => {
    const { success, data } = pieceSchema.safeParse(candidate);
    return success ? [placePiece(data, index)] : [];
  });

  return {
    pieces: settleToy(accepted),
    discarded: candidates.length - accepted.length,
  };
}
