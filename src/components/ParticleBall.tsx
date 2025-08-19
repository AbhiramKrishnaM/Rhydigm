// src/components/ParticleBall.tsx
import React, { useRef, useEffect } from "react";
// Standard import instead of dynamic
import * as THREE from "three";

interface ParticleBallProps {
  scene: THREE.Scene;
  color?: string;
  particleCount?: number;
  size?: number;
  animationDuration?: number;
}

const ParticleBall: React.FC<ParticleBallProps> = ({
  scene,
  color = "#FFFFFF",
  particleCount = 8000,
  size = 0.06,
  animationDuration = 3,
}) => {
  const particlesRef = useRef<THREE.Points | null>(null);
  const textureRef = useRef<THREE.Texture | null>(null);
  const geometryRef = useRef<THREE.BufferGeometry | null>(null);
  const materialRef = useRef<THREE.PointsMaterial | null>(null);
  const initialColorRef = useRef(color);

  // Mouse tracking refs
  const mouseXRef = useRef(0);
  const mouseYRef = useRef(0);
  const mouseMoveListenerRef = useRef<((event: MouseEvent) => void) | null>(
    null
  );

  // Initialize particles - no need to wait for THREE to load
  useEffect(() => {
    // Create texture
    const createCircleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;

      const context = canvas.getContext("2d");
      if (!context) return null;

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

      // More intense gradient with brighter center (from deprecated version)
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

    const circleTexture = createCircleTexture();
    textureRef.current = circleTexture;

    // Create geometry and particles
    const particlesGeometry = new THREE.BufferGeometry();

    // Arrays for positions and animation
    const posArray = new Float32Array(particleCount * 3);
    const targetPosArray = new Float32Array(particleCount * 3);
    const originalPosArray = new Float32Array(particleCount * 3);
    const velocityArray = new Float32Array(particleCount * 3);

    // Generate positions - using logic from deprecated version for better distribution
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Random direction
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      // Starting positions (far away)
      const distance = 50 + Math.random() * 100;
      posArray[i3] = Math.sin(phi) * Math.cos(theta) * distance;
      posArray[i3 + 1] = Math.sin(phi) * Math.sin(theta) * distance;
      posArray[i3 + 2] = Math.cos(phi) * distance;

      // Target positions (on sphere)
      const radius = 14 + Math.random() * 2;
      targetPosArray[i3] = Math.sin(phi) * Math.cos(theta) * radius;
      targetPosArray[i3 + 1] = Math.sin(phi) * Math.sin(theta) * radius;
      targetPosArray[i3 + 2] = Math.cos(phi) * radius;

      // Store original positions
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

    // Create material with improved settings from deprecated version
    const particlesMaterial = new THREE.PointsMaterial({
      size,
      color: new THREE.Color(initialColorRef.current),
      transparent: true,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      opacity: 1.0, // Increased from 0.8 in deprecated version
      map: circleTexture,
      alphaTest: 0.01, // Prevents rendering issues
      depthWrite: false, // Better for transparent particles
    });

    // Create mesh
    const particlesMesh = new THREE.Points(
      particlesGeometry,
      particlesMaterial
    );
    scene.add(particlesMesh);

    // Store references
    particlesRef.current = particlesMesh;
    geometryRef.current = particlesGeometry;
    materialRef.current = particlesMaterial;

    // Animation
    const animationStartTime = Date.now();

    // Set up mouse move handler (cursor watching effect)
    const handleMouseMove = (event: MouseEvent) => {
      mouseXRef.current = event.clientX;
      mouseYRef.current = event.clientY;
    };
    mouseMoveListenerRef.current = handleMouseMove;
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      const elapsedTime = (Date.now() - animationStartTime) / 1000;
      const progress = Math.min(elapsedTime / animationDuration, 1);

      // Apply cursor watching effect (eye-following)
      if (particlesRef.current) {
        // Calculate the target rotation based on mouse position
        const targetRotationX =
          (mouseYRef.current / window.innerHeight - 0.5) * Math.PI * 0.5;
        const targetRotationY =
          (mouseXRef.current / window.innerWidth - 0.5) * Math.PI * 0.5;

        // Gradually increase rotation influence as progress increases
        const rotationFactor = Math.min(progress * 2, 0.05);

        // Apply rotation with dynamic factor
        particlesRef.current.rotation.x +=
          (targetRotationX - particlesRef.current.rotation.x) * rotationFactor;
        particlesRef.current.rotation.y +=
          (targetRotationY - particlesRef.current.rotation.y) * rotationFactor;
      }

      // Update particles
      if (geometryRef.current) {
        const positions = geometryRef.current.attributes.position
          .array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;

          // Formation animation
          const formationStrength = Math.max(0, 1 - progress);

          positions[i3] =
            posArray[i3] +
            (targetPosArray[i3] - posArray[i3]) * formationStrength;
          positions[i3 + 1] =
            posArray[i3 + 1] +
            (targetPosArray[i3 + 1] - posArray[i3 + 1]) * formationStrength;
          positions[i3 + 2] =
            posArray[i3 + 2] +
            (targetPosArray[i3 + 2] - posArray[i3 + 2]) * formationStrength;

          // Random movement with increasing strength as animation progresses
          const randomMovementStrength = Math.min(progress * 1.5, 1);
          velocityArray[i3] +=
            (Math.random() - 0.5) * 0.01 * randomMovementStrength;
          velocityArray[i3 + 1] +=
            (Math.random() - 0.5) * 0.01 * randomMovementStrength;
          velocityArray[i3 + 2] +=
            (Math.random() - 0.5) * 0.01 * randomMovementStrength;

          // Gravity - pulls particles back to their original positions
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

          // Damping - slows down particle movement
          velocityArray[i3] *= 0.97;
          velocityArray[i3 + 1] *= 0.97;
          velocityArray[i3 + 2] *= 0.97;

          // Apply velocity
          positions[i3] += velocityArray[i3] * randomMovementStrength;
          positions[i3 + 1] += velocityArray[i3 + 1] * randomMovementStrength;
          positions[i3 + 2] += velocityArray[i3 + 2] * randomMovementStrength;
        }

        geometryRef.current.attributes.position.needsUpdate = true;
      }

      requestAnimationFrame(animate);
    };

    const animationFrame = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrame);

      // Remove event listener
      if (mouseMoveListenerRef.current) {
        window.removeEventListener("mousemove", mouseMoveListenerRef.current);
      }

      if (scene && particlesRef.current) {
        scene.remove(particlesRef.current);
      }

      if (geometryRef.current) geometryRef.current.dispose();
      if (materialRef.current) materialRef.current.dispose();
      if (textureRef.current) textureRef.current.dispose();
    };
  }, [scene, particleCount, size, animationDuration]);

  // Update color with smooth transition
  useEffect(() => {
    if (!materialRef.current) return;

    // Create target color from the prop
    const targetColor = new THREE.Color(color);

    // Set up animation frame for smooth transition
    let animationFrameId: number;

    const updateColor = () => {
      if (!materialRef.current) return;

      // Increase the lerp factor to make the transition more noticeable
      materialRef.current.color.lerp(targetColor, 0.03); // Increased from 0.01

      // Calculate color difference
      const diff =
        Math.abs(materialRef.current.color.r - targetColor.r) +
        Math.abs(materialRef.current.color.g - targetColor.g) +
        Math.abs(materialRef.current.color.b - targetColor.b);

      // Continue animation until we're close enough to target color
      if (diff > 0.005) {
        animationFrameId = requestAnimationFrame(updateColor);
      }
    };

    // Start the color transition
    animationFrameId = requestAnimationFrame(updateColor);

    // Clean up animation frame on next color change
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [color]);

  return null; // This component doesn't render any DOM elements
};

export default ParticleBall;
