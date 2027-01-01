import { expect, test } from "vitest";
import { getBounds } from "@/features/toys/getBounds";
import { limits } from "@/features/toys/limits";
import { readToy } from "@/features/toys/readToy";
import { robot } from "@/features/toys/robot";

const box = { shape: "box", from: [3, 2, 1], to: [5, 3, 2], color: "teal" };

test("reads every piece of a complete toy", () => {
  const { pieces, discarded } = readToy(robot);

  expect(pieces).toHaveLength(robot.length);
  expect(discarded).toBe(0);
});

test("sets the toy on the ground and centers it", () => {
  const { min, max } = getBounds(readToy([box]).pieces);

  expect(min[1]).toBeCloseTo(0);
  expect(min[0] + max[0]).toBeCloseTo(0);
  expect(min[2] + max[2]).toBeCloseTo(0);
});

test("shrinks a toy that is too tall", () => {
  const { min, max } = getBounds(
    readToy([{ ...box, from: [0, 0, 0], to: [1, 8, 1] }]).pieces,
  );

  expect(max[1] - min[1]).toBeCloseTo(3.7);
});

test("doesn't blow up a tiny toy to fill the stage", () => {
  const { min, max } = getBounds(
    readToy([{ ...box, from: [0, 0, 0], to: [0.5, 0.5, 0.5] }]).pieces,
  );

  expect(max[1] - min[1]).toBeCloseTo(0.9);
});

test.each([
  ["an unknown shape", { ...box, shape: "castle" }],
  ["a color outside the palette", { ...box, color: "#ff0000" }],
  ["a corner out of reach", { ...box, to: [500, 3, 2] }],
  ["a missing coordinate", { ...box, to: [5, 3] }],
  ["a number written as text", { ...box, from: ["3", 2, 1] }],
  ["a side that is too long", { ...box, from: [-6, 0, 0], to: [8, 1, 1] }],
  ["a bar without thickness", { ...box, shape: "bar" }],
  ["something that isn't a piece", "<script>alert(1)</script>"],
  ["nothing at all", null],
])("leaves out %s and keeps the rest", (_reason, broken) => {
  const { pieces, discarded } = readToy([broken, box]);

  expect(pieces).toHaveLength(1);
  expect(discarded).toBe(1);
});

test("stops at the maximum number of pieces", () => {
  const { pieces, discarded } = readToy(Array(limits.pieces + 12).fill(box));

  expect(pieces).toHaveLength(limits.pieces);
  expect(discarded).toBe(12);
});

test("accepts a toy without pieces", () => {
  expect(readToy([])).toEqual({ pieces: [], discarded: 0 });
});
