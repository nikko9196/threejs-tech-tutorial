// This demo introduces OrbitControls for navigating and interacting with the 3D scene.
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function InteractiveCube() {
  /*
  <mesh> represents a 3D object in the scene.
  A mesh combines Geometry (shape) and Material (appearance).
  */
  return (
    <mesh>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  );
}

/*
Main component that renders the 3D scene.
Canvas acts as the container for the Three.js scene.
We can set up the camera perspective, and configure lighting inside Canvas.
*/
export default function D3_InteractiveCube() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 75 }}>
      <color attach="background" args={["#202030"]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 2, 2]} intensity={3} />
      <InteractiveCube />

      {/* OrbitControls allows the user to rotate and zoom the camera using the mouse. */}
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
