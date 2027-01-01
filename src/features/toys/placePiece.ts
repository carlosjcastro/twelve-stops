import { limits } from "@/features/toys/limits";
import type { PaletteColor } from "@/features/toys/palette";
import type { Move, Piece, Shape } from "@/features/toys/pieceSchema";
import { combine, distance, scale, type Vector } from "@/features/toys/vector";

export interface PlacedPiece {
  id: number;
  shape: Shape;
  color: PaletteColor;
  move: Move;
  center: Vector;
  size: Vector;
  direction: Vector;
}

function getMiddle({ from, to }: Piece): Vector {
  return combine(from, to, (start, end) => (start + end) / 2);
}

function placeBar(piece: Piece): Pick<PlacedPiece, "size" | "direction"> {
  const length = distance(piece.from, piece.to);
  const path = combine(piece.from, piece.to, (start, end) => end - start);

  return {
    size: [piece.thick, length, piece.thick],
    direction: scale(path, 1 / length),
  };
}

function placeSolid(piece: Piece): Pick<PlacedPiece, "size" | "direction"> {
  const angle = (piece.lean * Math.PI) / 180;

  return {
    size: combine(piece.from, piece.to, (start, end) =>
      Math.max(limits.side.min, Math.abs(end - start)),
    ),
    direction: [-Math.sin(angle), Math.cos(angle), 0],
  };
}

export function placePiece(piece: Piece, id: number): PlacedPiece {
  const { shape, color, move } = piece;
  const placement = shape === "bar" ? placeBar(piece) : placeSolid(piece);

  return { id, shape, color, move, center: getMiddle(piece), ...placement };
}
