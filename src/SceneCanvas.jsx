import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function SceneCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050b14);
    scene.fog = new THREE.Fog(0x050b14, 20, 66);

    const camera = new THREE.PerspectiveCamera(43, 1, 0.1, 150);
    camera.position.set(0, 1.4, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xb6d4f3, 0x101923, 1.45));
    const key = new THREE.DirectionalLight(0xe6f1ff, 2.5);
    key.position.set(-7, 11, 8);
    scene.add(key);
    const blueFill = new THREE.PointLight(0x287bd6, 115, 38);
    blueFill.position.set(-6, 3, -8);
    scene.add(blueFill);
    const warmFill = new THREE.PointLight(0xf58220, 65, 25);
    warmFill.position.set(5, 1, -28);
    scene.add(warmFill);

    const world = new THREE.Group();
    scene.add(world);

    const mat = {
      structure: new THREE.MeshStandardMaterial({ color: 0x17283b, metalness: 0.76, roughness: 0.3 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x829bb5, metalness: 0.86, roughness: 0.24 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x091522, metalness: 0.55, roughness: 0.32 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x284e70, metalness: 0.28, roughness: 0.16, transparent: true, opacity: 0.68, clearcoat: 1 }),
      screen: new THREE.MeshBasicMaterial({ color: 0x0c1b2b }),
      blue: new THREE.MeshBasicMaterial({ color: 0x4da5ff }),
      orange: new THREE.MeshBasicMaterial({ color: 0xf58220 }),
      white: new THREE.MeshBasicMaterial({ color: 0xd5e8ff }),
      muted: new THREE.MeshBasicMaterial({ color: 0x34516d })
    };

    const addBox = (parent, w, h, d, material, x, y, z) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };

    const addScreen = (parent, x, y, z, width, height, kind = "web") => {
      const frame = addBox(parent, width + 0.18, height + 0.18, 0.18, mat.metal, x, y, z);
      addBox(parent, width, height, 0.08, mat.screen, x, y, z + 0.11);
      addBox(parent, width * 0.96, 0.075, 0.025, mat.structure, x, y + height * 0.43, z + 0.17);
      addBox(parent, 0.12, 0.12, 0.025, mat.orange, x - width * 0.42, y + height * 0.43, z + 0.19);
      if (kind === "web") {
        addBox(parent, width * 0.43, height * 0.52, 0.035, mat.blue, x - width * 0.25, y - 0.03, z + 0.17);
        addBox(parent, width * 0.32, 0.055, 0.025, mat.white, x + width * 0.23, y + height * 0.19, z + 0.18);
        for (let i = 0; i < 3; i++) addBox(parent, width * (0.28 - i * 0.035), 0.035, 0.02, mat.muted, x + width * 0.19, y + 0.02 - i * 0.13, z + 0.18);
        addBox(parent, width * 0.29, 0.24, 0.025, mat.orange, x + width * 0.2, y - height * 0.31, z + 0.18);
      } else {
        addBox(parent, width * 0.22, height * 0.62, 0.025, mat.structure, x - width * 0.36, y - 0.03, z + 0.18);
        for (let i = 0; i < 4; i++) {
          addBox(parent, width * 0.48, 0.045, 0.025, i === 0 ? mat.blue : mat.muted, x + width * 0.12, y + height * 0.22 - i * 0.14, z + 0.18);
        }
        for (let i = 0; i < 5; i++) {
          const bar = addBox(parent, width * 0.055, height * (0.18 + (i % 3) * 0.09), 0.035, i === 3 ? mat.orange : mat.blue, x - width * 0.2 + i * width * 0.1, y - height * 0.31 + (height * (0.18 + (i % 3) * 0.09)) / 2, z + 0.19);
        }
      }
      return frame;
    };

    // A real architectural interior replaces decorative sci-fi geometry.
    addBox(world, 18, 0.32, 62, mat.dark, 0, -3.25, -10);
    addBox(world, 18, 0.22, 62, mat.structure, 0, 5.1, -10);
    addBox(world, 0.32, 8.2, 62, mat.structure, -8.8, 0.8, -10);
    addBox(world, 0.32, 8.2, 62, mat.structure, 8.8, 0.8, -10);

    // Large architectural ceiling beams and floor panels give scale and depth.
    for (let i = 0; i < 13; i++) {
      const z = 12 - i * 4.3;
      addBox(world, 17.4, 0.16, 0.32, mat.metal, 0, 4.92, z);
      addBox(world, 17.4, 0.055, 3.7, mat.structure, 0, -3.06, z - 1.9);
      addBox(world, 0.045, 0.025, 2.8, i % 4 === 0 ? mat.orange : mat.blue, -8.55, 4.78, z - 1.4);
      addBox(world, 0.045, 0.025, 2.8, mat.blue, 8.55, 4.78, z - 1.4);
    }

    // Opening: a focused idea is represented by a physical illuminated core,
    // not a floating decorative orb.
    const origin = new THREE.Group();
    origin.position.set(0, 0.35, 7.5);
    world.add(origin);
    addBox(origin, 2.5, 2.5, 0.28, mat.metal, 0, 0, 0);
    addBox(origin, 2.22, 2.22, 0.12, mat.dark, 0, 0, 0.2);
    addBox(origin, 0.12, 1.55, 0.06, mat.orange, -0.52, 0, 0.29);
    addBox(origin, 0.78, 0.12, 0.06, mat.blue, 0.05, 0.58, 0.29);
    addBox(origin, 0.58, 0.12, 0.06, mat.white, 0.15, 0.27, 0.29);

    // Chapter 2: an oversized web experience on a clean architectural display.
    const webLab = new THREE.Group();
    webLab.position.set(0, 0.15, 1.4);
    world.add(webLab);
    addScreen(webLab, 0, 0.5, 0, 6.3, 3.7, "web");
    addBox(webLab, 0.24, 1.15, 0.42, mat.metal, 0, -2.05, -0.05);
    addBox(webLab, 2.1, 0.16, 1.1, mat.structure, 0, -2.68, -0.05);
    addBox(webLab, 7.3, 0.12, 0.24, mat.blue, 0, -2.85, 0.35);

    // Chapter 3: a product engineering workstation with multiple real UI surfaces.
    const productLab = new THREE.Group();
    productLab.position.set(0.3, 0.1, -9.8);
    world.add(productLab);
    addScreen(productLab, -1.35, 0.65, 0, 4.1, 2.85, "dashboard");
    addScreen(productLab, 2.05, 0.1, -0.65, 2.5, 1.9, "dashboard");
    addBox(productLab, 0.18, 3.4, 0.22, mat.metal, -3.55, 0.35, 0);
    addBox(productLab, 0.18, 3.4, 0.22, mat.metal, 3.45, 0.35, -0.65);
    addBox(productLab, 7.4, 0.18, 2.1, mat.structure, 0, -1.55, -0.15);

    // Chapter 4: server and cloud infrastructure as a physical operations aisle.
    const infrastructure = new THREE.Group();
    infrastructure.position.set(0, 0.1, -21.5);
    world.add(infrastructure);
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 3; i++) {
        const x = side * (2.7 + i * 1.45);
        addBox(infrastructure, 1.08, 4.5, 1.35, mat.metal, x, -0.15, -i * 0.32);
        addBox(infrastructure, 0.94, 4.28, 1.22, mat.dark, x, -0.15, -i * 0.32 + 0.72);
        for (let shelf = 0; shelf < 7; shelf++) {
          const y = -1.95 + shelf * 0.58;
          addBox(infrastructure, 0.74, 0.38, 0.08, mat.structure, x, y, -i * 0.32 + 1.37);
          addBox(infrastructure, 0.08, 0.045, 0.035, shelf % 3 === 0 ? mat.orange : mat.blue, x - 0.27, y, -i * 0.32 + 1.43);
        }
      }
    }
    addBox(infrastructure, 1.7, 4.8, 0.16, mat.glass, 0, 0, -0.3);
    addBox(infrastructure, 0.12, 3.6, 0.08, mat.blue, 0, 0, -0.18);

    // Chapter 5: modular systems fit together into one coherent platform.
    const ecosystem = new THREE.Group();
    ecosystem.position.set(0, 0.1, -33.2);
    world.add(ecosystem);
    const moduleSpecs = [
      [-2.6, 0.75, 0, 1.8, 1.5, 1.1], [0, 1.55, -0.45, 2.0, 1.9, 1.25],
      [2.6, 0.75, 0, 1.8, 1.5, 1.1], [-1.3, -1.05, -0.2, 1.8, 1.45, 1.1],
      [1.3, -1.05, -0.2, 1.8, 1.45, 1.1]
    ];
    moduleSpecs.forEach(([x,y,z,w,h,d], index) => {
      addBox(ecosystem, w, h, d, mat.metal, x, y, z);
      addBox(ecosystem, w - 0.16, h - 0.16, 0.08, mat.dark, x, y, z + d / 2 + 0.05);
      addBox(ecosystem, w * 0.55, 0.09, 0.035, index === 2 ? mat.orange : mat.blue, x, y + h * 0.22, z + d / 2 + 0.1);
      addBox(ecosystem, w * 0.34, 0.055, 0.035, mat.white, x, y - h * 0.02, z + d / 2 + 0.1);
    });
    addBox(ecosystem, 7.8, 0.16, 0.16, mat.blue, 0, -2.1, 0.5);
    addBox(ecosystem, 0.16, 0.16, 4.1, mat.orange, 0, -0.05, 0.5);

    // The world is anchored by a restrained brand monument, not a generic portal.
    const brandMonument = new THREE.Group();
    brandMonument.position.set(0, 0.2, -39);
    world.add(brandMonument);
    addBox(brandMonument, 4.8, 5.2, 0.48, mat.metal, 0, 0, 0);
    addBox(brandMonument, 4.48, 4.88, 0.12, mat.dark, 0, 0, 0.31);
    addBox(brandMonument, 0.13, 3.65, 0.06, mat.orange, -1.35, 0, 0.4);
    addBox(brandMonument, 1.9, 0.12, 0.06, mat.blue, 0.15, 1.1, 0.4);
    addBox(brandMonument, 1.35, 0.1, 0.06, mat.white, 0.42, 0.75, 0.4);

    const cameraPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.8, 15), new THREE.Vector3(0, 0.65, 8),
      new THREE.Vector3(0.1, 0.35, -1), new THREE.Vector3(0, 0.45, -11),
      new THREE.Vector3(0, 0.5, -22), new THREE.Vector3(0, 0.4, -35),
      new THREE.Vector3(0, 0.25, -42)
    ]);

    const resize = () => {
      const width = element.clientWidth || window.innerWidth;
      const height = element.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.fov = width < 700 ? 54 : 43;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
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
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.12;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.07;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    onScroll();

    const render = () => {
      frame = requestAnimationFrame(render);
      currentProgress += (targetProgress - currentProgress) * 0.065;
      const point = cameraPath.getPointAt(currentProgress);
      const ahead = cameraPath.getPointAt(Math.min(0.999, currentProgress + 0.018));
      camera.position.lerp(new THREE.Vector3(point.x + pointerX, point.y + 1.1 + pointerY, point.z), 0.1);
      camera.lookAt(ahead.x, ahead.y + 0.45, ahead.z);
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="scene-canvas" ref={host} aria-hidden="true" />;
}
