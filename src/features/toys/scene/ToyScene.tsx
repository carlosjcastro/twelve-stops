import { Canvas } from "@react-three/fiber";
import { Framing } from "@/features/toys/scene/Framing";
import { ToyModel, type ToyModelProps } from "@/features/toys/scene/ToyModel";

export default function ToyScene(props: ToyModelProps) {
  return (
    <Canvas
      flat
      shadows="percentage"
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ position: [2.6, 3.2, 10], fov: 28 }}
    >
      <Framing />
      <hemisphereLight args={["#ffffff", "#c9b6a0", 1.6]} />
      <directionalLight
        castShadow
        color="#fff3d6"
        intensity={2.4}
        position={[-4, 9, 7]}
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.03}
      />
      <ToyModel {...props} />
      <mesh receiveShadow rotation-x={-Math.PI / 2}>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.18} />
      </mesh>
    </Canvas>
  );
}
