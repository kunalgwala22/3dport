"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * CinematicLayer
 * ---------------------------------------------------------------------
 * A transparent, full-bleed canvas of slow-drifting bokeh particles —
 * warm amber/white embers with a few cool, soft-blue motes for depth —
 * rendered with additive blending so they glow rather than draw.
 *
 * Pure imperative Three.js: nothing here triggers a React re-render.
 * The whole scene lives in refs and is mutated inside one rAF loop,
 * and every GPU resource is disposed on unmount.
 */
export default function CinematicLayer({ className }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCompact = window.innerWidth < 760;

    // ---- renderer -------------------------------------------------
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // ---- scene / camera --------------------------------------------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.z = 18;

    // ---- soft circular sprite (radial-gradient drawn to a canvas) --
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 128;
    spriteCanvas.height = 128;
    const ctx = spriteCanvas.getContext("2d");
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.35, "rgba(255,255,255,0.55)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    // ---- particles ---------------------------------------------------
    const COUNT = prefersReducedMotion ? 24 : isCompact ? 38 : 78;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    const phases = new Float32Array(COUNT);
    const speeds = new Float32Array(COUNT);
    const drift = new Float32Array(COUNT);

    const amber = new THREE.Color("#ff9a4d");
    const white = new THREE.Color("#fff3e2");
    const blue = new THREE.Color("#8fe3e8");

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 26; // x
      positions[i3 + 1] = (Math.random() - 0.5) * 16; // y
      positions[i3 + 2] = (Math.random() - 0.5) * 14; // z

      const isBlue = Math.random() < 0.14;
      const tint = isBlue ? blue : Math.random() < 0.55 ? amber : white;
      const c = tint.clone().multiplyScalar(0.85 + Math.random() * 0.3);
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;

      sizes[i] = 0.55 + Math.random() * 1.65;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.15 + Math.random() * 0.25;
      drift[i] = 0.04 + Math.random() * 0.07;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: 0.9,
      map: spriteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // ---- mouse parallax state ---------------------------------------
    const mouse = { x: 0, y: 0 };
    const targetCam = { x: 0, y: 0 };

    function onPointerMove(e) {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // ---- resize -------------------------------------------------------
    function onResize() {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // ---- pause when tab is hidden --------------------------------------
    let running = true;
    function onVisibility() {
      running = document.visibilityState === "visible";
      if (running) animate();
    }
    document.addEventListener("visibilitychange", onVisibility);

    // ---- animation loop -------------------------------------------------
    const clock = new THREE.Clock();
    let rafId = null;
    const posAttr = geometry.attributes.position;

    function animate() {
      if (!running) return;
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        for (let i = 0; i < COUNT; i++) {
          const i3 = i * 3;
          // slow sine-wave float + gentle upward drift, wrapping at top
          posAttr.array[i3 + 1] += Math.sin(t * speeds[i] + phases[i]) * 0.0009 + drift[i] * 0.0035;
          posAttr.array[i3] += Math.cos(t * speeds[i] * 0.6 + phases[i]) * 0.0006;
          if (posAttr.array[i3 + 1] > 9) {
            posAttr.array[i3 + 1] = -9;
          }
        }
        posAttr.needsUpdate = true;
        points.rotation.y = Math.sin(t * 0.02) * 0.05;
      }

      // smooth camera parallax toward pointer
      targetCam.x += (mouse.x * 1.1 - targetCam.x) * 0.02;
      targetCam.y += (-mouse.y * 0.7 - targetCam.y) * 0.02;
      camera.position.x = targetCam.x;
      camera.position.y = targetCam.y;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }
    animate();

    // ---- cleanup -----------------------------------------------------
    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      spriteTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
