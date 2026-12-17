import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SceneCanvas() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 8.8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    host.appendChild(renderer.domElement);

    const world = new THREE.Group();
    scene.add(world);

    const coreGeometry = new THREE.IcosahedronGeometry(1.55, 2);
    const core = new THREE.Mesh(
      coreGeometry,
      new THREE.MeshBasicMaterial({
        color: 0x438be8,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      })
    );
    world.add(core);

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.16, 3),
      new THREE.MeshBasicMaterial({
        color: 0x8dc4ff,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      })
    );
    world.add(inner);

    const particleCount = 1450;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const blue = new THREE.Color(0x438be8);
    const orange = new THREE.Color(0xf58220);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.0 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      const color = Math.random() > 0.9 ? orange : blue;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        size: 0.022,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
      })
    );
    world.add(particles);

    const rings = [];
    [2.05, 2.38, 2.72].forEach((radius, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.006, 8, 180),
        new THREE.MeshBasicMaterial({
          color: index === 1 ? 0xf58220 : 0x438be8,
          transparent: true,
          opacity: index === 1 ? 0.52 : 0.28,
        })
      );
      ring.rotation.set(0.8 + index * 0.45, 0.25 + index * 0.35, index * 0.5);
      world.add(ring);
      rings.push(ring);
    });

    const nodeGroup = new THREE.Group();
    world.add(nodeGroup);
    const nodePoints = [
      [2.75, 0.65, 0.3], [-2.5, 1.1, -0.4], [0.35, -2.65, 0.6],
      [1.7, 1.9, -1.15], [-1.6, -1.85, 1.0], [0.2, 2.8, 0.2],
    ];
    nodePoints.forEach((point, index) => {
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(index === 1 ? 0.075 : 0.05, 14, 14),
        new THREE.MeshBasicMaterial({ color: index === 1 ? 0xf58220 : 0x9acbff })
      );
      node.position.set(...point);
      nodeGroup.add(node);
      const lineGeometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(...point),
      ]);
      const line = new THREE.Line(
        lineGeometry,
        new THREE.LineBasicMaterial({ color: index === 1 ? 0xf58220 : 0x438be8, transparent: true, opacity: 0.3 })
      );
      nodeGroup.add(line);
    });

    const resize = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.35;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".journey-section",
        start: "top top",
        end: "bottom bottom",
        scrub: reducedMotion ? false : 1.2,
      },
    });
    timeline
      .to(world.rotation, { y: Math.PI * 1.25, x: 0.48, ease: "none" }, 0)
      .to(world.scale, { x: 1.23, y: 1.23, z: 1.23, ease: "none" }, 0.18)
      .to(camera.position, { z: 6.6, ease: "none" }, 0.28)
      .to(world.position, { x: -0.42, y: 0.05, ease: "none" }, 0.45)
      .to(world.rotation, { z: 0.72, ease: "none" }, 0.55);

    let frame = 0;
    const render = () => {
      frame = requestAnimationFrame(render);
      if (!reducedMotion) {
        world.rotation.y += 0.0011;
        particles.rotation.y -= 0.00035;
        rings.forEach((ring, index) => {
          ring.rotation.z += (index % 2 === 0 ? 1 : -1) * 0.0007;
        });
        world.rotation.x += (pointerY - world.rotation.x) * 0.012;
        world.rotation.z += (pointerX - world.rotation.z) * 0.012;
      }
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      timeline.scrollTrigger?.kill();
      timeline.kill();
      scene.traverse((object) => {
        object.geometry?.dispose?.();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material?.dispose?.();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="scene-canvas" ref={hostRef} aria-hidden="true" />;
}