import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone as cloneSkeleton } from "three/addons/utils/SkeletonUtils.js";

export default function SceneCanvas() {
  const host = useRef(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07101b);
    scene.fog = new THREE.Fog(0x07101b, 28, 105);

    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 220);
    camera.position.set(0, -1.3, 13);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xf2eee6, 0x353b40, 1.85));
    const key = new THREE.DirectionalLight(0xfff0dc, 2.8);
    key.position.set(-9, 14, 12);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = .5;
    key.shadow.camera.far = 150;
    key.shadow.camera.left = -24;
    key.shadow.camera.right = 24;
    key.shadow.camera.top = 18;
    key.shadow.camera.bottom = -90;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xb4cde2, .75);
    fill.position.set(8, 7, -24);
    scene.add(fill);

    const world = new THREE.Group();
    scene.add(world);
    const mat = {
      floor: new THREE.MeshStandardMaterial({ color: 0x77736d, metalness: .02, roughness: .94 }),
      wall: new THREE.MeshStandardMaterial({ color: 0xc2beb5, metalness: .01, roughness: .92 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x0a1521, metalness: .48, roughness: .34 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x65717a, metalness: .58, roughness: .38 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0xa9c6d7, metalness: .08, roughness: .12, transparent: true, opacity: .11, transmission: .5, thickness: .18 }),
      blue: new THREE.MeshStandardMaterial({ color: 0x287bd6, emissive: 0x123f70, emissiveIntensity: 1.1, metalness: .28, roughness: .3 }),
      orange: new THREE.MeshStandardMaterial({ color: 0xf58220, emissive: 0x612600, emissiveIntensity: .5 }),
      white: new THREE.MeshStandardMaterial({ color: 0xdce7f1, roughness: .42 }),
      screen: new THREE.MeshBasicMaterial({ color: 0x071a2b }),
      cyan: new THREE.MeshBasicMaterial({ color: 0x6fc5ff }),
      muted: new THREE.MeshBasicMaterial({ color: 0x244967 }),
      glow: new THREE.MeshBasicMaterial({ color: 0xf58220 }),
      oak: new THREE.MeshStandardMaterial({ color: 0x76533a, roughness: .72 }),
      walnut: new THREE.MeshStandardMaterial({ color: 0x3d2b22, roughness: .62 }),
      carpet: new THREE.MeshStandardMaterial({ color: 0x45484a, roughness: .98 }),
      warmWall: new THREE.MeshStandardMaterial({ color: 0xaaa79f, roughness: .86 }),
      plaster: new THREE.MeshStandardMaterial({ color: 0xd4d0c6, roughness: .9 }),
      blackGlass: new THREE.MeshStandardMaterial({ color: 0x111b25, metalness: .35, roughness: .2 }),
      skin: new THREE.MeshStandardMaterial({ color: 0xb77e5d, roughness: .82 }),
      skinLight: new THREE.MeshStandardMaterial({ color: 0xd29a77, roughness: .82 }),
      hair: new THREE.MeshStandardMaterial({ color: 0x292522, roughness: .9 }),
      shirtBlue: new THREE.MeshStandardMaterial({ color: 0x263f59, roughness: .9 }),
      shirtLight: new THREE.MeshStandardMaterial({ color: 0xd2d7dc, roughness: .9 }),
      shirtOlive: new THREE.MeshStandardMaterial({ color: 0x59634f, roughness: .9 }),
      trousers: new THREE.MeshStandardMaterial({ color: 0x252c35, roughness: .92 }),
      shoe: new THREE.MeshStandardMaterial({ color: 0x171b20, roughness: .86 }),
      plant: new THREE.MeshStandardMaterial({ color: 0x45694c, roughness: .92 })
    };

    const box = (parent, w, h, d, material, x, y, z, cast = true) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };
    const sphere = (parent, r, material, x, y, z, sx = 1, sy = 1, sz = 1) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), material);
      mesh.position.set(x, y, z);
      mesh.scale.set(sx, sy, sz);
      parent.add(mesh);
      return mesh;
    };
    const cylinder = (parent, r1, r2, h, material, x, y, z, rx = 0) => {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 12), material);
      mesh.position.set(x, y, z);
      mesh.rotation.x = rx;
      parent.add(mesh);
      return mesh;
    };
    const makeSign = (parent, label, x, y, z, side) => {
      const canvas = document.createElement("canvas");
      canvas.width = 512; canvas.height = 128;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#0b1724"; ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = "#f58220"; ctx.fillRect(24, 25, 5, 78);
      ctx.fillStyle = "#eaf3fc"; ctx.font = "600 30px Arial"; ctx.fillText(label.toUpperCase(), 52, 76);
      ctx.fillStyle = "#83b7f2"; ctx.font = "16px Arial"; ctx.fillText("IVIRRAL TECHNOLOGIES", 54, 101);
      const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.8, .7), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }));
      sign.position.set(x, y, z); sign.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; parent.add(sign);
    };
    const addMonitor = (parent, x, y, z, w = 1.55, h = 1.0, dashboard = false) => {
      box(parent, w + .12, h + .12, .12, mat.metal, x, y, z);
      box(parent, w, h, .055, mat.screen, x, y, z + .075);
      box(parent, w * .82, .035, .018, mat.cyan, x, y + h * .36, z + .11, false);
      if (dashboard) {
        for (let i = 0; i < 4; i++) box(parent, w * .16, h * (.19 + (i % 2) * .13), .025, i === 2 ? mat.orange : mat.blue, x - w * .29 + i * w * .19, y - h * .2, z + .12, false);
        for (let i = 0; i < 3; i++) box(parent, w * .28, .03, .02, mat.muted, x + w * .2, y + .12 - i * .14, z + .12, false);
      } else {
        box(parent, w * .35, h * .42, .025, mat.blue, x - w * .23, y - .02, z + .12, false);
        for (let i = 0; i < 3; i++) box(parent, w * .27, .025, .02, mat.muted, x + w * .2, y + .12 - i * .13, z + .12, false);
      }
      box(parent, .11, .36, .14, mat.metal, x, y - h * .5 - .19, z);
      box(parent, .7, .06, .38, mat.dark, x, y - h * .5 - .39, z);
    };
    const addLaptop = (parent, x, y, z, facing = 1) => {
      const laptop = new THREE.Group(); laptop.position.set(x, y, z); laptop.rotation.y = facing < 0 ? Math.PI : 0; parent.add(laptop);
      box(laptop, .72, .035, .48, mat.metal, 0, 0, 0);
      box(laptop, .68, .42, .035, mat.dark, 0, .22, -.22);
      box(laptop, .61, .34, .018, mat.screen, 0, .22, -.195);
      box(laptop, .4, .025, .012, mat.cyan, 0, .28, -.18, false);
      return laptop;
    };

    // Asset-based human cast: rigged, textured characters replace the primitive robot figures.
    const people = [];
    const characterLoader = new GLTFLoader();
    const characterUrls = [
      "https://models.vinish.dev/people/casual-man.glb",
      "https://models.vinish.dev/people/casual-woman.glb",
      "https://models.vinish.dev/people/business-man.glb",
      "https://models.vinish.dev/people/business-woman.glb",
      "https://vinish-models.pages.dev/business-people/businesswoman-with-tablet.glb",
      "https://vinish-models.pages.dev/business-people/man-walking-with-phone.glb"
    ];
    const characterCache = new Map();
    const getCharacter = (url) => {
      if (!characterCache.has(url)) {
        characterCache.set(url, new Promise((resolve, reject) => {
          characterLoader.load(url, resolve, undefined, reject);
        }));
      }
      return characterCache.get(url);
    };
    const makePerson = (parent, x, y, z, pose = "walk", scale = 1, variant = 0) => {
      const root = new THREE.Group();
      root.position.set(x, y + (parent === world ? .3 : y > -3.1 ? .05 : .4), z);
      root.scale.setScalar(scale);
      root.rotation.y = pose === "welcome" ? 0 : Math.PI;
      parent.add(root);
      const person = {
        root, pose, phase: people.length * 1.73, baseX: x, baseY: y + (parent === world ? .3 : y > -3.1 ? .05 : .4),
        baseZ: z, scale, variant, mixer: null, model: null, actions: {}, activeAction: null
      };
      people.push(person);
      const url = characterUrls[(variant + (pose === "welcome" ? 3 : 0)) % characterUrls.length];
      getCharacter(url).then((gltf) => {
        const model = cloneSkeleton(gltf.scene);
        model.traverse((node) => {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
            if (node.material) {
              const mats = Array.isArray(node.material) ? node.material : [node.material];
              mats.forEach((material) => {
                material.metalness = Math.min(material.metalness || 0, .12);
                material.roughness = Math.max(material.roughness || 0, .58);
              });
            }
          }
        });
        root.add(model);
        person.model = model;
        person.mixer = new THREE.AnimationMixer(model);
        gltf.animations.forEach((clip) => {
          const action = person.mixer.clipAction(clip);
          person.actions[clip.name.toLowerCase()] = action;
        });
        const wanted = pose === "walk" ? "walk" : "idle";
        const chosen = Object.entries(person.actions).find(([name]) => name.includes(wanted))
          || Object.entries(person.actions)[0];
        if (chosen) {
          person.activeAction = chosen[1];
          person.activeAction.reset().fadeIn(.35).play();
        }
      }).catch((error) => {
        console.warn("Could not load office character model:", url, error);
      });
      return person;
    };

    // Main corridor: proper ceiling, floor, architectural lighting and repeated door bays.
    box(world, 5.8, .3, 88, mat.carpet, 0, -3.2, -31);
    box(world, 5.8, .18, 88, mat.wall, 0, 4.95, -31);
    // Side walls are built in segments so each room has a real open doorway from the gallery.
    const wallRooms = [
      { z: 3, side: 1 }, { z: -9, side: -1 }, { z: -21, side: 1 },
      { z: -33, side: -1 }, { z: -45, side: 1 }, { z: -57, side: -1 }
    ];
    for (const side of [-1, 1]) {
      const doors = wallRooms.filter((r) => r.side === side).map((r) => r.z).sort((a, b) => b - a);
      let cursor = 13;
      doors.forEach((doorZ) => {
        const start = doorZ + 3.35;
        const end = doorZ - 3.35;
        if (cursor > start) {
          const length = cursor - start;
          box(world, .22, 8.2, length, mat.wall, side * 2.92, .8, (cursor + start) / 2);
        }
        cursor = end;
      });
      if (cursor > -73) {
        const length = cursor + 73;
        box(world, .22, 8.2, length, mat.wall, side * 2.92, .8, (cursor - 73) / 2);
      }
    }
    for (let i = 0; i < 24; i++) {
      const z = 10 - i * 3.65;
      box(world, 5.55, .09, .18, mat.metal, 0, 4.68, z);
      box(world, .045, .025, 2.7, i % 6 === 0 ? mat.orange : mat.blue, -2.7, 4.52, z - 1.3, false);
      box(world, .045, .025, 2.7, mat.blue, 2.7, 4.52, z - 1.3, false);
      box(world, 5.5, .04, .12, mat.metal, 0, -2.98, z, false);
      const ceilingLamp = box(world, 1.15, .045, .38, mat.white, 0, 4.56, z - 1.2, false);
      ceilingLamp.material = mat.cyan;
    }

    const roomData = [
      { name: "Reception", z: 3, side: 1, kind: "reception" },
      { name: "Web Studio", z: -9, side: -1, kind: "web" },
      { name: "Application Engineering", z: -21, side: 1, kind: "product" },
      { name: "Automation Lab", z: -33, side: -1, kind: "automation" },
      { name: "Infrastructure & Technology", z: -45, side: 1, kind: "server" },
      { name: "Client Meeting Room", z: -57, side: -1, kind: "meeting" }
    ];

    const roomGroups = {};
    roomData.forEach((room, index) => {
      const g = new THREE.Group(); g.position.z = room.z; world.add(g); roomGroups[room.kind] = g;
      const s = room.side, inner = s * 3.12, outer = s * 10.1, center = s * 6.55;
      const accent = index % 2 ? mat.blue : mat.orange;
      const roomFloor = room.kind === "reception" || room.kind === "meeting" ? mat.oak
        : room.kind === "web" || room.kind === "product" ? mat.carpet
        : room.kind === "server" ? mat.dark : mat.floor;
      const roomWall = room.kind === "server" || room.kind === "automation" ? mat.dark
        : room.kind === "reception" || room.kind === "meeting" ? mat.warmWall : mat.plaster;
      box(g, 7.1, .2, 10.2, roomFloor, s * 6.55, -3.05, 0);
      box(g, 7.1, .18, 10.2, roomWall, s * 6.55, 4.72, 0);
      box(g, .2, 7.75, 10.2, roomWall, outer, .75, 0);
      box(g, 7.1, 7.75, .2, mat.wall, center, .75, -5.1);
      box(g, 7.1, 7.75, .2, mat.wall, center, .75, 5.1);
      box(g, .075, 6.8, 2.5, mat.glass, inner, .72, -3.75, false);
      box(g, .075, 6.8, 2.5, mat.glass, inner, .72, 3.75, false);
      box(g, .18, .18, 7.3, mat.metal, inner, 4.28, 0, false);
      box(g, .18, .18, 7.3, mat.metal, outer, 4.28, 0, false);
      box(g, .16, 5.6, .16, mat.metal, inner, -.05, -3.05);
      box(g, .16, 5.6, .16, mat.metal, inner, -.05, 3.05);
      makeSign(g, room.name, inner + s * .1, 3.52, 0, s);
      const lightColor = room.kind === "server" ? 0x76baff
        : room.kind === "meeting" || room.kind === "reception" ? 0xffd3a0
        : room.kind === "automation" ? 0x8cb6d7 : 0xe4efff;
      const roomLight = new THREE.PointLight(lightColor, room.kind === "server" ? 34 : 28, 17);
      roomLight.position.set(center, 3.4, 0); g.add(roomLight);
      // Architectural ceiling coves, recessed downlights and skirting make rooms feel built, not assembled.
      box(g, 6.85, .12, .12, mat.dark, center, 4.52, -4.72, false);
      box(g, 6.85, .12, .12, mat.dark, center, 4.52, 4.72, false);
      for (let lightIndex = 0; lightIndex < 4; lightIndex++) {
        const lx = center - 2.55 + lightIndex * 1.7;
        cylinder(g, .17, .17, .045, mat.white, lx, 4.57, 0);
      }
      box(g, 7.0, .16, .12, mat.dark, center, -2.91, -4.94, false);
      box(g, 7.0, .16, .12, mat.dark, center, -2.91, 4.94, false);

      // Every room gets a distinct architectural feature and a fuller furniture plan.
      if (room.kind === "reception" || room.kind === "meeting") {
        // Full-height glazed outer facade with mullions and soft daylight.
        box(g, .055, 5.6, 7.6, mat.glass, outer - s * .12, .7, 0, false);
        for (let mullion = -2; mullion <= 2; mullion++) {
          box(g, .09, 5.8, .09, mat.metal, outer - s * .18, .7, mullion * 1.45, false);
        }
        box(g, .1, .1, 7.7, mat.metal, outer - s * .18, -2.15, 0, false);
        box(g, .1, .1, 7.7, mat.metal, outer - s * .18, 3.45, 0, false);
      } else if (false && (room.kind === "web" || room.kind === "product")) {
        // Felt acoustic panels and wall-mounted pinboards behind the work pods.
        for (let panel = 0; panel < 4; panel++) {
          box(g, .08, 1.35, 1.1, panel % 2 ? mat.blue : mat.dark, outer - s * .14, 1.4, -3.4 + panel * 2.1, false);
        }
      } else if (room.kind === "automation") {
        // Technical control wall with neatly framed process bays.
        for (let panel = 0; panel < 5; panel++) {
          const px = center - 2.8 + panel * 1.4;
          box(g, .06, 2.2, 1.05, mat.blackGlass, outer - s * .13, 1.6, -3.5 + panel * 1.7, false);
          box(g, .035, .035, .58, mat.cyan, outer - s * .08, 1.8, -3.5 + panel * 1.7, false);
        }
      }

      if (false && room.kind === "reception") {
        // Lounge seating, welcome desk, planters and branded feature wall.
        box(g, 4.2, 1.0, 1.25, mat.oak, center, -1.92, -1.0);
        box(g, 4.0, .76, 1.12, mat.walnut, center, -1.78, -1.0);
        box(g, 3.8, .06, 1.16, mat.white, center, -1.38, -1.0);
        for (let slat = 0; slat < 13; slat++) box(g, .045, 2.3, .08, mat.oak, center - 2.8 + slat * .46, .75, -4.95);
        box(g, 2.6, .045, .025, mat.orange, center, -1.57, -.41, false);
        box(g, 1.8, 2.65, .2, mat.metal, center, .6, -4.3);
        box(g, 1.62, 2.48, .06, mat.dark, center, .6, -4.17);
        box(g, .09, 1.8, .04, mat.orange, center - .48, .6, -4.12, false);
        for (const px of [center - 2.35, center + 2.35]) {
          cylinder(g, .48, .58, .48, mat.dark, px, -2.72, 2.6);
          cylinder(g, .09, .14, 1.35, mat.metal, px, -1.78, 2.6);
          for (let leaf = 0; leaf < 5; leaf++) sphere(g, .24, mat.blue, px + Math.cos(leaf * 1.25) * .35, -1.05 + (leaf % 2) * .3, 2.6 + Math.sin(leaf * 1.25) * .3, .65, 1.5, .55);
        }
        box(g, 1.45, .6, .8, mat.walnut, center - 2, -2.3, .7);
        box(g, 1.45, .6, .8, mat.walnut, center + 2, -2.3, .7);
        box(g, 1.55, .12, .9, mat.oak, center - 2, -1.96, .7);
        box(g, 1.55, .12, .9, mat.oak, center + 2, -1.96, .7);
        makePerson(g, center + .2, -3.35, -.5, "welcome", .92);
      } else if (room.kind === "web" || room.kind === "product") {
        // Work pods with desk, ergonomic chairs, monitors and laptop screens.
        for (let desk = 0; desk < 3; desk++) {
          const dx = center - 2.25 + desk * 2.25, dz = desk === 1 ? -1.25 : 1.5;
          box(g, 1.9, .13, 1.2, mat.oak, dx, -1.85, dz);
          box(g, .07, .95, .75, mat.dark, dx - .82, -2.38, dz);
          box(g, .07, .95, .75, mat.dark, dx + .82, -2.38, dz);
          box(g, .11, 1.05, .11, mat.dark, dx - .75, -2.4, dz);
          box(g, .11, 1.05, .11, mat.dark, dx + .75, -2.4, dz);
          addMonitor(g, dx, -.92, dz - .35, 1.25, .82, room.kind === "product");
          addLaptop(g, dx + .5, -1.72, dz + .22);
          box(g, .32, .035, .22, mat.dark, dx - .48, -1.75, dz + .2);
          cylinder(g, .07, .07, .12, mat.metal, dx + .78, -1.72, dz - .15);
          cylinder(g, .36, .42, .14, mat.dark, dx, -2.42, dz + 1.0);
          cylinder(g, .08, .1, .82, mat.metal, dx, -2.0, dz + 1.0);
          box(g, .58, .66, .16, mat.dark, dx, -1.52, dz + 1.2);
          makePerson(g, dx, -3.0, dz + .8, room.kind === "web" ? "type" : "review", .82 + (desk % 2) * .05, desk % 4);
        }
        addMonitor(g, center, 1.55, -4.35, 3.5, 1.85, true);
        box(g, 4.8, .12, .65, mat.dark, center, -2.45, -4.05);
      } else if (room.kind === "automation") {
        // Automation control wall, workflow stations, conveyor and modular process cells.
        addMonitor(g, center, 1.55, -4.35, 3.7, 1.85, true);
        box(g, 5.6, .15, 1.35, mat.dark, center, -2.28, -1.1);
        for (let i = 0; i < 5; i++) {
          const px = center - 2.25 + i * 1.12;
          box(g, .76, .92, .7, i % 2 ? mat.metal : mat.dark, px, -1.72, -.85);
          box(g, .48, .07, .04, i === 3 ? mat.orange : mat.cyan, px, -1.55, -.47, false);
          cylinder(g, .11, .11, .24, mat.blue, px, -2.25, -.85);
        }
        box(g, 4.8, .32, .75, mat.metal, center, -2.62, 2.25);
        for (let i = 0; i < 8; i++) cylinder(g, .12, .12, .7, mat.dark, center - 2.0 + i * .57, -2.39, 2.25, Math.PI / 2);
        makePerson(g, center - 1.5, -3.35, .2, "monitor", .9, 4);
        makePerson(g, center + 1.6, -3.35, 1.25, "talk", .9);
        makePerson(g, center + .15, -3.35, 2.45, "talk", .86, 1);
      } else if (false && room.kind === "server") {
        // A dedicated, illuminated rack aisle with raised floor and cooling units.
        box(g, 6.2, .18, 8.8, mat.dark, center, -2.86, 0);
        for (let rack = 0; rack < 4; rack++) {
          const x = center - 2.55 + rack * 1.7;
          box(g, 1.35, 5.75, 1.3, mat.metal, x, -.12, -.55);
          box(g, 1.2, 5.5, 1.1, mat.dark, x, -.12, .12);
          for (let shelf = 0; shelf < 9; shelf++) {
            const y = -2.65 + shelf * .59;
            box(g, 1.0, .39, .045, mat.wall, x, y, .69);
            box(g, .09, .045, .025, shelf % 3 === 0 ? mat.orange : mat.cyan, x - .39, y, .72, false);
            box(g, .38, .025, .025, mat.metal, x + .12, y, .72, false);
            for (let led = 0; led < 3; led++) sphere(g, .025, mat.cyan, x + .28 + led * .12, y, .75, 1, 1, .4);
          }
        }
        makePerson(g, center - 2.35, -3.35, 3.05, "monitor", .85, 2);
        addMonitor(g, center, 1.45, -4.45, 2.8, 1.55, true);
      } else if (false && room.kind === "meeting") {
        // Boardroom with long table, eight chairs, presentation wall and collaborative robot group.
        box(g, 5.0, .2, 2.35, mat.metal, center, -1.78, -.2);
        box(g, 4.8, .12, 2.15, mat.dark, center, -1.62, -.2);
        for (let i = 0; i < 4; i++) {
          const x = center - 1.8 + i * 1.2;
          for (const z of [-2.0, 1.6]) {
            cylinder(g, .34, .38, .14, mat.dark, x, -2.36, z);
            cylinder(g, .07, .09, .7, mat.metal, x, -2.02, z);
            box(g, .58, .75, .14, mat.metal, x, -1.67, z + (z < 0 ? -.18 : .18));
          }
        }
        addMonitor(g, center, 1.48, -4.48, 3.6, 1.8, true);
        addLaptop(g, center - 1.25, -1.5, -.25);
        addLaptop(g, center + 1.15, -1.5, -.25);
        makePerson(g, center - 1.55, -3.35, -1.0, "talk", .84, 2);
        makePerson(g, center, -3.35, 1.45, "talk", .84, 3);
        makePerson(g, center + 1.55, -3.35, -1.0, "talk", .84, 4);
      }
    });

    // Curated CC0 architectural sets replace the toy-like procedural furniture.
    // Each asset is scaled to its room, floor-aligned and centred from its measured bounds.
    const addRoomAsset = (kind, url, scale, rotation = 0) => {
      const room = roomGroups[kind];
      const metadata = roomData.find((entry) => entry.kind === kind);
      if (!room || !metadata) return;
      characterLoader.load(url, (gltf) => {
        const model = gltf.scene.clone(true);
        model.rotation.y = rotation;
        model.scale.setScalar(scale);
        model.updateMatrixWorld(true);
        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        model.position.set(metadata.side * 6.55 - center.x, -2.95 - bounds.min.y, -center.z);
        room.add(model);
      }, undefined, (error) => console.warn("Room environment could not be loaded:", url, error));
    };
    addRoomAsset("reception", "https://cdn.3dassets.dev/assets/26326/v1/model.glb", .54);
    addRoomAsset("web", "https://cdn.3dassets.dev/assets/17066/v1/model.glb", .7);
    addRoomAsset("product", "https://cdn.3dassets.dev/assets/17066/v1/model.glb", .7, Math.PI / 2);
    addRoomAsset("server", "https://cdn.3dassets.dev/assets/26336/v1/model.glb", 1);
    addRoomAsset("meeting", "https://cdn.3dassets.dev/assets/17067/v1/model.glb", 1);

    // Employees move between work areas inside the engineering and automation rooms.
    makePerson(roomGroups.web, 6.55, -3.35, 3.15, "walk", .82, 5);
    makePerson(roomGroups.product, 6.55, -3.35, 3.15, "walk", .82, 1);
    makePerson(roomGroups.automation, 6.55, -3.35, 3.05, "walk", .84, 0);

    // Office employees circulate through the gallery instead of remaining frozen props.
    const corridorWalkers = [makePerson(world, -.85, -3.35, 8, "walk", .9, 0), makePerson(world, .85, -3.35, -18, "walk", .88, 1)];
    corridorWalkers[0].root.rotation.y = Math.PI;
    corridorWalkers[1].root.rotation.y = 0;

    // Camera path has a full room visit for every section: approach, cross threshold,
    // explore the interior, turn back, exit the same doorway, then continue down gallery.
    const cameraPoints = [];
    const lookPoints = [];
    const addCameraStep = (x, y, z, tx, ty, tz) => {
      cameraPoints.push(new THREE.Vector3(x, y, z));
      lookPoints.push(new THREE.Vector3(tx, ty, tz));
    };
    addCameraStep(0, -1.3, 13, 0, -1.25, 7);
    roomData.forEach((room) => {
      const side = room.side, z = room.z;
      addCameraStep(0, -1.3, z + 2.8, side * 2.8, -1.25, z + 1.8);
      addCameraStep(side * 3.8, -1.3, z + 1.8, side * 6.2, -1.25, z + 1.2);
      addCameraStep(side * 5.8, -1.3, z + .8, side * 8.2, -1.25, z - .3);
      addCameraStep(side * 6.3, -1.3, z - 1.0, side * 7.8, -1.25, z - 3.5);
      addCameraStep(side * 5.3, -1.3, z + .4, 0, -1.25, z + 2.8);
      addCameraStep(side * 3.0, -1.3, z + 1.4, 0, -1.25, z - 2.0);
      addCameraStep(0, -1.3, z - 3.0, 0, -1.25, z - 7.0);
    });
    addCameraStep(0, -1.3, -67, 0, -1.25, -73);
    const cameraPath = new THREE.CatmullRomCurve3(cameraPoints);
    const lookPath = new THREE.CatmullRomCurve3(lookPoints);

    const resize = () => {
      const width = element.clientWidth || window.innerWidth;
      const height = element.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.fov = width < 700 ? 61 : 52;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize); observer.observe(element); resize();

    let frame = 0, targetProgress = 0, currentProgress = 0, pointerX = 0, pointerY = 0;
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetProgress = .015 + THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1) * .975;
    };
    const onPointer = (event) => {
      if (reducedMotion) return;
      pointerX = (event.clientX / window.innerWidth - .5) * .08;
      pointerY = (event.clientY / window.innerHeight - .5) * .035;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    onScroll();

    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      currentProgress += (targetProgress - currentProgress) * (reducedMotion ? 1 : .045);
      const p = cameraPath.getPointAt(currentProgress);
      const t = lookPath.getPointAt(currentProgress);
      camera.position.set(p.x + pointerX, p.y + pointerY, p.z);
      camera.lookAt(t);
      const delta = clock.getDelta();
      const time = clock.elapsedTime;
      people.forEach((person) => {
        if (person.mixer) person.mixer.update(delta);
        if (person.pose === "walk" && !corridorWalkers.includes(person)) {
          const travel = time * .42 + person.phase;
          person.root.position.x = person.baseX + Math.sin(travel) * .62;
          person.root.position.z = person.baseZ + Math.cos(travel) * .34;
          person.root.rotation.y = Math.atan2(Math.cos(travel) * .34, Math.cos(travel) * .62) + Math.PI;
        }
        if (!person.model) return;
        const findBones = (part) => {
          const matches = [];
          person.model.traverse((node) => {
            if (node.isBone && node.name.toLowerCase().includes(part.toLowerCase())) matches.push(node);
          });
          return matches;
        };
        if (person.pose === "type" || person.pose === "review") {
          const arms = findBones("upperarm");
          arms.forEach((bone, index) => {
            bone.rotation.z = (index % 2 ? -1 : 1) * (.12 + Math.sin(time * 3.8 + person.phase) * .055);
          });
          const head = findBones("head")[0];
          if (head) head.rotation.x = .05 + Math.sin(time * .7 + person.phase) * .035;
        } else if (person.pose === "talk") {
          const arms = findBones("upperarm");
          arms.forEach((bone, index) => {
            bone.rotation.z = (index % 2 ? -1 : 1) * (.18 + Math.sin(time * 1.7 + person.phase) * .16);
          });
          const head = findBones("head")[0];
          if (head) head.rotation.y = Math.sin(time * .55 + person.phase) * .13;
        } else if (person.pose === "welcome") {
          const arms = findBones("upperarm");
          if (arms[0]) arms[0].rotation.z = .35 + Math.sin(time * 1.4 + person.phase) * .12;
          const head = findBones("head")[0];
          if (head) head.rotation.y = Math.sin(time * .45 + person.phase) * .12;
        } else if (person.pose === "monitor") {
          const arms = findBones("upperarm");
          if (arms[0]) arms[0].rotation.z = .12 + Math.sin(time * 1.1 + person.phase) * .08;
          const head = findBones("head")[0];
          if (head) head.rotation.y = Math.sin(time * .5 + person.phase) * .18;
        }
      });
      corridorWalkers.forEach((person, i) => {
        const z = 9 - ((time * (i ? 1.15 : .82) + i * 17) % 68);
        person.root.position.z = z;
        person.root.position.x = (i ? .82 : -.82) + Math.sin(time * .5 + i) * .12;
        person.root.rotation.y = i ? 0 : Math.PI;
      });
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
          list.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
        }
      });
      characterCache.clear();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="scene-canvas" ref={host} aria-hidden="true" />;
}
