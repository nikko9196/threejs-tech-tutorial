import { useState } from "react";
// Uncomment the line below to use the raw Three.js version of Demo 1, or keep it commented to use the React Three Fiber (R3F) version.
// import Demo1_RotatingCube from "./demo/D1_RotatingCube_RawThree.jsx";
import Demo1_RotatingCube from "./demo/D1_RotatingCube_R3F.jsx";
import Demo2_StatefulBoxes from "./demo/D2_StatefulBoxes.jsx";
import Demo3_InteractiveCube from "./demo/D3_InteractiveCube.jsx";
import Demo4_3DModel from "./demo/D4_3DModel.jsx";
import Demo5_Advanced3D from "./demo/D5_Advanced3D.jsx";

export default function App() {
  const [demo, setDemo] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return Number(params.get("demo")) || 1;
  });

  const renderDemo = () => {
    if (demo === 1) return <Demo1_RotatingCube />;
    if (demo === 2) return <Demo2_StatefulBoxes />;
    if (demo === 3) return <Demo3_InteractiveCube />;
    if (demo === 4) return <Demo4_3DModel />;
    return <Demo5_Advanced3D />;
  };

  const changeDemo = (number) => {
    setDemo(number);
    window.history.replaceState(null, "", `?demo=${number}`);
  };

  const demoDescription = {
    1: "This demo introduces the basic structure of a 3D scene and a simple animation loop.",
    2: "This demo demonstrates how to add simple interaction, reuse a component, and examine local state of 3D objects: Hover over a box to change its colour, and click it to scale it up.",
    3: "This demo introduces OrbitControls for navigating and interacting with the 3D scene: Use the left mouse button to rotate the cube, and the mouse scroll wheel to zoom in or out.",
    4: "This demo demonstrates how to load an external 3D model using the useGLTF hook: Use the left mouse button to rotate the model, the right mouse button to pan the view, and the mouse scroll wheel to zoom in or out.",
    5: "This advanced demo shows a 3D eye following the mouse pointer. You can use the mouse scroll wheel to zoom in or out.",
  };

  return (
    <div className="app">
      <div className="toolbar">
        <h1>Three.js Tutorial Demos</h1>

        <div className="buttons">
          <button
            className={demo === 1 ? "active" : ""}
            onClick={() => changeDemo(1)}
          >
            Demo 1: Rotating Cube
          </button>
          <button
            className={demo === 2 ? "active" : ""}
            onClick={() => changeDemo(2)}
          >
            Demo 2: Stateful Boxes
          </button>
          <button
            className={demo === 3 ? "active" : ""}
            onClick={() => changeDemo(3)}
          >
            Demo 3: Interactive Cube
          </button>
          <button
            className={demo === 4 ? "active" : ""}
            onClick={() => changeDemo(4)}
          >
            Demo 4: 3D Model
          </button>
          <button
            className={demo === 5 ? "active" : ""}
            onClick={() => changeDemo(5)}
          >
            Demo 5: Advanced 3D
          </button>
        </div>
      </div>

      <div className="demo-description">
        <p>{demoDescription[demo]}</p>
      </div>

      <div>
        {demo === 4 && (
          <p className="model-credit">
            <strong>Model Credit:</strong> Psyduck (싸이덕) by Saksham Tale is
            licensed under Creative Commons Attribution || Snorlax in a pokeball
            by NikkitaFTW is licensed under Creative Commons Attribution.
          </p>
        )}

        {demo === 5 && (
          <p className="model-credit">
            <strong>Model Credit:</strong> EYE by tejincross is licensed under
            Creative Commons Attribution.
          </p>
        )}
      </div>
      <div className="scene-container">{renderDemo()}</div>
    </div>
  );
}
