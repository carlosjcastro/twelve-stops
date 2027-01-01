import { z } from "zod";
import { limits } from "@/features/toys/limits";
import { paletteColors } from "@/features/toys/palette";
import { distance } from "@/features/toys/vector";

export const shapes = [
  "box",
  "cylinder",
  "cup",
  "cone",
  "sphere",
  "disc",
  "ring",
  "bar",
] as const;

export const moves = ["still", "glow", "spin", "sway", "rise"] as const;

const coordinate = z.number().min(limits.coordinate.min).max(limits.coordinate.max);
const point = z.tuple([coordinate, coordinate, coordinate]).readonly();

export const pieceSchema = z
  .object({
    shape: z.enum(shapes),
    from: point,
    to: point,
    color: z.enum(paletteColors),
    thick: z.number().min(0).max(limits.barThickness.max).default(0),
    lean: z.number().min(limits.lean.min).max(limits.lean.max).default(0),
    move: z.enum(moves).default("still"),
  })
  .refine(({ from, to }) =>
    from.every((start, axis) => Math.abs((to[axis] ?? start) - start) <= limits.side.max),
  )
  .refine(
    ({ shape, from, to, thick }) =>
      shape !== "bar" ||
      (thick >= limits.barThickness.min && distance(from, to) > limits.barLength.min),
  );

export type Shape = (typeof shapes)[number];
export type Move = (typeof moves)[number];
export type PieceDraft = z.input<typeof pieceSchema>;
export type Piece = z.output<typeof pieceSchema>;
