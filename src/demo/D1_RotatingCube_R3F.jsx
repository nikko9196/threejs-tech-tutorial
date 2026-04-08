// This demo sets up a simple 3D scene with a rotating cube using React Three Fiber.
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function RotatingCube() {
  const meshRef = useRef();

  /*
  useFrame runs on every rendered frame. 
  It allows us to update properties of objects continuously,
  similar to the animation loop in raw Three.js (requestAnimationFrame).
  */
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  /*
  <mesh> represents a 3D object in the scene.
  A mesh combines Geometry (shape) and Material (appearance).
  */
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

/*
Main component that renders the 3D scene.
Canvas acts as the container for the Three.js scene.
We can set up the camera perspective, and configure lighting inside Canvas.
*/
export default function D1_RotatingCube() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 75 }}>
      <color attach="background" args={["#202030"]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 2, 2]} intensity={3} />
      <RotatingCube />
    </Canvas>
  );
}
