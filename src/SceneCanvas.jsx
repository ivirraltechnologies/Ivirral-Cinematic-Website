import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function SceneCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050a12);
    scene.fog = new THREE.FogExp2(0x050a12, 0.012);

    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 180);
    camera.position.set(0, 1.1, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0x9ebfe8, 0x10131b, 1.4));
    const key = new THREE.DirectionalLight(0xdceaff, 2.4);
    key.position.set(-5, 9, 8);
    scene.add(key);
    const blueLight = new THREE.PointLight(0x287bd6, 170, 34);
    blueLight.position.set(-5, 2, -9);
    scene.add(blueLight);
    const amberLight = new THREE.PointLight(0xf58220, 110, 25);
    amberLight.position.set(4, -1, -25);
    scene.add(amberLight);

    const world = new THREE.Group();
    scene.add(world);
    const materials = {
      dark: new THREE.MeshStandardMaterial({ color: 0x101d2c, metalness: 0.78, roughness: 0.28 }),
      steel: new THREE.MeshStandardMaterial({ color: 0x8da8c5, metalness: 0.88, roughness: 0.2 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x4f91d1, metalness: 0.3, roughness: 0.12, transparent: true, opacity: 0.42, transmission: 0.25, thickness: 0.8, side: THREE.DoubleSide }),
      blue: new THREE.MeshBasicMaterial({ color: 0x69b7ff }),
      orange: new THREE.MeshBasicMaterial({ color: 0xf58220 }),
      panel: new THREE.MeshPhysicalMaterial({ color: 0x172a40, metalness: 0.48, roughness: 0.24, clearcoat: 0.9 })
    };

    // A single architectural spine carries every chapter through the same world.
    const spinePoints = [
      new THREE.Vector3(0, 0, 15), new THREE.Vector3(0, 0.2, 7),
      new THREE.Vector3(0.6, 0.6, -2), new THREE.Vector3(-0.6, 0.2, -11),
      new THREE.Vector3(0, 0.7, -21), new THREE.Vector3(0, 0.2, -34)
    ];
    const cameraPath = new THREE.CatmullRomCurve3(spinePoints);
    const railPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.4, -1.1, 15), new THREE.Vector3(-3.1, -0.8, 5),
      new THREE.Vector3(-2.6, -0.3, -5), new THREE.Vector3(-3.2, -0.9, -16),
      new THREE.Vector3(-2.8, -0.4, -34)
    ]);
    const railPath2 = new THREE.CatmullRomCurve3(railPath.getPoints(40).map((p) => new THREE.Vector3(-p.x, p.y, p.z)));
    [railPath, railPath2].forEach((path, index) => {
      const rail = new THREE.Mesh(new THREE.TubeGeometry(path, 180, 0.035, 8, false), index ? materials.orange : materials.blue);
      world.add(rail);
    });

    // Repeating structural ribs make the camera journey feel like one continuous place.
    for (let i = 0; i < 18; i++) {
      const z = 13 - i * 2.65;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(4.4 + Math.sin(i * 0.5) * 0.35, 0.025, 8, 120), i % 5 === 0 ? materials.orange : materials.steel);
      ring.position.set(Math.sin(i * 0.42) * 0.45, Math.cos(i * 0.35) * 0.3, z);
      ring.rotation.x = Math.PI / 2 + Math.sin(i * 0.25) * 0.08;
      ring.scale.y = 0.72;
      world.add(ring);
      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.035, 0.06), materials.dark);
      crossbar.position.set(ring.position.x, ring.position.y - 2.4, z);
      world.add(crossbar);
    }

    // The original spark travels through the same architecture.
    const spark = new THREE.Group();
    const sparkCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 2), new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0x2b8de8, emissiveIntensity: 2.2, metalness: 0.25, roughness: 0.12 }));
    spark.add(sparkCore);
    const sparkHalo = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.018, 8, 80), materials.orange);
    sparkHalo.rotation.x = 0.8;
    spark.add(sparkHalo);
    const sparkLight = new THREE.PointLight(0x5caeff, 90, 9);
    spark.add(sparkLight);
    world.add(spark);

    // Chapter two: a dimensional web surface, built from physical planes and light.
    const webScene = new THREE.Group();
    webScene.position.set(-0.1, 0.2, 5.8);
    world.add(webScene);
    const webFrame = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.35, 0.12), materials.steel);
    webScene.add(webFrame);
    const webFace = new THREE.Mesh(new THREE.BoxGeometry(5.58, 3.13, 0.05), materials.panel);
    webFace.position.z = 0.08;
    webScene.add(webFace);
    for (let i = 0; i < 5; i++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(4.65 - i * 0.32, 0.035, 0.025), i === 0 ? materials.orange : materials.blue);
      line.position.set(-0.1, 0.85 - i * 0.38, 0.12);
      webScene.add(line);
    }
    const webOrb = new THREE.Mesh(new THREE.SphereGeometry(0.48, 32, 32), materials.glass);
    webOrb.position.set(1.75, -0.45, 0.18);
    webScene.add(webOrb);

    // Chapter three: stacked application surfaces in the same material language.
    const appScene = new THREE.Group();
    appScene.position.set(0.4, 0.25, -2.5);
    world.add(appScene);
    for (let i = 0; i < 4; i++) {
      const card = new THREE.Mesh(new THREE.BoxGeometry(3.6 - i * 0.25, 2.35 - i * 0.15, 0.1), i === 0 ? materials.steel : materials.panel);
      card.position.set((i - 1.5) * 0.42, (i - 1.5) * -0.24, -i * 0.34);
      card.rotation.y = (i - 1.5) * -0.08;
      appScene.add(card);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.045, 0.035), i === 0 ? materials.orange : materials.blue);
      bar.position.set(card.position.x - 0.1, card.position.y + 0.55, card.position.z + 0.08);
      appScene.add(bar);
    }

    // Chapter four: a network that grows out of the architecture.
    const network = new THREE.Group();
    network.position.set(0, 0.2, -10.5);
    world.add(network);
    const nodes = [];
    const nodePositions = [[-2.6,0.8,0],[0,1.55,-0.2],[2.5,0.55,0],[-1.4,-1.1,-0.3],[1.25,-1.25,-0.2],[0,0,1.2]];
    nodePositions.forEach((position, index) => {
      const node = new THREE.Mesh(new THREE.IcosahedronGeometry(index === 1 ? 0.38 : 0.25, 1), index === 2 ? materials.orange : materials.glass);
      node.position.set(...position);
      network.add(node);
      nodes.push(node.position.clone());
    });
    [[0,1],[1,2],[0,3],[3,4],[4,2],[1,5],[5,3],[5,4]].forEach(([a,b], index) => {
      const points = [nodes[a], nodes[b]];
      const link = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 24, 0.018, 6, false), index % 3 === 0 ? materials.orange : materials.blue);
      network.add(link);
    });


    // Final chapter: the separate forms resolve into one quiet central monument.
    const finale = new THREE.Group();
    finale.position.set(0, 0.25, -18.2);
    world.add(finale);
    const monolith = new THREE.Mesh(new THREE.BoxGeometry(1.35, 4.6, 0.42), materials.steel);
    monolith.position.set(0, 0, -0.4);
    monolith.rotation.z = -0.08;
    finale.add(monolith);
    const monolithFace = new THREE.Mesh(new THREE.BoxGeometry(1.08, 4.28, 0.08), materials.panel);
    monolithFace.position.set(0, 0, -0.14);
    finale.add(monolithFace);
    const monolithLine = new THREE.Mesh(new THREE.BoxGeometry(0.055, 3.1, 0.04), materials.orange);
    monolithLine.position.set(0.28, 0, -0.08);
    finale.add(monolithLine);
    const finaleRing = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.025, 8, 140), materials.blue);
    finaleRing.rotation.x = Math.PI / 2;
    finaleRing.position.y = -1.8;
    finale.add(finaleRing);

    // Distant architectural silhouettes anchor the scene; they never dissolve between sections.
    for (let i = 0; i < 34; i++) {
      const height = 1.2 + ((i * 17) % 9) * 0.46;
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.34, height, 0.42), materials.dark);
      tower.position.set((i % 2 ? 1 : -1) * (5.2 + Math.floor(i / 2) * 0.52), -2.8 + height / 2, 8 - Math.floor(i / 2) * 2.1);
      world.add(tower);
    }

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 70), new THREE.MeshStandardMaterial({ color: 0x081421, metalness: 0.62, roughness: 0.35 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -3.1, -9);
    world.add(floor);
    const floorGrid = new THREE.GridHelper(18, 42, 0x24517b, 0x132a40);
    floorGrid.position.set(0, -3.07, -9);
    floorGrid.material.transparent = true;
    floorGrid.material.opacity = 0.28;
    world.add(floorGrid);

    const particleCount = window.innerWidth < 700 ? 280 : 620;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 17;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 2] = 12 - Math.random() * 52;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0x8bbfff, size: 0.025, transparent: true, opacity: 0.62 }));
    world.add(particles);

    const resize = () => {
      const width = element.clientWidth || window.innerWidth;
      const height = element.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.fov = width < 700 ? 58 : 48;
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
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.18;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.1;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    onScroll();

    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const elapsed = clock.getElapsedTime();
      currentProgress += (targetProgress - currentProgress) * 0.055;
      const t = currentProgress;
      const point = cameraPath.getPointAt(t);
      const ahead = cameraPath.getPointAt(Math.min(0.999, t + 0.025));
      camera.position.lerp(new THREE.Vector3(point.x + pointerX, point.y + 1.05 + pointerY, point.z), 0.09);
      camera.lookAt(ahead.x, ahead.y + 0.55, ahead.z);
      spark.position.copy(cameraPath.getPointAt(Math.min(0.995, t * 0.92 + 0.035)));
      spark.rotation.y = elapsed * 0.42;
      spark.rotation.z = elapsed * 0.22;
      webScene.rotation.y = Math.sin(elapsed * 0.22) * 0.025;
      appScene.rotation.y = Math.sin(elapsed * 0.18 + 1) * 0.035;
      network.rotation.y = Math.sin(elapsed * 0.16) * 0.08;
      particles.rotation.y = elapsed * 0.003;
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
          const list = Array.isArray(object.material) ? object.material : [object.material];
          list.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="scene-canvas" ref={host} aria-hidden="true" />;
}
