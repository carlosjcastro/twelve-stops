import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";

const NARROWEST_RATIO = 1.25;
const TOY_MIDDLE = 1.7;

export function Framing() {
  const camera = useThree((state) => state.camera);
  const ratio = useThree(({ size }) => size.width / size.height);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    camera.zoom = Math.min(1, ratio / NARROWEST_RATIO);
    camera.lookAt(0, TOY_MIDDLE, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, ratio, invalidate]);

  return null;
}
