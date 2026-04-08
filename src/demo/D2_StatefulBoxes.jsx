// This demo demonstrates how to add simple interaction, reuse a component, and examine local state of 3D objects.
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";

function RotatingCube(props) {
  const meshRef = useRef();

  // useState is used to store local state for hover and click interactions.
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);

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
  {...props} allows this component to receive properties such as position when it is reused multiple times in the scene.
  */
  return (
    <mesh
      {...props}
      ref={meshRef}
      scale={active ? 1.5 : 1}
      onClick={() => setActive(!active)}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={hovered ? "#de2222" : "orange"} />
    </mesh>
  );
}

/*
Main component that renders the 3D scene.
Canvas acts as the container for the Three.js scene.
We can set up the camera perspective, and configure lighting inside Canvas.
*/
export default function D2_StatefulBoxes() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 75 }}>
      <color attach="background" args={["#202030"]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 2, 2]} intensity={3} />

      {/* Reusing the RotatingCube component with different positions.*/}
      <RotatingCube position={[-2, 0, 0]} />
      <RotatingCube position={[2, 0, 0]} />
    </Canvas>
  );
}
