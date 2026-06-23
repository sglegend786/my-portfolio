import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Sphere() {
  return (
    <mesh rotation={[0.4, 0.2, 0]}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial color="cyan" />
    </mesh>
  );
}

export default function FloatingSphere() {
  return (
    <div style={{ height: "400px" }}>
      <Canvas>
        <ambientLight intensity={2} />
        <directionalLight position={[2, 2, 2]} />
        <Sphere />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}