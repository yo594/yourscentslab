"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type ThreeBottleProps = {
  dark?: boolean;
};

export function ThreeBottle({ dark = false }: ThreeBottleProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) {
      return;
    }

    const loadingTimer = window.setTimeout(() => setCanvasReady(false), 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.35, 7);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearAlpha(0);
    mount.appendChild(renderer.domElement);
    const readyTimer = window.setTimeout(() => setCanvasReady(true), 0);

    const group = new THREE.Group();
    scene.add(group);

    const glass = new THREE.MeshPhysicalMaterial({
      color: dark ? 0xf8f8f2 : 0xffffff,
      metalness: 0.08,
      roughness: 0.12,
      transmission: 0.45,
      transparent: true,
      opacity: 0.72,
      clearcoat: 1
    });

    const label = new THREE.MeshStandardMaterial({
      color: dark ? 0x101010 : 0xf5f2eb,
      metalness: 0.18,
      roughness: 0.32
    });

    const capMaterial = new THREE.MeshStandardMaterial({
      color: 0x050505,
      metalness: 0.82,
      roughness: 0.22
    });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 2.9, 64), glass);
    body.position.y = -0.25;
    group.add(body);

    const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.95, 0.38, 64), glass);
    shoulder.position.y = 1.38;
    group.add(shoulder);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.62, 48), glass);
    neck.position.y = 1.88;
    group.add(neck);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.68, 48), capMaterial);
    cap.position.y = 2.42;
    group.add(cap);

    const plate = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.82, 0.035), label);
    plate.position.set(0, -0.25, 1.055);
    group.add(plate);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.07, 1.07, 0.08, 64), capMaterial);
    base.position.y = -1.76;
    group.add(base);

    const particleMaterial = new THREE.PointsMaterial({
      color: dark ? 0xffffff : 0xb7b7b0,
      size: 0.035,
      transparent: true,
      opacity: 0.68
    });
    const particleGeometry = new THREE.BufferGeometry();
    const particles = new Float32Array(120 * 3);
    for (let index = 0; index < particles.length; index += 3) {
      particles[index] = (Math.random() - 0.5) * 5;
      particles[index + 1] = (Math.random() - 0.5) * 4.4;
      particles[index + 2] = (Math.random() - 0.5) * 2.8;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particles, 3));
    const particleCloud = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleCloud);

    const light = new THREE.DirectionalLight(0xffffff, 3.2);
    light.position.set(2, 4, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 1.6));

    let targetX = 0;
    let targetY = 0;
    let raf = 0;

    const handlePointer = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.7;
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.35;
    };

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    const animate = () => {
      group.rotation.y += (targetX + Math.sin(Date.now() * 0.0007) * 0.2 - group.rotation.y) * 0.035;
      group.rotation.x += (-targetY - group.rotation.x) * 0.035;
      particleCloud.rotation.y += 0.0018;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };

    resize();
    animate();
    mount.addEventListener("pointermove", handlePointer);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(loadingTimer);
      window.clearTimeout(readyTimer);
      mount.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      body.geometry.dispose();
      shoulder.geometry.dispose();
      neck.geometry.dispose();
      cap.geometry.dispose();
      plate.geometry.dispose();
      base.geometry.dispose();
      particleGeometry.dispose();
      glass.dispose();
      label.dispose();
      capMaterial.dispose();
      particleMaterial.dispose();
      renderer.domElement.remove();
    };
  }, [dark]);

  return (
    <div className="relative h-full min-h-[320px] w-full" aria-hidden="true">
      <div ref={mountRef} className="absolute inset-0" />
      {!canvasReady ? <BottleFallback dark={dark} /> : null}
    </div>
  );
}

function BottleFallback({ dark }: { dark: boolean }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="fallback-orbit">
        <span />
        <span />
        <span />
      </div>
      <div className={`fallback-bottle ${dark ? "fallback-bottle-dark" : ""}`}>
        <div className="fallback-cap" />
        <div className="fallback-neck" />
        <div className="fallback-glass">
          <div className="fallback-label">
            <span>YSL</span>
            <small>EXTRAIT</small>
          </div>
        </div>
        <div className="fallback-base" />
      </div>
    </div>
  );
}
