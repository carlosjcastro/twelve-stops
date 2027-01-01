import { Canvas } from "@react-three/fiber";
import type { PlacedPiece } from "@/features/toys/placePiece";
import { PieceMesh } from "@/features/toys/scene/PieceMesh";

interface ToySceneProps {
  pieces: readonly PlacedPiece[];
}

export default function ToyScene({ pieces }: ToySceneProps) {
  return (
    <Canvas
      flat
      shadows="percentage"
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ position: [2.6, 3.2, 10], fov: 28 }}
      onCreated={({ camera }) => camera.lookAt(0, 1.7, 0)}
    >
      <hemisphereLight args={["#ffffff", "#c9b6a0", 1.6]} />
      <directionalLight
        castShadow
        color="#fff3d6"
        intensity={2.4}
        position={[-4, 9, 7]}
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.03}
      />
      <group>
        {pieces.map((piece) => (
          <PieceMesh key={piece.id} piece={piece} />
        ))}
      </group>
      <mesh receiveShadow rotation-x={-Math.PI / 2}>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.18} />
      </mesh>
    </Canvas>
  );
}
