import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function SceneCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07101b);
    scene.fog = new THREE.Fog(0x07101b, 24, 88);

    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 180);
    camera.position.set(0, 0.1, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xc9def4, 0x17202b, 1.45));
    const key = new THREE.DirectionalLight(0xfff4e8, 2.4);
    key.position.set(-8, 13, 10);
    scene.add(key);
    const corridorBlue = new THREE.PointLight(0x347fc6, 95, 48);
    corridorBlue.position.set(0, 3.1, -22);
    scene.add(corridorBlue);

    const world = new THREE.Group();
    scene.add(world);
    const materials = {
      floor: new THREE.MeshStandardMaterial({ color: 0x182432, metalness: 0.42, roughness: 0.48 }),
      wall: new THREE.MeshStandardMaterial({ color: 0x26384a, metalness: 0.42, roughness: 0.52 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x0b1724, metalness: 0.55, roughness: 0.32 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x8da2b7, metalness: 0.82, roughness: 0.26 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x6a9bc1, metalness: 0.18, roughness: 0.12, transparent: true, opacity: 0.2, transmission: 0.24, thickness: 0.18 }),
      blue: new THREE.MeshStandardMaterial({ color: 0x287bd6, emissive: 0x103c70, emissiveIntensity: 1.25, metalness: 0.35, roughness: 0.28 }),
      orange: new THREE.MeshStandardMaterial({ color: 0xf58220, emissive: 0x6d2b00, emissiveIntensity: 0.7 }),
      screen: new THREE.MeshBasicMaterial({ color: 0x071a2b }),
      screenBlue: new THREE.MeshBasicMaterial({ color: 0x368bd4 }),
      screenLight: new THREE.MeshBasicMaterial({ color: 0xa8d3ff }),
      screenMuted: new THREE.MeshBasicMaterial({ color: 0x244966 }),
      white: new THREE.MeshStandardMaterial({ color: 0xe5edf5, roughness: 0.4 })
    };

    const box = (parent, w, h, d, material, x, y, z, cast = true) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    const makeSign = (parent, label, x, y, z, side) => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#0b1724";
      ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = "#f58220";
      ctx.fillRect(24, 25, 5, 78);
      ctx.fillStyle = "#eaf3fc";
      ctx.font = "600  thirtypx Arial";
      ctx.font = "600 30px Arial";
      ctx.fillText(label.toUpperCase(), 52, 76);
      ctx.fillStyle = "#83b7f2";
      ctx.font = "16px Arial";
      ctx.fillText("IVIRRAL TECHNOLOGIES", 54, 101);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), material);
      sign.position.set(x, y, z);
      sign.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      parent.add(sign);
    };

    const addMonitor = (parent, x, y, z, w = 1.8, h = 1.15, dashboard = false) => {
      box(parent, w + 0.12, h + 0.12, 0.12, materials.metal, x, y, z);
      box(parent, w, h, 0.055, materials.screen, x, y, z + 0.075);
      box(parent, w * 0.9, 0.055, 0.018, materials.screenMuted, x, y + h * 0.39, z + 0.11);
      box(parent, 0.08, 0.08, 0.025, materials.orange, x - w * 0.39, y + h * 0.39, z + 0.12);
      if (dashboard) {
        for (let i = 0; i < 4; i++) {
          box(parent, w * 0.18, h * (0.2 + (i % 2) * 0.1), 0.025, i === 2 ? materials.orange : materials.screenBlue, x - w * 0.3 + i * w * 0.2, y - h * 0.22, z + 0.12);
        }
        for (let i = 0; i < 3; i++) box(parent, w * 0.32, 0.035, 0.02, materials.screenMuted, x + w * 0.22, y + 0.13 - i * 0.15, z + 0.12);
      } else {
        box(parent, w * 0.38, h * 0.48, 0.025, materials.screenBlue, x - w * 0.25, y - 0.02, z + 0.12);
        box(parent, w * 0.26, 0.055, 0.02, materials.screenLight, x + w * 0.23, y + 0.2, z + 0.12);
        for (let i = 0; i < 3; i++) box(parent, w * 0.25, 0.028, 0.02, materials.screenMuted, x + w * 0.22, y + 0.02 - i * 0.12, z + 0.12);
      }
      box(parent, 0.12, 0.42, 0.16, materials.metal, x, y - h * 0.5 - 0.2, z);
      box(parent, 0.75, 0.07, 0.45, materials.dark, x, y - h * 0.5 - 0.43, z);
    };

    // A single building: long central gallery with six individually furnished rooms.
    box(world, 5.2, 0.28, 82, materials.dark, 0, -3.15, -31);
    box(world, 5.2, 0.16, 82, materials.wall, 0, 4.8, -31);
    box(world, 0.22, 7.9, 82, materials.wall, -2.62, 0.75, -31);
    box(world, 0.22, 7.9, 82, materials.wall, 2.62, 0.75, -31);
    for (let i = 0; i < 22; i++) {
      const z = 8 - i * 3.7;
      box(world, 5.05, 0.09, 0.16, materials.metal, 0, 4.58, z);
      box(world, 0.035, 0.025, 2.7, i % 5 === 0 ? materials.orange : materials.blue, -2.43, 4.43, z - 1.3, false);
      box(world, 0.035, 0.025, 2.7, materials.blue, 2.43, 4.43, z - 1.3, false);
      box(world, 5.05, 0.035, 0.12, materials.metal, 0, -2.98, z, false);
    }

    const roomData = [
      { name: "Reception", z: 3, side: 1, kind: "reception" },
      { name: "Web Studio", z: -9, side: -1, kind: "web" },
      { name: "Product Lab", z: -21, side: 1, kind: "product" },
      { name: "Automation Lab", z: -33, side: -1, kind: "automation" },
      { name: "Infrastructure", z: -45, side: 1, kind: "server" },
      { name: "Client Room", z: -57, side: -1, kind: "meeting" }
    ];

    roomData.forEach((room, index) => {
      const g = new THREE.Group();
      g.position.z = room.z;
      world.add(g);
      const s = room.side;
      const inner = s * 2.9;
      const outer = s * 9.1;
      const center = s * 5.9;

      // Room floor, ceiling, back wall and end walls. The corridor-facing side stays open.
      box(g, 6.2, 0.18, 9.4, materials.floor, s * 5.95, -3.04, 0);
      box(g, 6.2, 0.14, 9.4, materials.wall, s * 5.95, 4.52, 0);
      box(g, 0.18, 7.55, 9.4, materials.wall, outer, 0.72, 0);
      box(g, 6.2, 7.55, 0.18, materials.wall, center, 0.72, -4.7);
      box(g, 6.2, 7.55, 0.18, materials.wall, center, 0.72, 4.7);
      // Glazed side panels and a wide open entrance make the room readable from the gallery.
      box(g, 0.07, 6.7, 2.2, materials.glass, inner, 0.72, -3.45, false);
      box(g, 0.07, 6.7, 2.2, materials.glass, inner, 0.72, 3.45, false);
      box(g, 0.16, 0.16, 6.4, materials.metal, inner, 4.12, 0, false);
      box(g, 0.16, 0.16, 6.4, materials.metal, outer, 4.12, 0, false);
      const roomLight = new THREE.PointLight(index % 2 ? 0x4b91d2 : 0xffd6a4, 34, 15);
      roomLight.position.set(center, 2.7, 0);
      g.add(roomLight);

      // Doorway frame and a room identifier mounted just inside the entrance.
      box(g, 0.16, 5.4, 0.16, materials.metal, inner, -0.1, -2.8);
      box(g, 0.16, 5.4, 0.16, materials.metal, inner, -0.1, 2.8);
      makeSign(g, room.name, inner + s * 0.08, 3.35, 0, s);

      if (room.kind === "reception") {
        box(g, 3.7, 0.95, 1.15, materials.metal, center, -1.95, -0.65);
        box(g, 3.5, 0.72, 1.02, materials.dark, center, -1.8, -0.65);
        box(g, 2.4, 0.07, 0.035, materials.orange, center, -1.65, -0.12, false);
        box(g, 1.4, 0.07, 0.035, materials.blue, center, -1.42, -0.12, false);
        box(g, 1.25, 2.6, 0.18, materials.metal, center, 0.55, -3.7);
        box(g, 1.08, 2.42, 0.06, materials.dark, center, 0.55, -3.58);
        box(g, 0.12, 1.75, 0.04, materials.orange, center - 0.32, 0.55, -3.52);
        box(g, 0.62, 0.1, 0.04, materials.blue, center + 0.12, 1.12, -3.52);
      } else if (room.kind === "web" || room.kind === "product") {
        box(g, 4.9, 0.16, 1.65, materials.dark, center, -2.2, -0.5);
        addMonitor(g, center - 1.35, 0.55, -1.15, 1.75, 1.15, room.kind === "product");
        addMonitor(g, center + 1.15, 0.55, -1.15, 1.75, 1.15, true);
        box(g, 0.18, 0.72, 0.18, materials.metal, center, -2.55, 0.5);
        box(g, 2.8, 0.1, 0.85, materials.dark, center, -2.15, 0.5);
        addMonitor(g, center, 1.65, -3.85, 2.65, 1.55, room.kind === "product");
      } else if (room.kind === "automation") {
        box(g, 4.8, 0.18, 1.45, materials.dark, center, -2.25, -0.8);
        for (let i = 0; i < 4; i++) {
          const x = center - 1.8 + i * 1.2;
          box(g, 0.82, 0.92, 0.16, materials.metal, x, -1.7, -0.8);
          box(g, 0.68, 0.7, 0.055, materials.dark, x, -1.68, -0.69);
          box(g, 0.4, 0.06, 0.025, i === 2 ? materials.orange : materials.blue, x, -1.55, -0.65, false);
        }
        addMonitor(g, center, 1.15, -3.85, 3.1, 1.8, true);
        for (let i = 0; i < 3; i++) box(g, 0.65, 0.65, 0.65, materials.blue, center - 1.5 + i * 1.5, -2.25, 1.7);
      } else if (room.kind === "server") {
        for (let rack = 0; rack < 3; rack++) {
          const x = center - 2 + rack * 2;
          box(g, 1.35, 5.5, 1.0, materials.metal, x, -0.22, -0.55);
          box(g, 1.2, 5.28, 0.82, materials.dark, x, -0.22, 0.02);
          for (let shelf = 0; shelf < 8; shelf++) {
            const y = -2.55 + shelf * 0.65;
            box(g, 0.98, 0.42, 0.045, materials.wall, x, y, 0.46);
            box(g, 0.12, 0.045, 0.025, shelf % 3 === 0 ? materials.orange : materials.blue, x - 0.36, y, 0.49, false);
            box(g, 0.34, 0.025, 0.025, materials.metal, x + 0.12, y, 0.49, false);
          }
        }
      } else if (room.kind === "meeting") {
        box(g, 4.1, 0.22, 2.35, materials.metal, center, -1.75, -0.25);
        box(g, 3.9, 0.12, 2.15, materials.wall, center, -1.58, -0.25);
        for (let chair = 0; chair < 4; chair++) {
          const x = center - 2.15 + chair * 1.43;
          box(g, 0.72, 0.18, 0.72, materials.dark, x, -2.25, 1.65);
          box(g, 0.72, 1.05, 0.16, materials.metal, x, -1.72, 2.0);
        }
        addMonitor(g, center, 1.5, -3.9, 3.2, 1.75, true);
        box(g, 0.09, 2.0, 0.09, materials.blue, center - 2.3, -1.9, -3.5);
        box(g, 0.09, 2.0, 0.09, materials.orange, center + 2.3, -1.9, -3.5);
      }
    });

    // The camera travels along the gallery, then turns into each room's open entrance.
    const cameraPoints = [
      new THREE.Vector3(0, 0.25, 12),
      new THREE.Vector3(0.9, 0.05, 6.5),
      new THREE.Vector3(-0.8, 0.05, -5.5),
      new THREE.Vector3(0.9, 0.05, -17.5),
      new THREE.Vector3(-0.8, 0.05, -29.5),
      new THREE.Vector3(0.9, 0.05, -41.5),
      new THREE.Vector3(-0.8, 0.05, -53.5),
      new THREE.Vector3(0, 0.1, -64)
    ];
    const lookPoints = [
      new THREE.Vector3(0, 0.1, 4),
      new THREE.Vector3(5.8, 0.2, 3),
      new THREE.Vector3(-5.8, 0.2, -9),
      new THREE.Vector3(5.8, 0.2, -21),
      new THREE.Vector3(-5.8, 0.2, -33),
      new THREE.Vector3(5.8, 0.2, -45),
      new THREE.Vector3(-5.8, 0.2, -57),
      new THREE.Vector3(0, 0.2, -66)
    ];
    const cameraPath = new THREE.CatmullRomCurve3(cameraPoints);
    const lookPath = new THREE.CatmullRomCurve3(lookPoints);

    const resize = () => {
      const width = element.clientWidth || window.innerWidth;
      const height = element.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.fov = width < 700 ? 58 : 48;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(element);
    resize();

    let frame = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };
    const onPointer = (event) => {
      if (reducedMotion) return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.12;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.06;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    onScroll();

    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const ease = reducedMotion ? 1 : 0.055;
      currentProgress += (targetProgress - currentProgress) * ease;
      const point = cameraPath.getPointAt(currentProgress);
      const target = lookPath.getPointAt(currentProgress);
      camera.position.set(point.x + pointerX, point.y + 1.05 + pointerY, point.z);
      camera.lookAt(target);
      const pulse = 0.82 + Math.sin(clock.elapsedTime * 2.1) * 0.18;
      corridorBlue.intensity = 95 * pulse;
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const list = Array.isArray(object.material) ? object.material : [object.material];
          list.forEach((material) => {
            if (material.map) material.map.dispose();
            material.dispose();
          });
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="scene-canvas" ref={host} aria-hidden="true" />;
}
