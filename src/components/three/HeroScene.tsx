"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * HeroScene — ambient Liquid-Glass 3D backdrop for the hero.
 *
 * Design notes (iOS 27 Liquid Glass):
 *  - Frosted/ refractive glass objects (transmission material) floating
 *    over a soft lavender gradient — the material *is* the aesthetic.
 *  - Slow, calm motion (Apple: motion conveys calm confidence).
 *  - Respects prefers-reduced-motion → renders a single static frame.
 *  - Pauses offscreen / when the tab is hidden (performance budget).
 *  - Canvas carries role="img" + aria-label (threejs a11y guideline).
 */
export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return; // no WebGL — decorative only, silently skip
    }

    const canvas = renderer.domElement;
    canvas.setAttribute("role", "img");
    canvas.setAttribute(
      "aria-label",
      "Decorative 3D animation of floating glass shapes"
    );
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 0, 7.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    /* ── Soft gradient backdrop (what the glass refracts) ───────── */
    const bgCanvas = document.createElement("canvas");
    bgCanvas.width = 512;
    bgCanvas.height = 512;
    const ctx = bgCanvas.getContext("2d")!;
    const grad = ctx.createRadialGradient(200, 170, 40, 256, 256, 420);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.45, "#ece9fe");
    grad.addColorStop(0.8, "#e4edff");
    grad.addColorStop(1, "#f5f5f7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    // second soft violet blob for depth
    const grad2 = ctx.createRadialGradient(360, 360, 20, 360, 360, 260);
    grad2.addColorStop(0, "rgba(196,181,253,0.55)");
    grad2.addColorStop(1, "rgba(196,181,253,0)");
    ctx.fillStyle = grad2;
    ctx.fillRect(0, 0, 512, 512);
    const bgTexture = new THREE.CanvasTexture(bgCanvas);
    bgTexture.colorSpace = THREE.SRGBColorSpace;
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(46, 46),
      new THREE.MeshBasicMaterial({ map: bgTexture, depthWrite: false })
    );
    backdrop.position.z = -10;
    scene.add(backdrop);

    /* ── Lighting ───────────────────────────────────────────────── */
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(4, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc4b5fd, 1.2);
    rim.position.set(-5, -2, 3);
    scene.add(rim);
    const fill = new THREE.PointLight(0x818cf8, 6, 30);
    fill.position.set(-3, 3, 4);
    scene.add(fill);

    /* ── Glass materials ────────────────────────────────────────── */
    const glassViolet = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 1,
      thickness: 1.6,
      roughness: 0.06,
      ior: 1.45,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      attenuationColor: new THREE.Color(0x8b5cf6),
      attenuationDistance: 3.2,
      specularIntensity: 1,
      envMapIntensity: 1,
    });

    const glassClear = glassViolet.clone();
    glassClear.attenuationColor = new THREE.Color(0x93c5fd);
    glassClear.attenuationDistance = 4.5;
    glassClear.thickness = 0.9;

    /* ── Composition — a calm "glass pebble" system ─────────────── */
    const group = new THREE.Group();
    scene.add(group);

    // Main pebble
    const main = new THREE.Mesh(
      new THREE.SphereGeometry(1.28, 72, 72),
      glassViolet
    );
    main.scale.set(1, 0.94, 1);
    group.add(main);

    // Orbit ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.11, 28, 160),
      glassClear
    );
    ring.rotation.x = Math.PI / 2.35;
    ring.rotation.y = 0.38;
    group.add(ring);

    // Satellites
    const satA = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 48, 48),
      glassClear
    );
    const satB = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 48, 48),
      glassViolet
    );
    group.add(satA, satB);

    /* ── Sizing ─────────────────────────────────────────────────── */
    let width = 0;
    let height = 0;
    const layout = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      // Desktop: object floats right-of-center (content lives left).
      // Mobile:  centered, slightly raised, calmer scale.
      const desktop = width >= 1024;
      group.position.x = desktop ? 2.35 : 0;
      group.position.y = desktop ? 0.1 : 1.15;
      const s = desktop ? 1 : width >= 640 ? 0.78 : 0.62;
      group.scale.setScalar(s);
      backdrop.position.x = group.position.x;
    };
    layout();
    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(container);

    /* ── Interaction — gentle mouse parallax ────────────────────── */
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    /* ── Visibility gating ──────────────────────────────────────── */
    let inView = true;
    let pageVisible = document.visibilityState === "visible";
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(container);
    const onVisibility = () => {
      pageVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibility);

    /* ── Render loop ────────────────────────────────────────────── */
    const clock = new THREE.Clock();
    let raf = 0;
    let disposed = false;

    const renderFrame = () => {
      const t = clock.getElapsedTime();

      // Idle motion — slow and calm
      main.position.y = Math.sin(t * 0.55) * 0.14;
      main.rotation.y = t * 0.1;
      ring.rotation.z = t * 0.14;
      satA.position.set(
        Math.cos(t * 0.42) * 2.6,
        Math.sin(t * 0.42) * 0.85,
        Math.sin(t * 0.42) * 1.5
      );
      satB.position.set(
        Math.cos(-t * 0.55 + 2.2) * 2.15,
        Math.sin(-t * 0.55 + 2.2) * 0.7,
        Math.cos(t * 0.55 + 2.2) * 1.35
      );

      // Parallax lerp
      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;
      group.rotation.y = pointer.x;
      group.rotation.x = pointer.y;

      renderer.render(scene, camera);
    };

    const loop = () => {
      if (disposed) return;
      if (inView && pageVisible) renderFrame();
      raf = requestAnimationFrame(loop);
    };

    if (reducedMotion) {
      renderFrame(); // single static frame
    } else {
      raf = requestAnimationFrame(loop);
    }

    /* ── Cleanup ────────────────────────────────────────────────── */
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[];
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      bgTexture.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) container.removeChild(canvas);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="false"
      className="absolute inset-0 z-0 pointer-events-none opacity-55 lg:opacity-100"
    />
  );
}
