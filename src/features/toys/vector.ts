export type Vector = readonly [x: number, y: number, z: number];

export function combine(
  a: Vector,
  b: Vector,
  operation: (a: number, b: number) => number,
): Vector {
  return [operation(a[0], b[0]), operation(a[1], b[1]), operation(a[2], b[2])];
}

export function scale([x, y, z]: Vector, factor: number): Vector {
  return [x * factor, y * factor, z * factor];
}

export function distance(a: Vector, b: Vector): number {
  return Math.hypot(...combine(a, b, (from, to) => to - from));
}
