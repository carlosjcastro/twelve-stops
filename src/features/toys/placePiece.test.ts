import { expect, test } from "vitest";
import { type PieceDraft, pieceSchema } from "@/features/toys/pieceSchema";
import { placePiece } from "@/features/toys/placePiece";

function place(draft: Partial<PieceDraft>) {
  return placePiece(
    pieceSchema.parse({
      shape: "box",
      from: [0, 0, 0],
      to: [2, 4, 1],
      color: "teal",
      ...draft,
    }),
    0,
  );
}

test("fills the space between two corners", () => {
  const { center, size } = place({});

  expect(center).toEqual([1, 2, 0.5]);
  expect(size).toEqual([2, 4, 1]);
});

test("gives the same result whichever corner comes first", () => {
  expect(place({ from: [2, 4, 1], to: [0, 0, 0] })).toEqual(place({}));
});

test("keeps flat pieces thick enough to be seen", () => {
  expect(place({ to: [2, 4, 0] }).size).toEqual([2, 4, 0.04]);
});

test("stretches a bar from one point to the other", () => {
  const { center, size, direction } = place({ shape: "bar", to: [3, 4, 0], thick: 0.2 });

  expect(center).toEqual([1.5, 2, 0]);
  expect(size).toEqual([0.2, 5, 0.2]);
  expect(direction[0]).toBeCloseTo(0.6);
  expect(direction[1]).toBeCloseTo(0.8);
});

test("leans to the left when the angle is positive", () => {
  const { direction } = place({ lean: 90 });

  expect(direction[0]).toBeCloseTo(-1);
  expect(direction[1]).toBeCloseTo(0);
});
