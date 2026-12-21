"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** A still, transparent 3D desktop workstation with an AI network on-screen. */
export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch { return; }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 8);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const canvas = renderer.domElement;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "display:block;width:100%;height:100%";
    mount.appendChild(canvas);

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const key = new THREE.DirectionalLight(0xffffff, 2);
    key.position.set(3, 4, 6);
    scene.add(key);
    const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x263c32, metalness: 0.38, roughness: 0.42 });

    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 480; screenCanvas.height = 300;
    const ctx = screenCanvas.getContext("2d")!;
    const wash = ctx.createLinearGradient(0, 0, 480, 300);
    wash.addColorStop(0, "#17382b"); wash.addColorStop(1, "#264d3d");
    ctx.fillStyle = wash; ctx.fillRect(0, 0, 480, 300);
    const layers: Array<Array<[number, number]>> = [
      [[42, 150]], [[145, 68], [145, 150], [145, 232]],
      [[260, 105], [260, 195]], [[365, 150]], [[438, 150]],
    ];
    ctx.lineWidth = 1.2;
    for (let layer = 0; layer < layers.length - 1; layer++) {
      for (const [x1, y1] of layers[layer]) for (const [x2, y2] of layers[layer + 1]) {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.strokeStyle = "rgba(202,231,205,.25)"; ctx.stroke();
      }
    }
    for (const layer of layers) for (const [x, y] of layer) {
      ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#c2ddbc"; ctx.fill();
    }
    ctx.font = "12px monospace"; ctx.fillStyle = "#d8e8d7";
    ctx.fillText("AI / NEURAL NETWORK", 22, 28);
    ctx.fillStyle = "#bad6b9"; ctx.fillText("INFERENCE READY", 22, 282);
    const texture = new THREE.CanvasTexture(screenCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const machine = new THREE.Group(); scene.add(machine);
    const body = new THREE.Mesh(new THREE.BoxGeometry(4.5, 2.9, .2), frameMaterial);
    body.position.y = .65; machine.add(body);
    const display = new THREE.Mesh(new THREE.PlaneGeometry(4.22, 2.62), new THREE.MeshBasicMaterial({ map: texture }));
    display.position.set(0, .65, .106); machine.add(display);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(.44, .8, .18), frameMaterial);
    stand.position.set(0, -.96, -.02); machine.add(stand);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(1.85, .14, .72), frameMaterial);
    foot.position.set(0, -1.4, .04); machine.add(foot);
    const keyboard = new THREE.Mesh(new THREE.BoxGeometry(2.55, .1, .68), frameMaterial);
    keyboard.position.set(0, -1.58, .55); machine.add(keyboard);

    const draw = () => {
      const width = mount.clientWidth, height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height; camera.updateProjectionMatrix();
      machine.scale.setScalar(width < 768 ? .72 : width < 1024 ? .84 : 1);
      machine.position.set(width < 768 ? .6 : 1.35, 0, 0);
      renderer.render(scene, camera);
    };
    const resize = new ResizeObserver(draw);
    resize.observe(mount);
    draw();
    return () => {
      resize.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          (Array.isArray(object.material) ? object.material : [object.material]).forEach((material) => material.dispose());
        }
      });
      texture.dispose(); renderer.dispose(); mount.removeChild(canvas);
    };
  }, []);
  return <div ref={mountRef} className="hero-computer-scene" aria-hidden="true" />;
}
