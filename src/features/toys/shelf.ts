import type { PieceDraft } from "@/features/toys/pieceSchema";

export const shelf: PieceDraft[] = [
  { shape: "box", from: [-2.6, 0, -0.5], to: [-2.4, 3.6, 0.5], color: "wood" },
  { shape: "box", from: [2.4, 0, -0.5], to: [2.6, 3.6, 0.5], color: "wood" },
  { shape: "box", from: [-2.4, 0.1, -0.5], to: [2.4, 0.3, 0.5], color: "wood" },
  { shape: "box", from: [-2.4, 1.9, -0.5], to: [2.4, 2.1, 0.5], color: "wood" },
  { shape: "box", from: [-2.1, 0.3, -0.4], to: [-1.3, 1.1, 0.4], color: "teal" },
  { shape: "cylinder", from: [-0.9, 0.3, -0.35], to: [-0.2, 1.3, 0.35], color: "coral" },
  { shape: "cup", from: [0.2, 0.3, -0.4], to: [1, 1.2, 0.4], color: "yellow" },
  { shape: "cone", from: [1.3, 0.3, -0.4], to: [2.1, 1.4, 0.4], color: "green" },
  { shape: "sphere", from: [-2.1, 2.1, -0.4], to: [-1.3, 2.9, 0.4], color: "red" },
  { shape: "disc", from: [-0.95, 2.1, -0.1], to: [-0.15, 2.9, 0.1], color: "violet" },
  { shape: "ring", from: [0.2, 2.1, -0.1], to: [1, 2.9, 0.1], color: "blue" },
  {
    shape: "bar",
    from: [1.35, 2.15, 0],
    to: [2.05, 3.1, 0],
    color: "orange",
    thick: 0.16,
  },
];
