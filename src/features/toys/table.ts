import type { PieceDraft } from "@/features/toys/pieceSchema";

export const table: PieceDraft[] = [
  { shape: "box", from: [-2.6, 1, -0.8], to: [2.6, 1.2, 0.8], color: "wood" },
  { shape: "box", from: [-2.5, 0, -0.7], to: [-2.2, 1, 0.7], color: "brown" },
  { shape: "box", from: [2.2, 0, -0.7], to: [2.5, 1, 0.7], color: "brown" },
  { shape: "cylinder", from: [-2.3, 1.2, -0.3], to: [-1.7, 1.3, 0.3], color: "dark" },
  { shape: "bar", from: [-2, 1.3, 0], to: [-2, 2.3, 0], color: "dark", thick: 0.08 },
  {
    shape: "sphere",
    from: [-2.25, 2.2, -0.25],
    to: [-1.75, 2.7, 0.25],
    color: "yellow",
    move: "glow",
  },
  { shape: "bar", from: [-0.7, 1.2, 0], to: [-0.7, 2.6, 0], color: "gray", thick: 0.08 },
  {
    shape: "box",
    from: [-1.3, 2.52, 0.08],
    to: [-0.1, 2.68, 0.16],
    color: "coral",
    move: "spin",
  },
  {
    shape: "box",
    from: [-0.78, 2, 0.18],
    to: [-0.62, 3.2, 0.26],
    color: "teal",
    move: "spin",
  },
  { shape: "cup", from: [0.35, 1.2, -0.25], to: [0.85, 1.6, 0.25], color: "orange" },
  {
    shape: "cone",
    from: [0.35, 1.6, -0.2],
    to: [0.85, 2.7, 0.2],
    color: "green",
    move: "sway",
  },
  { shape: "cup", from: [1.55, 1.2, -0.3], to: [2.15, 1.75, 0.3], color: "white" },
  {
    shape: "sphere",
    from: [1.65, 1.8, -0.1],
    to: [1.85, 2, 0.1],
    color: "sky",
    move: "rise",
  },
  {
    shape: "sphere",
    from: [1.85, 1.85, -0.1],
    to: [2.1, 2.1, 0.15],
    color: "sky",
    move: "rise",
  },
];
