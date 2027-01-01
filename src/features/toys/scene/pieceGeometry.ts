import {
  type BufferGeometry,
  ConeGeometry,
  CylinderGeometry,
  SphereGeometry,
  TorusGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { Shape } from "@/features/toys/pieceSchema";
import type { Vector } from "@/features/toys/vector";

const RING_TUBE = 0.08;
const EDGE = 0.07;

const rod = new CylinderGeometry(0.5, 0.5, 1, 32);

export const unitGeometries: Record<Exclude<Shape, "box">, BufferGeometry> = {
  bar: rod,
  cylinder: rod,
  cup: new CylinderGeometry(0.5, 0.34, 1, 32),
  cone: new ConeGeometry(0.5, 1, 32),
  sphere: new SphereGeometry(0.5, 28, 20),
  disc: rod.clone().rotateX(Math.PI / 2),
  ring: new TorusGeometry(0.5 - RING_TUBE, RING_TUBE, 14, 40),
};

export function createBox([width, height, depth]: Vector): BufferGeometry {
  const radius = Math.min(EDGE, width / 2.2, height / 2.2, depth / 2.2);
  return new RoundedBoxGeometry(width, height, depth, 3, radius);
}

export function getScale(shape: Shape, [width, height, depth]: Vector): Vector {
  if (shape === "box") return [1, 1, 1];
  if (shape === "ring") return [width, height, Math.max(0.3, depth / (RING_TUBE * 2))];
  return [width, height, depth];
}
