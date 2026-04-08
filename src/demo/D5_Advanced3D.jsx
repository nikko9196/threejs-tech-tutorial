// This advanced demo shows a 3D eye following the mouse pointer.
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function EyeModel() {
  // useRef is used to keep a reference to the outer group of the 3D model so we can control its rotation.
  const outerRef = useRef();

  // useGLTF loads a GLTF/GLB model and returns the parsed data as a GLTF object.
  const { scene } = useGLTF("/models/Eye.glb");

  /*
  useFrame runs on every rendered frame. 
  Here we use it to update the model rotation so the eye follows the mouse pointer.
  */
  useFrame((state) => {
    if (!outerRef.current) return;

    /*
    state.pointer contains the normalised mouse coordinates in the viewport,
    with values between -1 and 1, where (0, 0) is the center of the screen.
    */
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    /*
    Convert the mouse position into target rotation values.
    pointerX controls horizontal rotation (left/right);
    pointerY controls vertical rotation (up/down).

    Note: Imported 3D models may use different coordinate orientations
    depending on the software used to create them (e.g., Blender or Maya).
    Because of this, the rotation direction may need to be adjusted
    such as inverting the sign of the rotation value.
    */
    const targetY = pointerX * 1.0;
    const targetX = -pointerY * 0.9;

    /*
    THREE.MathUtils.lerp is used to smoothly interpolate between
    the current rotation and the target rotation.
    This prevents the movement from snapping instantly.
    */
    outerRef.current.rotation.y = THREE.MathUtils.lerp(
      outerRef.current.rotation.y,
      targetY,
      0.15,
    );

    outerRef.current.rotation.x = THREE.MathUtils.lerp(
      outerRef.current.rotation.x,
      targetX,
      0.15,
    );

    // Keep the z rotation fixed to prevent unwanted tilting.
    outerRef.current.rotation.z = 0;
  });

  return (
    /* Outer group is used to control the rotation of the entire model 
    (used for the eye-following behaviour).
    */
    <group ref={outerRef} position={[0, 0.5, 0]}>
      {/* 
      Inner group used to correct the original orientation of the model 
      if the imported model is not facing the expected direction.
      */}
      <group rotation={[0, 0, 0]}>
        <primitive object={scene} scale={1} />
      </group>
    </group>
  );
}

/*
Main component that renders the 3D scene.
Canvas acts as the container for the Three.js scene.
We can set up the camera perspective, and configure lighting inside Canvas.
*/
export default function D5_Advanced3D() {
  return (
    <Canvas camera={{ position: [0, 0.5, 8], fov: 50 }}>
      <color attach="background" args={["#202030"]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 4, 5]} intensity={5} />
      <EyeModel />

      {/* OrbitControls allows the user to zoom in/out the camera while disabling rotation and panning. */}
      <OrbitControls enableRotate={false} enablePan={false} enableZoom={true} />
    </Canvas>
  );
}

// Preload the model so it is cached before the component renders.
useGLTF.preload("/models/Eye.glb");
