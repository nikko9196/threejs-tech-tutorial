// This demo sets up a simple 3D scene with a rotating cube using raw Three.js.
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Demo1RawThreeCube() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mountElement = mountRef.current;

    // Create the Scene:
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#202030");

    // Create Camera:
    const camera = new THREE.PerspectiveCamera(
      75,
      mountElement.clientWidth / mountElement.clientHeight,
      0.1,
      1000,
    );
    camera.position.z = 6;

    // Create Renderer:
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountElement.clientWidth, mountElement.clientHeight);
    mountElement.appendChild(renderer.domElement);

    // Define Geometry + Material:
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const material = new THREE.MeshStandardMaterial({ color: "orange" });

    // Create Mesh from Geometry and Material, and add it to the Scene:
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // Configure Lighting and add it to the Scene:
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
    directionalLight.position.set(2, 2, 2);
    scene.add(directionalLight);

    // Animation loop:
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handling
    const handleResize = () => {
      const width = mountElement.clientWidth;
      const height = mountElement.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);

      geometry.dispose();
      material.dispose();
      renderer.dispose();

      if (mountElement.contains(renderer.domElement)) {
        mountElement.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}
