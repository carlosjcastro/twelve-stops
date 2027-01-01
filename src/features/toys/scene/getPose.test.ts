import { expect, test } from "vitest";
import { moves } from "@/features/toys/pieceSchema";
import { getPose, PLAY_SECONDS } from "@/features/toys/scene/getPose";

const rest = { turn: 0, lift: 0, opacity: 1, glow: 0 };
const middle = PLAY_SECONDS / 2;

test.each(moves)("leaves a piece that can %s as it was when it ends", (move) => {
  expect(getPose(move, 0, 3)).toEqual(rest);
  expect(getPose(move, PLAY_SECONDS, 3)).toEqual(rest);
});

test("never moves a still piece", () => {
  expect(getPose("still", middle, 3)).toEqual(rest);
});

test("lights up a piece that glows without moving it", () => {
  const { glow, turn, lift } = getPose("glow", middle, 3);

  expect(glow).toBeGreaterThan(0.5);
  expect([turn, lift]).toEqual([0, 0]);
});

test("completes whole turns when a piece spins", () => {
  expect(getPose("spin", middle, 3).turn).toBeCloseTo(Math.PI * 2);
});

test("sways gently to both sides", () => {
  const turns = Array.from({ length: 40 }, (_, step) => {
    return getPose("sway", (step / 40) * PLAY_SECONDS, 3).turn;
  });

  expect(Math.min(...turns)).toBeLessThan(-0.05);
  expect(Math.max(...turns)).toBeGreaterThan(0.05);
  expect(Math.max(...turns.map(Math.abs))).toBeLessThanOrEqual(0.13);
});

test("fades a piece as it rises", () => {
  const low = getPose("rise", 1, 0);
  const high = getPose("rise", 1.8, 0);

  expect(high.lift).toBeGreaterThan(low.lift);
  expect(high.opacity).toBeLessThan(low.opacity);
});
