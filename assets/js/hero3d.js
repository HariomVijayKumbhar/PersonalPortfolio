/**
 * ============================================================================
 * PORTFOLIO 3D - HERO SCENE (hero3d.js)
 * High-Performance Three.js Interactive Hero Background
 * Features: Floating Low-Poly Geometries, Particle Starfield,
 * Mouse Parallax Easing, Scroll-Driven Camera Depth, Device Optimization,
 * and Battery-Saving Visibility Observers.
 * ============================================================================
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { isWebGLAvailable, prefersReducedMotion, setupVisibilityObserver } from './main.js';

export function initHero3D() {
  const container = document.getElementById('hero-canvas');
  if (!container) return;

  // WebGL Fallback Check
  if (!isWebGLAvailable()) {
    container.classList.add('webgl-fallback');
    return;
  }

  // 1. Scene, Camera, Renderer Setup
  const scene = new THREE.Scene();
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
  camera.position.set(0, 0, 7);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: window.devicePixelRatio < 2, // Only antialias on low DPI to save GPU
    powerPreference: 'high-performance',
  });

  renderer.setSize(width, height);
  // Cap pixel ratio at 2 for mobile battery & GPU efficiency
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.appendChild(renderer.domElement);
  container.classList.add('has-webgl');

  // 2. Lighting System
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const primaryLight = new THREE.DirectionalLight(0x00f0ff, 2.5);
  primaryLight.position.set(5, 5, 5);
  scene.add(primaryLight);

  const secondaryLight = new THREE.PointLight(0x7928ca, 3, 20);
  secondaryLight.position.set(-5, -3, 3);
  scene.add(secondaryLight);

  const accentLight = new THREE.PointLight(0xff007f, 2, 15);
  accentLight.position.set(0, -4, 2);
  scene.add(accentLight);

  // 3. Floating Low-Poly Geometric Meshes
  const shapesGroup = new THREE.Group();
  scene.add(shapesGroup);

  const isMobile = window.innerWidth < 768;

  // Materials with stylish metallic & wireframe cyber aesthetic
  const cyanMaterial = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    roughness: 0.2,
    metalness: 0.85,
    wireframe: false,
  });

  const violetWireframeMaterial = new THREE.MeshStandardMaterial({
    color: 0x9d4edd,
    roughness: 0.3,
    metalness: 0.7,
    wireframe: true,
  });

  const magentaMaterial = new THREE.MeshStandardMaterial({
    color: 0xff007f,
    roughness: 0.25,
    metalness: 0.8,
  });

  // Main Centerpiece: Low-poly Torus Knot
  const torusKnotGeo = isMobile
    ? new THREE.TorusKnotGeometry(1.3, 0.38, 64, 8)
    : new THREE.TorusKnotGeometry(1.6, 0.45, 96, 12);
  const torusKnot = new THREE.Mesh(torusKnotGeo, cyanMaterial);
  shapesGroup.add(torusKnot);

  // Secondary Floating Shape 1: Wireframe Icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(0.9, 0);
  const icosahedron = new THREE.Mesh(icoGeo, violetWireframeMaterial);
  shapesGroup.add(icosahedron);

  // Secondary Floating Shape 2: Octahedron
  const octGeo = new THREE.OctahedronGeometry(0.7, 0);
  const octahedron = new THREE.Mesh(octGeo, magentaMaterial);
  shapesGroup.add(octahedron);

  // Secondary Floating Shape 3: Dodecahedron
  const dodecaGeo = new THREE.DodecahedronGeometry(0.6, 0);
  const dodecahedron = new THREE.Mesh(dodecaGeo, cyanMaterial);
  shapesGroup.add(dodecahedron);

  function applyResponsiveLayout(mobile) {
    if (mobile) {
      // Keep 3D shapes subtle and pushed toward lower/outer edges on mobile for text legibility
      shapesGroup.scale.setScalar(0.72);
      shapesGroup.position.set(0, -1.1, -1.8);
      torusKnot.position.set(1.4, -1.3, -0.6);
      icosahedron.position.set(-2.3, 2.5, -1.8);
      octahedron.position.set(2.1, 2.6, -2.0);
      dodecahedron.position.set(-2.0, -2.2, -1.0);
    } else {
      shapesGroup.scale.setScalar(1);
      shapesGroup.position.set(0, 0, 0);
      torusKnot.position.set(2.2, 0, 0);
      icosahedron.position.set(-3, 2, -1);
      octahedron.position.set(3.8, -2.2, -1.5);
      dodecahedron.position.set(-2.5, -2, -0.5);
    }
  }

  applyResponsiveLayout(isMobile);

  // 4. Adaptive Particle Starfield
  // Adjust particle count per device to guarantee 60 FPS
  const particleCount = isMobile ? 350 : 1200;
  const particlesGeo = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 25;
    particlePositions[i + 1] = (Math.random() - 0.5) * 25;
    particlePositions[i + 2] = (Math.random() - 0.5) * 20 - 2;
  }

  particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

  const particlesMat = new THREE.PointsMaterial({
    color: document.documentElement.getAttribute('data-theme') === 'light' ? 0x0284c7 : 0x00f0ff,
    size: isMobile ? 0.045 : 0.04,
    transparent: true,
    opacity: isMobile ? 0.42 : 0.75,
    blending: THREE.AdditiveBlending,
  });

  const starfield = new THREE.Points(particlesGeo, particlesMat);
  scene.add(starfield);

  // 5. Mouse Parallax & Scroll Targets
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let scrollY = 0;
  let targetScrollY = 0;

  function onMouseMove(event) {
    mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
  }

  function onScroll() {
    targetScrollY = window.scrollY;
  }

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  // 6. Responsive Window Resize Handler
  const reducedMotion = prefersReducedMotion();

  function onResize() {
    const newWidth = container.clientWidth || window.innerWidth;
    const newHeight = container.clientHeight || window.innerHeight;

    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(newWidth, newHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const mobileCheck = window.innerWidth < 768;
    applyResponsiveLayout(mobileCheck);
    particlesMat.opacity = mobileCheck ? 0.42 : 0.75;

    if (reducedMotion) {
      renderer.render(scene, camera);
    }
  }

  window.addEventListener('resize', onResize);

  // 7. Theme Change Listener (Adjusts particle and light hues)
  window.addEventListener('themeChanged', (e) => {
    const isLight = e.detail.theme === 'light';
    primaryLight.intensity = isLight ? 1.8 : 2.5;
    ambientLight.intensity = isLight ? 0.9 : 0.7;
    particlesMat.color.setHex(isLight ? 0x0284c7 : 0x00f0ff);
    if (reducedMotion) {
      renderer.render(scene, camera);
    }
  });

  // 8. Animation & Render Loop with Lerp Smoothing
  let isRunning = true;
  let animationFrameId = null;

  function animate() {
    if (!isRunning) return;

    if (!reducedMotion) {
      // Smooth Mouse Easing (Lerp)
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Smooth Scroll Easing
      scrollY += (targetScrollY - scrollY) * 0.08;

      // Rotate Main Geometries
      torusKnot.rotation.x += 0.005;
      torusKnot.rotation.y += 0.008;

      icosahedron.rotation.x -= 0.006;
      icosahedron.rotation.z += 0.004;

      octahedron.rotation.y += 0.007;
      octahedron.rotation.x += 0.005;

      dodecahedron.rotation.z -= 0.005;
      dodecahedron.rotation.y -= 0.005;

      // Slow Drift of Particle Starfield
      starfield.rotation.y += 0.0004;
      starfield.rotation.x += 0.0002;

      // Parallax & Scroll-driven Camera Movement
      camera.position.x = mouse.x * 0.8;
      camera.position.y = mouse.y * 0.6 - (scrollY * 0.003);
      camera.position.z = 7 + (scrollY * 0.002);
      camera.lookAt(0, 0 - (scrollY * 0.002), 0);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    } else {
      renderer.render(scene, camera);
    }
  }

  // 9. Battery-Saving Visibility Control (Pause when off-screen or tab hidden)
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
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    }
  );

  // Initial Start
  animate();
}

// Auto-run when imported in index.html
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHero3D);
} else {
  initHero3D();
}

