# THREE.JS TUTORIAL DEMOS

![Screenshot of Demo 4 with Psyduck 3D Model](public/thumbnails/Three.js-tutorial-demo-4a.png)

## Introduction

This project is a technical tutorial demonstrating how to use the Three.js library with React Three Fiber (R3F).

Three.js is a JavaScript library that simplifies working with WebGL by providing higher-level abstractions for creating 3D scenes. React Three Fiber (R3F) is a React renderer for Three.js that allows developers to build and manage 3D scenes using React components and hooks.

The goal of this project is to help developers understand the fundamentals of 3D rendering in React, from basic concepts to more advanced interactions and model loading.

**The app includes:**

- Five interactive demos that progressively introduce key Three.js and R3F concepts, from basic scene setup to advanced interactions with external 3D models.
- Well-commented code in each demo to clearly explain the logic and implementation steps.
- Three `.glb` 3D model files located in the `public/models` folder, which can be used for experimenting with model loading (especially in Demo 4 and Demo 5).

## Demos:

The tech tutorial includes the following demos:

- **Demo 1 - Rotating Cube:**
  This demo introduces the basic structure of a 3D scene and a simple animation loop.
- **Demo 2 - Stateful Boxes:**
  This demo demonstrates how to add simple interaction, reuse a component, and examine local state of 3D objects.
- **Demo 3 - Interactive Cube:**
  This demo introduces OrbitControls for navigating and interacting with the 3D scene.
- **Demo 4 - 3D Model:**
  This demo demonstrates how to load an external 3D model using the useGLTF hook.
- **Demo 5 - Advanced 3D:**
  This advanced demo shows an advanced interaction where a 3D eye model follows the mouse pointer.

## Getting Started:

To set up and run this project locally, follow the steps below:

1. Clone the repository: `git clone https://github.com/UOA-CS732-S1-2026/cs732-tech-tutorial-nikko9196-1.git`
2. Navigate to the project folder: `cd cs732-tech-tutorial-nikko9196-1`
3. Install dependencies: `npm install` or `npm i`
4. Run the development server: `npm run dev`
5. Open the app in your browser: For example, in this case, it can be `http://localhost:5173/`

## NOTE:

- This project is intended for educational purposes.
- The demos are presented in sequence in the tutorial video, as each demo gradually builds on concepts introduced in the previous ones. However, each demo is self-contained and can still be explored independently. Developers can run and study any demo separately, as each file includes detailed comments explaining the key steps and implementation logic.
- Demo 1 includes two `.jsx` files demonstrating the difference between using raw Three.js and React Three Fiber (R3F) in a React environment. These files allow developers to compare the traditional Three.js setup with the simplified approach provided by R3F.
- Developers can experiment with loading other 3D models in Demo 4 or Demo 5. A large collection of models can be found on: https://sketchfab.com/<br>
  Please note that when using models from external sources, always check the model’s licensing information and remember to properly credit the original creator.
- Different 3D models may have different coordinate orientations depending on how they were created or exported (e.g., from Blender or Maya). As a result, some models may appear rotated or facing the wrong direction when loaded. You may need to manually adjust the model’s rotation (e.g., `rotation={[0, Math.PI, 0]}`) to align it correctly in the scene.

## External Resources:

The following resources were used for learning and reference:

- Three.js Documentation: https://threejs.org/docs/
- React Three Fiber Documentation: https://docs.pmnd.rs/react-three-fiber
- Drei Documentation: https://docs.pmnd.rs/drei

## Credits:

The following 3D models are used in this project and require to credit the authors:

- "Psyduck (싸이덕)" (https://skfb.ly/oRFys) by Saksham Tale is licensed under Creative Commons Attribution (http://creativecommons.org/licenses/by/4.0/).
- "Snorlax in a pokeball" (https://skfb.ly/o9Bpo) by NikkitaFTW is licensed under Creative Commons Attribution (http://creativecommons.org/licenses/by/4.0/).
- "EYE" (https://skfb.ly/oCvFz) by tejincross is licensed under Creative Commons Attribution (http://creativecommons.org/licenses/by/4.0/).

---

![Screenshot of Demo 2 with Stateful Rotating Boxes](public/thumbnails/Three.js-tutorial-demo-2.png)
![Screenshot of Demo 4 with Snorlax In PokeBall 3D Model](public/thumbnails/Three.js-tutorial-demo-4b.png)
