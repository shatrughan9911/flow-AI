"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroCanvas3DProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

export default function HeroCanvas3D({ pointerRef }: HeroCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Subtle atmospheric emerald & studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xb9e8d1, 1.45);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x159b68, 2.2, 16);
    rimLight.position.set(-2.5, -1.5, 3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Orbital geometric rings inspired by FLOW AI emblem
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.014, 16, 120);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x159b68,
      roughness: 0.25,
      metalness: 0.75,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.62, 0.012, 16, 100);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x73c9a4,
      roughness: 0.2,
      metalness: 0.65,
      transparent: true,
      opacity: 0.52,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, -Math.PI * 0.18, 0.3);
    rootGroup.add(ring2);

    // Floating translucent glass octahedra / polyhedra
    const crystalGeo = new THREE.OctahedronGeometry(0.22, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xb9e8d1,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.55,
      transparent: true,
      opacity: 0.75,
    });

    const crystalConfigs = [
      { pos: [-2.25, 0.95, -0.4], scale: 1.0, speed: 0.7 },
      { pos: [2.15, -0.85, -0.3], scale: 0.85, speed: 0.9 },
      { pos: [-1.45, -1.55, 0.35], scale: 0.72, speed: 1.1 },
    ];

    const crystals = crystalConfigs.map((cfg) => {
      const mesh = new THREE.Mesh(crystalGeo, crystalMat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      mesh.scale.setScalar(cfg.scale);
      rootGroup.add(mesh);
      return { mesh, baseY: cfg.pos[1], speed: cfg.speed };
    });

    // Subtle 3D particle field
    const particleCount = 64;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 1.4 + (i % 5) * 0.32;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = ((i % 7) - 3) * 0.45;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.55;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x159b68,
      size: 0.055,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // ResizeObserver for crisp responsive sizing
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth damped pointer parallax
      const targetRotY = pointerRef.current.x * 0.28;
      const targetRotX = -pointerRef.current.y * 0.2;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.06;

      ring1.rotation.z = t * 0.14;
      ring2.rotation.z = -t * 0.18;
      particles.rotation.y = t * 0.08;

      crystals.forEach((item, idx) => {
        item.mesh.rotation.x = t * 0.45 * item.speed;
        item.mesh.rotation.y = t * 0.6 * item.speed;
        item.mesh.position.y =
          item.baseY + Math.sin(t * 1.15 + idx * 1.7) * 0.12;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
