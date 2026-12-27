/**
 * ============================================================================
 * PORTFOLIO 3D - CONTACT 3D OBJECT (contact3d.js)
 * Small, Elegant Interactive 3D Holographic Sculpture for Contact Page
 * Features: Floating Dual-Layer Polyhedron, Dynamic Orbit Particles,
 * Mouse Parallax Reaction, and Resource-Saving Observers.
 * ============================================================================
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { isWebGLAvailable, prefersReducedMotion, setupVisibilityObserver } from './main.js';

export function initContact3D() {
  const container = document.getElementById('contact-canvas');
  if (!container) return;

  if (!isWebGLAvailable()) {
    container.classList.add('webgl-fallback');
    return;
  }

  // 1. Scene, Camera, Renderer
  const scene = new THREE.Scene();
  const width = container.clientWidth || 400;
  const height = container.clientHeight || 260;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.z = 4.8;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: window.devicePixelRatio < 2,
    powerPreference: 'high-performance',
  });

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  container.classList.add('has-webgl');

  // 2. Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambientLight);

  const cyanLight = new THREE.PointLight(0x00f0ff, 2.5, 10);
  cyanLight.position.set(2, 2, 3);
  scene.add(cyanLight);

  const magentaLight = new THREE.PointLight(0xff007f, 2, 10);
  magentaLight.position.set(-2, -2, 2);
  scene.add(magentaLight);

  // 3. Holographic Dual-Layer Core
  const sculptureGroup = new THREE.Group();
  scene.add(sculptureGroup);

  // Inner Solid Octahedron
  const innerGeo = new THREE.OctahedronGeometry(0.8, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    roughness: 0.15,
    metalness: 0.9,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  sculptureGroup.add(innerMesh);

  // Outer Wireframe Icosahedron Cage
  const outerGeo = new THREE.IcosahedronGeometry(1.3, 0);
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0x9d4edd,
    wireframe: true,
    transparent: true,
    opacity: 0.6,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  sculptureGroup.add(outerMesh);

  // 4. Orbiting Micro-Particle Ring
  const ringParticleCount = 80;
  const ringGeo = new THREE.BufferGeometry();
  const ringPositions = new Float32Array(ringParticleCount * 3);

  for (let i = 0; i < ringParticleCount; i++) {
    const angle = (i / ringParticleCount) * Math.PI * 2;
    const radius = 1.7 + (Math.random() - 0.5) * 0.2;
    ringPositions[i * 3] = Math.cos(angle) * radius;
    ringPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.4;
    ringPositions[i * 3 + 2] = Math.sin(angle) * radius;
  }

  ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPositions, 3));
  const ringMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.04,
    transparent: true,
    opacity: 0.8,
  });
  const ring = new THREE.Points(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.25;
  sculptureGroup.add(ring);

  // 5. Mouse Interaction
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    mouse.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  });

  // 6. Resize & Theme Handlers
  const reducedMotion = prefersReducedMotion();

  function onResize() {
    const newWidth = container.clientWidth || 400;
    const newHeight = container.clientHeight || 260;

    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(newWidth, newHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    if (reducedMotion) {
      renderer.render(scene, camera);
    }
  }

  window.addEventListener('resize', onResize);

  window.addEventListener('themeChanged', (e) => {
    const isLight = e.detail.theme === 'light';
    ringMat.color.setHex(isLight ? 0x0284c7 : 0x00f0ff);
    if (reducedMotion) {
      renderer.render(scene, camera);
    }
  });

  // 7. Animation Loop
  let isRunning = true;
  let animationFrameId = null;

  function animate() {
    if (!isRunning) return;

    if (!reducedMotion) {
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      innerMesh.rotation.y += 0.012;
      innerMesh.rotation.x += 0.008;

      outerMesh.rotation.y -= 0.006;
      outerMesh.rotation.z += 0.005;

      ring.rotation.z += 0.008;

      sculptureGroup.rotation.y = mouse.x * 0.5;
      sculptureGroup.rotation.x = -mouse.y * 0.4;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    } else {
      renderer.render(scene, camera);
    }
  }

  // 8. Visibility Control
  setupVisibilityObserver(
    container,
    () => {
      if (!isRunning) {
        isRunning = true;
        animate();
      }
    },
    () => {
      isRunning = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    }
  );

  animate();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContact3D);
} else {
  initContact3D();
}

