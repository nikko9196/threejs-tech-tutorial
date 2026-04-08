// This demo demonstrates how to load an external 3D model using the useGLTF hook.
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Model() {
  // useGLTF loads a GLTF/GLB model and returns the parsed data as a GLTF object.
  const gltf = useGLTF("/models/Psyduck.glb");

  /* 
  <primitive> allows React Three Fiber to render native Three.js objects.
  Here we pass gltf.scene (the loaded model) directly into the scene.
  */
  return (
    <primitive
      object={gltf.scene}
      scale={1}
      position={[0, 0, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

/*
Main component that renders the 3D scene.
Canvas acts as the container for the Three.js scene.
We can set up the camera perspective, and configure lighting inside Canvas.
*/
export default function D4_3DModel() {
  return (
    <Canvas camera={{ position: [0, 1, 6], fov: 60 }}>
      <color attach="background" args={["#202030"]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 4, 3]} intensity={3} />
      <Model />

      {/* OrbitControls allows the user to rotate and zoom the camera, and pan the 3D object using the mouse. */}
      <OrbitControls />
    </Canvas>
  );
}
