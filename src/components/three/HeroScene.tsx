"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Quiet, ambient 3D computer + AI inference visualization for the landing hero. */
export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch { return; }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 8);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const canvas = renderer.domElement;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "display:block;width:100%;height:100%";
    root.appendChild(canvas);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 5, 7);
    scene.add(key);
    const greenLight = new THREE.PointLight(0x77b49b, 8, 14);
    greenLight.position.set(-2, 2, 3);
    scene.add(greenLight);
    const copperLight = new THREE.PointLight(0xc27e53, 5, 12);
    copperLight.position.set(3, -2, 2);
    scene.add(copperLight);

    const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x22352e, metalness: 0.68, roughness: 0.28 });
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 512; screenCanvas.height = 320;
    const ctx = screenCanvas.getContext("2d")!;
    const glow = ctx.createLinearGradient(0, 0, 512, 320);
    glow.addColorStop(0, "#142b23"); glow.addColorStop(1, "#1c4033");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, 512, 320);
    // Neural network / inference graph: layered nodes with connected pathways.
    const layers = [[[52, 160]], [[160, 76], [160, 160], [160, 244]], [[285, 112], [285, 208]], [[390, 160]], [[462, 160]]];
    const points: Array<[number, number][]> = layers as Array<[number, number][]>;
    ctx.lineWidth = 1.5;
    for (let l = 0; l < points.length - 1; l++) for (const a of points[l]) for (const b of points[l + 1]) {
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
      ctx.strokeStyle = "rgba(142,205,174,.21)"; ctx.stroke();
    }
    for (const layer of points) for (const [x, y] of layer) {
      ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#a6d7b6"; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(166,215,182,.24)"; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.fillStyle = "rgba(221,235,221,.8)";
    ctx.font = "12px monospace"; ctx.fillText("MODEL / INFERENCE", 24, 29);
    ctx.fillStyle = "#9bc9a8"; ctx.fillText("NEURAL NETWORK  ·  ACTIVE", 24, 296);
    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    const screenMaterial = new THREE.MeshBasicMaterial({ map: screenTexture });

    const computer = new THREE.Group(); scene.add(computer);
    const monitor = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.8, 0.22), frameMaterial);
    monitor.position.y = 0.72; computer.add(monitor);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(4.13, 2.5), screenMaterial);
    screen.position.set(0, 0.72, 0.116); computer.add(screen);
    const chin = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 0.025), frameMaterial);
    chin.position.set(0, -0.61, 0.125); computer.add(chin);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.76, 0.18), frameMaterial);
    stand.position.set(0, -1.12, -0.02); computer.add(stand);
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.68), frameMaterial);
    base.position.set(0, -1.53, 0.02); computer.add(base);
    const keyboard = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 0.7), frameMaterial);
    keyboard.position.set(0, -1.74, 0.52); computer.add(keyboard);

    // A few small data packets orbit the display; never a decorative blob.
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xa7cfaa });
    const packets = [0, 1, 2, 3].map((_, i) => {
      const node = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), packetMat);
      node.position.set(-2.45 + i * 1.62, 2.12 + (i % 2) * 0.2, -0.2);
      scene.add(node); return node;
    });
    const packetY = packets.map((packet) => packet.position.y);
    const signal = new THREE.Mesh(new THREE.TorusGeometry(2.68, 0.012, 6, 100), new THREE.MeshBasicMaterial({ color: 0x8ab29a, transparent: true, opacity: 0.32 }));
    signal.rotation.x = Math.PI / 2.8; signal.position.z = -0.7; scene.add(signal);

    let visible = true, pageVisible = document.visibilityState === "visible", disposed = false, raf = 0;
    const resize = () => {
      const width = root.clientWidth, height = root.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix();
      const small = width < 768;
      computer.scale.setScalar(small ? 0.73 : width < 1024 ? 0.84 : 1);
      computer.position.set(small ? 0.7 : 1.45, small ? -0.12 : 0, 0);
      signal.scale.setScalar(small ? 0.72 : 1);
    };
    const observer = new ResizeObserver(resize); observer.observe(root); resize();
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.01 });
    visibilityObserver.observe(root);
    const onVisibility = () => { pageVisible = document.visibilityState === "visible"; };
    const onMotion = (event: MediaQueryListEvent) => { reducedMotion = event.matches; if (reducedMotion) draw(); else raf = requestAnimationFrame(tick); };
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotion);
    const clock = new THREE.Clock();
    const draw = () => {
      const t = reducedMotion ? 0 : clock.getElapsedTime();
      computer.rotation.y = Math.sin(t * 0.2) * 0.055;
      computer.position.y = (root.clientWidth < 768 ? -0.12 : 0) + Math.sin(t * 0.7) * 0.035;
      signal.rotation.z = t * 0.08;
      packets.forEach((packet, i) => { packet.position.y = packetY[i] + Math.sin(t * 1.1 + i) * 0.08; });
      renderer.render(scene, camera);
    };
    function tick() {
      if (disposed) return;
      if (visible && pageVisible) draw();
      if (!reducedMotion) raf = requestAnimationFrame(tick);
    }
    if (reducedMotion) draw(); else raf = requestAnimationFrame(tick);
    return () => {
      disposed = true; cancelAnimationFrame(raf); observer.disconnect(); visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility); motionQuery.removeEventListener("change", onMotion);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      screenTexture.dispose(); renderer.dispose(); root.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} className="hero-computer-scene" aria-hidden="true" />;
}
