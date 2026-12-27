/**
 * ============================================================================
 * PORTFOLIO 3D - SKILLS SPHERE (skills3d.js)
 * Interactive 3D Orbiting Skills Sphere for About Page
 * Features: Drag-to-Rotate with Inertia / Damping, Touch Friendly,
 * Dynamic High-Resolution Canvas Text Sprites, Responsive Geodesic Distribution,
 * and Battery-Saving Visibility Observers.
 * ============================================================================
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { isWebGLAvailable, prefersReducedMotion, setupVisibilityObserver } from './main.js';

export function initSkills3D() {
  const container = document.getElementById('skills-sphere-canvas');
  if (!container) return;

  if (!isWebGLAvailable()) {
    container.classList.add('webgl-fallback');
    return;
  }

  // 1. Scene, Camera, Renderer
  const scene = new THREE.Scene();
  const width = container.clientWidth || 600;
  const height = container.clientHeight || 450;

  const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
  camera.position.z = 6;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: window.devicePixelRatio < 2,
    powerPreference: 'high-performance',
  });

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  container.classList.add('has-webgl');

  // 2. Core Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
  scene.add(ambientLight);

  const centerLight = new THREE.PointLight(0x00f0ff, 2, 10);
  centerLight.position.set(0, 0, 0);
  scene.add(centerLight);

  // 3. Central Wireframe Icosahedron Core
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  const coreGeo = new THREE.IcosahedronGeometry(1.2, 1);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.18,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreGroup.add(coreMesh);

  // 4. Skills List & Canvas Text Sprite Generator (Populated with Hariom's Real Skills)
  const skills = [
    'JavaScript', 'Python', 'TypeScript', 'React.js',
    'Next.js', 'React Native', 'Expo', 'FastAPI',
    'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB',
    'Supabase', 'pgvector', 'ChromaDB', 'Generative AI',
    'RAG', 'AI Agents', 'Claude API', 'Gemini API',
    'Groq AI', 'OpenRouter', 'Docker', 'Cloud Run'
  ];

  /**
   * Generates a sharp 2D Canvas Sprite with cyber pill styling
   */
  function createTextSprite(text) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 80;
    const ctx = canvas.getContext('2d');

    // Rounded Pill Background
    ctx.fillStyle = 'rgba(18, 19, 28, 0.85)';
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(10, 10, 236, 60, 30);
    ctx.fill();
    ctx.stroke();

    // Text Rendering
    ctx.font = 'bold 24px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 40);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const spriteMat = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
    });

    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(1.25, 0.4, 1);
    return sprite;
  }

  // 5. Fibonacci Sphere Distribution for Uniform Spacing
  const sphereGroup = new THREE.Group();
  scene.add(sphereGroup);

  const isMobile = window.innerWidth < 768;
  const radius = isMobile ? 1.9 : 2.4;
  const total = skills.length;
  const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

  skills.forEach((skill, i) => {
    const y = 1 - (i / (total - 1)) * 2; // y goes from 1 to -1
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = phi * i;

    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const sprite = createTextSprite(skill);
    sprite.position.set(x * radius, y * radius, z * radius);
    sphereGroup.add(sprite);

    // Glowing Node Dot at base
    const dotGeo = new THREE.SphereGeometry(0.04, 8, 8);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.copy(sprite.position);
    sphereGroup.add(dot);
  });

  // 6. Interactive Drag-to-Rotate with Inertia / Damping
  let isDragging = false;
  let previousPointerPosition = { x: 0, y: 0 };
  const rotationVelocity = { x: 0.002, y: 0.003 };
  const damping = 0.95;

  function onPointerDown(e) {
    isDragging = true;
    previousPointerPosition = {
      x: e.clientX || (e.touches && e.touches[0].clientX) || 0,
      y: e.clientY || (e.touches && e.touches[0].clientY) || 0,
    };
  }

  function onPointerMove(e) {
    if (!isDragging) return;

    const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const currentY = e.clientY || (e.touches && e.touches[0].clientY) || 0;

    const deltaX = currentX - previousPointerPosition.x;
    const deltaY = currentY - previousPointerPosition.y;

    rotationVelocity.y = deltaX * 0.005;
    rotationVelocity.x = deltaY * 0.005;

    previousPointerPosition = { x: currentX, y: currentY };
  }

  function onPointerUp() {
    isDragging = false;
  }

  // Pointer & Touch Events
  container.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  // 7. Resize & Theme Handlers
  const reducedMotion = prefersReducedMotion();

  function onResize() {
    const newWidth = container.clientWidth || 600;
    const newHeight = container.clientHeight || 450;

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
    coreMat.color.setHex(isLight ? 0x0284c7 : 0x00f0ff);
    if (reducedMotion) {
      renderer.render(scene, camera);
    }
  });

  // 8. Animation & Render Loop
  let isRunning = true;
  let animationFrameId = null;

  function animate() {
    if (!isRunning) return;

    if (!reducedMotion) {
      // Apply momentum
      sphereGroup.rotation.y += rotationVelocity.y;
      sphereGroup.rotation.x += rotationVelocity.x;
      coreGroup.rotation.y -= rotationVelocity.y * 0.5;

      // Inertia decay towards gentle auto-rotation
      if (!isDragging) {
        rotationVelocity.x *= damping;
        rotationVelocity.y = rotationVelocity.y * damping + 0.0015 * (1 - damping);
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    } else {
      renderer.render(scene, camera);
    }
  }

  // 9. Visibility Observer (Pause when off-screen)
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
  document.addEventListener('DOMContentLoaded', initSkills3D);
} else {
  initSkills3D();
}
