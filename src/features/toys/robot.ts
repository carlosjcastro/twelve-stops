import type { PieceDraft } from "@/features/toys/pieceSchema";

export const robot: PieceDraft[] = [
  { shape: "box", from: [-0.7, 0, -0.3], to: [-0.2, 0.8, 0.3], color: "gray" },
  { shape: "box", from: [0.2, 0, -0.3], to: [0.7, 0.8, 0.3], color: "gray" },
  { shape: "box", from: [-0.9, 0.8, -0.5], to: [0.9, 2.3, 0.5], color: "teal" },
  { shape: "box", from: [-0.5, 1.2, 0.5], to: [0.5, 1.9, 0.6], color: "cream" },
  {
    shape: "disc",
    from: [-0.35, 1.4, 0.6],
    to: [-0.05, 1.7, 0.7],
    color: "coral",
    move: "glow",
  },
  {
    shape: "disc",
    from: [0.05, 1.4, 0.6],
    to: [0.35, 1.7, 0.7],
    color: "yellow",
    move: "glow",
  },
  { shape: "bar", from: [-0.9, 2, 0], to: [-1.4, 1.1, 0.2], color: "gray", thick: 0.3 },
  { shape: "bar", from: [0.9, 2, 0], to: [1.4, 1.1, 0.2], color: "gray", thick: 0.3 },
  { shape: "cylinder", from: [-0.2, 2.3, -0.2], to: [0.2, 2.5, 0.2], color: "gray" },
  { shape: "box", from: [-0.7, 2.5, -0.45], to: [0.7, 3.4, 0.45], color: "teal" },
  { shape: "sphere", from: [-0.4, 2.8, 0.35], to: [-0.1, 3.1, 0.6], color: "yellow" },
  { shape: "sphere", from: [0.1, 2.8, 0.35], to: [0.4, 3.1, 0.6], color: "yellow" },
  { shape: "box", from: [-0.3, 2.6, 0.45], to: [0.3, 2.7, 0.55], color: "dark" },
  { shape: "bar", from: [0, 3.35, 0], to: [0.3, 3.85, 0], color: "gray", thick: 0.1 },
  { shape: "sphere", from: [0.15, 3.75, -0.15], to: [0.45, 4.05, 0.15], color: "coral" },
];
