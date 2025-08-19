import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";

interface ParticleBallProps {
  color?: string;
  particleCount?: number;
  size?: number;
  animationDuration?: number;
  transitionDuration?: number;
  scrollProgress?: number;
}

let hasInitialized = false;

const ParticleBall: React.FC<ParticleBallProps> = ({
  color = "#FFFFFF",
  particleCount = 8000,
  size = 0.04,
  animationDuration = 3,
  transitionDuration = 0.3,
  scrollProgress,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  // Add these refs at the component level
  const handleMouseMoveRef = useRef<((event: MouseEvent) => void) | null>(null);
  const handleResizeRef = useRef<(() => void) | null>(null);
  const linesRef = useRef<THREE.Line[]>([]);
  const particlesGeometryRef = useRef<THREE.BufferGeometry | null>(null);
  const particlesMaterialRef = useRef<THREE.PointsMaterial | null>(null);
  const lineMaterialRef = useRef<THREE.LineBasicMaterial | null>(null);
  const particlesMeshRef = useRef<THREE.Points | null>(null);

  // Add a ref for the texture
  const textureRef = useRef<THREE.Texture | null>(null);

  // Inside the component, add these refs with the other refs
  const cameraModelRef = useRef<THREE.Group | null>(null);
  const cameraModelPathRef = useRef<THREE.CurvePath<THREE.Vector3> | null>(
    null
  );

  useEffect(() => {
    // Store a reference to the current container element
    const currentContainer = containerRef.current;

    const initTimer = setTimeout(() => {
      // Use currentContainer instead of containerRef.current in this scope
      if (!currentContainer) return;

      // Skip if already initialized on this element
      if (currentContainer && hasInitialized) {
        console.log("ParticleBall already initialized, cleaning up first");

        // Clean up existing renderer
        if (rendererRef.current) {
          rendererRef.current.dispose();

          // Make sure DOM element is removed
          const existingCanvas = currentContainer.querySelector("canvas");
          if (existingCanvas) {
            currentContainer.removeChild(existingCanvas);
          }
        }
      }

      hasInitialized = true;

      if (!currentContainer) return;

      // Scene setup
      const scene = new THREE.Scene();
      sceneRef.current = scene;

      // Add lighting to the scene
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
      directionalLight.position.set(1, 1, 1);
      scene.add(directionalLight);

      // Add stronger lighting specifically for the camera model
      const spotLight = new THREE.SpotLight(0xffffff, 2);
      spotLight.position.set(-20, 0, 10); // Position it near the final position
      spotLight.target.position.set(-20, 0, 20); // Point at where the camera will end up
      scene.add(spotLight);
      scene.add(spotLight.target);

      // Camera setup
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 30;
      cameraRef.current = camera;

      // Renderer setup
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
      });
      rendererRef.current = renderer;

      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      currentContainer.appendChild(renderer.domElement);

      // Create a circular particle texture
      const createCircleTexture = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;

        const context = canvas.getContext("2d");
        if (!context) return null;

        // Draw a gradient circle
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = canvas.width / 2;

        const gradient = context.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          radius
        );

        // More intense gradient with brighter center
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.3, "rgba(255, 255, 255, 0.9)");
        gradient.addColorStop(0.7, "rgba(255, 255, 255, 0.9)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        context.fillStyle = gradient;
        context.fillRect(0, 0, canvas.width, canvas.height);

        const texture = new THREE.Texture(canvas);
        texture.needsUpdate = true;
        return texture;
      };

      // Create the texture
      const circleTexture = createCircleTexture();
      textureRef.current = circleTexture;

      // Create particles
      const particlesGeometry = new THREE.BufferGeometry();

      // Arrays to store particle positions and animation targets
      const posArray = new Float32Array(particleCount * 3);
      const targetPosArray = new Float32Array(particleCount * 3);
      const originalPosArray = new Float32Array(particleCount * 3);
      const velocityArray = new Float32Array(particleCount * 3);

      // Generate random starting positions (far away from center)
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;

        // Random direction vector
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        // Starting positions (far away from center)
        const distance = 50 + Math.random() * 100; // Random distance between 50 and 150
        posArray[i3] = Math.sin(phi) * Math.cos(theta) * distance;
        posArray[i3 + 1] = Math.sin(phi) * Math.sin(theta) * distance;
        posArray[i3 + 2] = Math.cos(phi) * distance;

        // Target positions (on a sphere)
        const radius = 14 + Math.random() * 2; // Increased from 10 to 14
        targetPosArray[i3] = Math.sin(phi) * Math.cos(theta) * radius;
        targetPosArray[i3 + 1] = Math.sin(phi) * Math.sin(theta) * radius;
        targetPosArray[i3 + 2] = Math.cos(phi) * radius;

        // Store original positions for reference
        originalPosArray[i3] = targetPosArray[i3];
        originalPosArray[i3 + 1] = targetPosArray[i3 + 1];
        originalPosArray[i3 + 2] = targetPosArray[i3 + 2];

        // Initialize velocities
        velocityArray[i3] = 0;
        velocityArray[i3 + 1] = 0;
        velocityArray[i3 + 2] = 0;
      }

      particlesGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(posArray, 3)
      );

      // Updated material with texture
      const particlesMaterial = new THREE.PointsMaterial({
        size,
        color: new THREE.Color(color),
        transparent: true,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
        opacity: 1.0, // Increased from 0.8
        map: circleTexture,
        alphaTest: 0.01, // Prevents rendering issues
        depthWrite: false, // Better for transparent particles
      });

      // Mesh
      const particlesMesh = new THREE.Points(
        particlesGeometry,
        particlesMaterial
      );
      scene.add(particlesMesh);

      // Load the camera model
      const gltfLoader = new GLTFLoader();
      gltfLoader.load(
        "/src/assets/objects/Camera.glb",
        (gltf: { scene: THREE.Group }) => {
          console.log("Camera model loaded successfully:", gltf);
          const cameraModel = gltf.scene;

          // Debug the model structure
          let meshCount = 0;
          cameraModel.traverse((object) => {
            if ((object as THREE.Mesh).isMesh) {
              meshCount++;
              console.log(
                "Found mesh:",
                object.name,
                "with geometry:",
                (object as THREE.Mesh).geometry
              );
            }
          });
          console.log("Total meshes found:", meshCount);

          if (meshCount === 0) {
            console.warn("No meshes found in the model! Using a box instead.");
            // Create a simple box as fallback
            const geometry = new THREE.BoxGeometry(5, 3, 7);
            const material = new THREE.MeshBasicMaterial({ color: 0xff5500 });
            const boxMesh = new THREE.Mesh(geometry, material);
            cameraModel.add(boxMesh);
          }

          // Force the camera model to be initially visible for debugging
          cameraModel.visible = true; // Change from false to true

          // Increase the camera's size significantly to make sure it's not too small
          cameraModel.scale.set(10, 10, 10); // Much larger scale for initial debugging

          // Move it closer to the camera view
          cameraModel.position.set(0, 0, 50); // Closer position for initial test

          // Make the materials more obvious with brighter colors
          cameraModel.traverse((child: THREE.Object3D) => {
            if ((child as THREE.Mesh).isMesh) {
              (child as THREE.Mesh).material = new THREE.MeshBasicMaterial({
                color: 0xff5500, // Bright orange - very visible
                wireframe: true, // Add wireframe to see structure even if textures fail
              });
            }
          });

          // Add to scene
          scene.add(cameraModel);
          cameraModelRef.current = cameraModel;

          // Create a spiral path for animation
          const spiralCurve = new THREE.CurvePath<THREE.Vector3>();
          const endPoint = new THREE.Vector3(-20, 0, 20); // Left side position

          // Create spiral segments - more dramatic spiral
          const spiralSegments = 8; // Number of spiral turns
          const points = [];

          for (let i = 0; i <= spiralSegments; i++) {
            const t = i / spiralSegments;
            const angle = t * Math.PI * 4; // 2 full rotations
            const radius = 25 * (1 - t); // Slightly larger starting radius
            const z = 250 - t * 230; // Start further back, come more forward

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            points.push(new THREE.Vector3(x, y, z));
          }

          // Add final straight segment to end position
          points.push(endPoint);

          // Create curve from points
          for (let i = 0; i < points.length - 1; i++) {
            const curve = new THREE.CatmullRomCurve3([
              points[i],
              points[i + 1],
            ]);
            spiralCurve.add(curve);
          }

          cameraModelPathRef.current = spiralCurve;

          // Add a reference sphere to debug visibility
          const sphereGeometry = new THREE.SphereGeometry(5, 32, 32);
          const sphereMaterial = new THREE.MeshStandardMaterial({
            color: 0xff0000,
          });
          const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
          sphere.position.set(-20, 0, 20); // Same position as camera's end point
          scene.add(sphere);
        },
        (progress) => {
          console.log(
            "Loading progress:",
            (progress.loaded / progress.total) * 100,
            "%"
          );
        },
        (error) => {
          console.error("Error loading camera model:", error);
        }
      );

      // Animation
      const animationStartTime = Date.now();

      // Mouse variables (only used for subtle rotation)
      let mouseX = 0;
      let mouseY = 0;

      const animate = () => {
        // Store the animation frame ID so we can cancel it later
        animationFrameId.current = requestAnimationFrame(animate);

        // Calculate animation progress with a smoother transition
        const elapsedTime = (Date.now() - animationStartTime) / 1000;
        const progress = Math.min(elapsedTime / animationDuration, 1);

        // Start eye-watching effect gradually instead of waiting for progress === 1
        // Calculate the target rotation based on mouse position
        const targetRotationX =
          (mouseY / window.innerHeight - 0.5) * Math.PI * 0.5;
        const targetRotationY =
          (mouseX / window.innerWidth - 0.5) * Math.PI * 0.5;

        // Gradually increase rotation influence as progress increases
        const rotationFactor = Math.min(progress * 2, 0.05); // Smooth transition to full rotation effect

        // Apply rotation with dynamic factor (starts slowly, increases to full effect)
        particlesMesh.rotation.x +=
          (targetRotationX - particlesMesh.rotation.x) * rotationFactor;
        particlesMesh.rotation.y +=
          (targetRotationY - particlesMesh.rotation.y) * rotationFactor;

        // Update particle positions based on animation progress
        const positions = particlesGeometry.attributes.position
          .array as Float32Array;

        // Update particles with no conditional branching to avoid any stops
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;

          // Apply formation animation
          const formationStrength = Math.max(0, 1 - progress); // Decreases from 1 to 0

          // Apply formation movement (decreasing influence over time)
          positions[i3] =
            posArray[i3] +
            (targetPosArray[i3] - posArray[i3]) * formationStrength;
          positions[i3 + 1] =
            posArray[i3 + 1] +
            (targetPosArray[i3 + 1] - posArray[i3 + 1]) * formationStrength;
          positions[i3 + 2] =
            posArray[i3 + 2] +
            (targetPosArray[i3 + 2] - posArray[i3 + 2]) * formationStrength;

          // Always apply some random movement, increasing with progress
          const randomMovementStrength = Math.min(progress * 1.5, 1);
          velocityArray[i3] +=
            (Math.random() - 0.5) * 0.01 * randomMovementStrength;
          velocityArray[i3 + 1] +=
            (Math.random() - 0.5) * 0.01 * randomMovementStrength;
          velocityArray[i3 + 2] +=
            (Math.random() - 0.5) * 0.01 * randomMovementStrength;

          // Always apply some gravity, increasing with progress
          velocityArray[i3] +=
            (originalPosArray[i3] - positions[i3]) *
            0.005 *
            randomMovementStrength;
          velocityArray[i3 + 1] +=
            (originalPosArray[i3 + 1] - positions[i3 + 1]) *
            0.005 *
            randomMovementStrength;
          velocityArray[i3 + 2] +=
            (originalPosArray[i3 + 2] - positions[i3 + 2]) *
            0.005 *
            randomMovementStrength;

          // Apply damping
          velocityArray[i3] *= 0.97;
          velocityArray[i3 + 1] *= 0.97;
          velocityArray[i3 + 2] *= 0.97;

          // Apply velocity with gradually increasing influence
          positions[i3] += velocityArray[i3] * randomMovementStrength;
          positions[i3 + 1] += velocityArray[i3 + 1] * randomMovementStrength;
          positions[i3 + 2] += velocityArray[i3 + 2] * randomMovementStrength;
        }

        particlesGeometry.attributes.position.needsUpdate = true;
        renderer.render(scene, camera);
      };

      const handleMouseMove = (event: MouseEvent) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
      };
      handleMouseMoveRef.current = handleMouseMove;

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      handleResizeRef.current = handleResize;

      linesRef.current = [];
      particlesGeometryRef.current = particlesGeometry;
      particlesMaterialRef.current = particlesMaterial;
      lineMaterialRef.current = null;
      particlesMeshRef.current = particlesMesh;

      animate();

      // Make sure to register the event listeners after defining them
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("resize", handleResize);

      return () => {
        clearTimeout(initTimer);
        console.log("ParticleBall cleaning up"); // Debug log

        // Cancel animation frame
        if (animationFrameId.current !== null) {
          cancelAnimationFrame(animationFrameId.current);
        }

        if (handleMouseMoveRef.current)
          window.removeEventListener("mousemove", handleMouseMoveRef.current);
        if (handleResizeRef.current)
          window.removeEventListener("resize", handleResizeRef.current);

        if (linesRef.current) {
          linesRef.current.forEach((line) => {
            if (sceneRef.current) sceneRef.current.remove(line);
            line.geometry.dispose();
          });
        }

        // Clean up particle mesh
        if (sceneRef.current && particlesMeshRef.current) {
          sceneRef.current.remove(particlesMeshRef.current);
        }

        // Dispose materials and geometries
        if (particlesGeometryRef.current)
          particlesGeometryRef.current.dispose();
        if (particlesMaterialRef.current)
          particlesMaterialRef.current.dispose();
        if (lineMaterialRef.current) lineMaterialRef.current.dispose();

        // Use the captured reference in cleanup
        if (currentContainer && rendererRef.current) {
          currentContainer.removeChild(rendererRef.current.domElement);
          rendererRef.current.dispose();
        }

        // Dispose of texture
        if (textureRef.current) {
          textureRef.current.dispose();
        }

        // Remove camera model from scene
        if (sceneRef.current && cameraModelRef.current) {
          sceneRef.current.remove(cameraModelRef.current);
        }
      };
    }, 0);
  }, [color, particleCount, size, animationDuration]);

  // Add a separate useEffect for color and size transitions
  useEffect(() => {
    if (particlesMaterialRef.current) {
      // Smoothly update the color
      const targetColor = new THREE.Color(color);
      const currentColor = particlesMaterialRef.current.color;

      // Use animation frames to smoothly transition the color
      const updateColor = () => {
        // Use transitionDuration to control transition speed
        const transitionSpeed = 0.05 / transitionDuration;
        currentColor.lerp(targetColor, transitionSpeed);

        if (!colorUpdateFrameId.current) return;
        requestAnimationFrame(updateColor);
      };

      const colorUpdateFrameId = {
        current: requestAnimationFrame(updateColor),
      };

      // Smoothly update the size
      const transitionSize = () => {
        if (!particlesMaterialRef.current) return;

        const currentSize = particlesMaterialRef.current.size;
        const sizeDiff = size - currentSize;

        // If size difference is significant, transition smoothly
        if (Math.abs(sizeDiff) > 0.001) {
          const transitionSpeed = 0.05 / transitionDuration;
          particlesMaterialRef.current.size += sizeDiff * transitionSpeed;
          requestAnimationFrame(transitionSize);
        } else {
          particlesMaterialRef.current.size = size;
        }
      };

      requestAnimationFrame(transitionSize);

      return () => {
        cancelAnimationFrame(colorUpdateFrameId.current);
      };
    }
  }, [color, size, transitionDuration]); // Only these two dependencies needed here

  useEffect(() => {
    console.log("Current scroll progress:", scrollProgress);
    // Update camera position based on scroll
    if (cameraRef.current && scrollProgress !== undefined) {
      // Pull back camera until 80% scroll

      if (scrollProgress < 0.8) {
        // Map 0-80% to z position 30-80
        const pullBackFactor = scrollProgress / 0.8; // 0 to 1
        cameraRef.current.position.z = 30 + pullBackFactor * 50;
      }
      // Rapidly zoom in after 80%
      else {
        // Map 80-100% to z position 80-15
        const zoomInFactor = (scrollProgress - 0.8) / 0.2; // 0 to 1
        cameraRef.current.position.z = 80 - zoomInFactor * 70;
      }
    }
  }, [scrollProgress]);

  useEffect(() => {
    if (
      !cameraModelRef.current ||
      !cameraModelPathRef.current ||
      scrollProgress === undefined
    ) {
      return;
    }

    const cameraModel = cameraModelRef.current;
    const path = cameraModelPathRef.current;

    // Start animation at 70% scroll instead of 50%
    if (scrollProgress >= 0.7) {
      // Make visible
      cameraModel.visible = true;

      // Map 70-100% scroll to 0-1 path progress
      const animationProgress = Math.min((scrollProgress - 0.7) / 0.3, 1);

      // Get position along the spiral path
      const point = path.getPoint(animationProgress);
      cameraModel.position.copy(point);

      // Scale up as it moves forward - start small (1) and end larger (5)
      const scale = 1 + animationProgress * 4; // Scale from 1 to 5
      cameraModel.scale.set(scale, scale, scale);

      // Calculate tangent to make camera face forward along path
      if (animationProgress < 0.99) {
        const tangent = path.getTangent(animationProgress);
        const lookAtPos = new THREE.Vector3().copy(point).add(tangent);

        // Create a temporary vector for lookAt
        const lookAtTarget = new THREE.Vector3();
        lookAtTarget.copy(lookAtPos);

        // Smooth rotation to face the direction of travel
        const currentRotation = new THREE.Euler().copy(cameraModel.rotation);

        // Create temporary object to get the "look at" rotation
        const tempObj = new THREE.Object3D();
        tempObj.position.copy(point);
        tempObj.lookAt(lookAtTarget);

        // Smoothly interpolate rotation
        cameraModel.rotation.x = THREE.MathUtils.lerp(
          currentRotation.x,
          tempObj.rotation.x,
          0.1
        );
        cameraModel.rotation.y = THREE.MathUtils.lerp(
          currentRotation.y,
          tempObj.rotation.y,
          0.1
        );
        cameraModel.rotation.z = THREE.MathUtils.lerp(
          currentRotation.z,
          tempObj.rotation.z,
          0.1
        );
      } else {
        // At final position, ensure camera is facing front
        cameraModel.rotation.set(0, Math.PI / 4, 0);
      }

      // Add a slight wobble for more dynamic feel
      const wobble = Math.sin(Date.now() / 300) * 0.05;
      cameraModel.rotation.z += wobble;
    } else {
      // Before animation starts
      cameraModel.visible = false;
    }
  }, [scrollProgress]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0"
      style={{ pointerEvents: "auto" }}
    />
  );
};

export default ParticleBall;
