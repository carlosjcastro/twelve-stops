import type { PlacedPiece } from "@/features/toys/placePiece";
import { combine, type Vector } from "@/features/toys/vector";

export interface Bounds {
  min: Vector;
  max: Vector;
}

function getReach({ size, direction }: PlacedPiece): Vector {
  const [width, length, depth] = size;

  return combine(direction, [width, width, depth], (along, across) => {
    const lengthwise = Math.abs(along) * length;
    const crosswise = Math.sqrt(Math.max(0, 1 - along ** 2)) * across;
    return (lengthwise + crosswise) / 2;
  });
}

export function getBounds(pieces: readonly PlacedPiece[]): Bounds {
  return pieces.reduce<Bounds>(
    (bounds, piece) => {
      const reach = getReach(piece);
      const min = combine(piece.center, reach, (center, side) => center - side);
      const max = combine(piece.center, reach, (center, side) => center + side);

      return {
        min: combine(bounds.min, min, Math.min),
        max: combine(bounds.max, max, Math.max),
      };
    },
    { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] },
  );
}
