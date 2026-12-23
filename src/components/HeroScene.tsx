import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type NetworkConnectionLike = {
  saveData?: boolean;
};

/**
 * Subtle, lightweight Three.js hero backdrop: a slowly rotating wireframe
 * geodesic shell with drifting cyan telemetry nodes.
 * Automatically disabled for reduced-motion, save-data mode, or missing WebGL.
 * Pauses off-screen and when the tab is hidden to conserve battery on mobile.
 */
export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = navigator as Navigator & { connection?: NetworkConnectionLike };
    if (prefersReducedMotion || nav.connection?.saveData) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = 'h-full w-full block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 8.5;

    const rootGroup = new THREE.Group();
    // Shift subtly toward the right side of the hero on wide screens
    const updateGroupOffset = (w: number) => {
      rootGroup.position.x = w >= 1024 ? 1.9 : 0;
      rootGroup.position.y = w >= 1024 ? 0.15 : -0.35;
      rootGroup.scale.setScalar(w >= 1024 ? 1.05 : 0.78);
    };
    updateGroupOffset(width);
    scene.add(rootGroup);

    // Outer architectural wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(2.85, 1);
    const outerEdges = new THREE.EdgesGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.16,
    });
    const outerWire = new THREE.LineSegments(outerEdges, outerMat);
    rootGroup.add(outerWire);

    // Inner counter-rotating octahedron core
    const innerGeo = new THREE.OctahedronGeometry(1.45, 0);
    const innerEdges = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    });
    const innerWire = new THREE.LineSegments(innerEdges, innerMat);
    rootGroup.add(innerWire);

    // Subtle orbital ring
    const ringGeo = new THREE.RingGeometry(3.55, 3.58, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.42;
    ringMesh.rotation.y = Math.PI * 0.12;
    rootGroup.add(ringMesh);

    // Sparse low-cost node field (gentle depth without stressing mobile GPUs)
    const particleCount = width < 768 ? 55 : 95;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 4.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.8;
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.75;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    rootGroup.add(points);

    // Damped subtle pointer tilt
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 0.32;
      targetPointer.y = (e.clientY / window.innerHeight - 0.5) * 0.24;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisibleInViewport = true;
    let isTabVisible = document.visibilityState === 'visible';
    let animationFrameId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      animationFrameId = 0;
      if (!isVisibleInViewport || !isTabVisible) return;

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.04;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.04;

      outerWire.rotation.y += delta * 0.075;
      outerWire.rotation.x += delta * 0.025;

      innerWire.rotation.y -= delta * 0.14;
      innerWire.rotation.z += delta * 0.06;

      ringMesh.rotation.z += delta * 0.03;

      points.rotation.y += delta * 0.035;
      points.rotation.x = Math.sin(now * 0.00015) * 0.08;

      rootGroup.rotation.y = currentPointer.x;
      rootGroup.rotation.x = currentPointer.y;

      renderer.render(scene, camera);
      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!animationFrameId && isVisibleInViewport && isTabVisible) {
        lastTime = performance.now();
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let intersectionObserver: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisibleInViewport = entries.some((entry) => entry.isIntersecting);
          if (isVisibleInViewport) startLoop();
          else stopLoop();
        },
        { threshold: 0.01 },
      );
      intersectionObserver.observe(container);
    }

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      updateGroupOffset(w);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const onContextLost = (event: Event) => {
      event.preventDefault();
      stopLoop();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      intersectionObserver?.disconnect();

      outerGeo.dispose();
      outerEdges.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerEdges.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
      aria-hidden="true"
    />
  );
}
