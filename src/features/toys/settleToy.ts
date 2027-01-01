import { getBounds } from "@/features/toys/getBounds";
import type { PlacedPiece } from "@/features/toys/placePiece";
import { combine, scale, type Vector } from "@/features/toys/vector";

const ROOM: Vector = [4.8, 3.7, 3];
const LARGEST_GROWTH = 1.8;

export function settleToy(pieces: readonly PlacedPiece[]): PlacedPiece[] {
  if (pieces.length === 0) return [];

  const { min, max } = getBounds(pieces);
  const size = combine(max, min, (end, start) => end - start);
  const growth = Math.min(
    LARGEST_GROWTH,
    ...combine(ROOM, size, (room, side) => room / side),
  );
  const base: Vector = [(min[0] + max[0]) / 2, min[1], (min[2] + max[2]) / 2];

  return pieces.map((piece) => ({
    ...piece,
    center: scale(
      combine(piece.center, base, (center, origin) => center - origin),
      growth,
    ),
    size: scale(piece.size, growth),
  }));
}
