// src/components/Scene.tsx
import React, { useRef, useEffect, useState } from "react";
import ParticleBall from "./ParticleBall";
// Remove unused import
// import CameraObject from "./CameraObject";

// Change to standard import
import * as THREE from "three";

interface SceneProps {
  color?: string;
  scrollProgress?: number;
}

const Scene: React.FC<SceneProps> = ({
  color = "#FFFFFF",
  scrollProgress = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [isScrollingUp, setIsScrollingUp] = useState(false); // State for scroll direction
  const previousScrollProgressRef = useRef(scrollProgress); // Ref for previous scroll progress

  // Remove threeInstance state and related code

  // Initialize scene, camera, renderer
  useEffect(() => {
    if (!containerRef.current) return;

    // Store reference to current container
    const currentContainer = containerRef.current;

    // CLEANUP EXISTING CANVAS (add this at the beginning)
    const existingCanvas = currentContainer.querySelector("canvas");
    if (existingCanvas) {
      currentContainer.removeChild(existingCanvas);
    }

    // Create scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Create camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;
    cameraRef.current = camera;

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    // Create renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Handle resize
    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return;

      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // Animation loop
    const animate = () => {
      if (!sceneRef.current || !cameraRef.current || !rendererRef.current)
        return;

      rendererRef.current.render(sceneRef.current, cameraRef.current);
      requestAnimationFrame(animate);
    };

    animate();
    setSceneReady(true);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);

      if (rendererRef.current && currentContainer) {
        currentContainer.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }

      // Dispose of all Three.js resources properly
      if (sceneRef.current) {
        sceneRef.current.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            if (object.geometry) object.geometry.dispose();

            if (object.material) {
              if (Array.isArray(object.material)) {
                object.material.forEach((material) => material.dispose());
              } else {
                object.material.dispose();
              }
            }
          }
        });
      }
    };
    // Remove threeInstance from dependency array
  }, []);

  // Update camera position based on scroll
  useEffect(() => {
    if (!cameraRef.current) return;
    if (scrollProgress < 0.04) {
      // Map 0-80% to z position 30-80
      const pullBackFactor = scrollProgress / 0.04; // 0 to 1
      cameraRef.current.position.z = 30 + pullBackFactor * 50;
    } else {
      // Map 80-100% to z position 80-15
      // Holding the zoom if scrolled
      if(scrollProgress<.25){
        const zoomInFactor = (scrollProgress - 0.04) / 0.2; // 0 to 1
        cameraRef.current.position.z = 80 - zoomInFactor * 70;
      }
    }

    // Determine scroll direction
    if (scrollProgress < previousScrollProgressRef.current) {
      setIsScrollingUp(true);
    } else if (scrollProgress > previousScrollProgressRef.current) {
      setIsScrollingUp(false);
    }
    // Log the state change
    console.log("Is Scrolling Up:", isScrollingUp);

    // Update previous scroll progress ref *after* comparison
    previousScrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  // Create spiral path - this is a straight line with spiral motion
  const spiralCurve = new THREE.CurvePath<THREE.Vector3>();

  // Start point (center of screen, far away)
  const startPoint = new THREE.Vector3(0, 0, 150);
  // End point (vertical center, left side)
  const endPoint = new THREE.Vector3(-30, 0, 30);

  // Create spiral points along the straight line
  const spiralSegments = 12; // More segments for smoother spiral
  const points = [];

  for (let i = 0; i <= spiralSegments; i++) {
    const t = i / spiralSegments;

    // Straight line interpolation from start to end
    const x = startPoint.x + (endPoint.x - startPoint.x) * t;
    const z = startPoint.z + (endPoint.z - startPoint.z) * t;

    // Add spiral motion around the straight path
    const spiralRadius = 10 * (1 - t); // Decreasing radius
    const angle = t * Math.PI * 6; // Multiple rotations

    // Final point with spiral motion
    const spiralX = x + Math.cos(angle) * spiralRadius;
    const spiralY = Math.sin(angle) * spiralRadius;
    const spiralZ = z;

    points.push(new THREE.Vector3(spiralX, spiralY, spiralZ));
  }

  // Create smooth curve through points
  for (let i = 0; i < points.length - 1; i++) {
    const curve = new THREE.CatmullRomCurve3([points[i], points[i + 1]]);
    spiralCurve.add(curve);
  }

  return (
    <div
      ref={containerRef}
      // Remove blur from main container
      className="fixed inset-0"
    >
      {/* Canvas container */}
      <div className="absolute inset-0 z-0">
        {sceneReady && sceneRef.current && (
          <>
            <ParticleBall scene={sceneRef.current} color={color} />
          </>
        )}
      </div>

      {/* Blur Overlay */}
      <div
        // Use standard transition classes
        className={`absolute inset-0 z-10 pointer-events-none transition duration-300 ease-in-out ${
          isScrollingUp ? "backdrop-blur-sm" : ""
        }`}
      />
    </div>
  );
};

export default Scene;
