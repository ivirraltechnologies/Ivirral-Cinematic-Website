import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SceneCanvas() {
  const host=useRef(null);
  useEffect(()=>{
    const el=host.current;
    if(!el)return;
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(window.innerWidth<700?43:34,1,.1,120);
    camera.position.set(0,.15,15.5);
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.22;
    renderer.setClearColor(0x07111e,0);
    el.appendChild(renderer.domElement);

    const ambient=new THREE.HemisphereLight(0xc9e2ff,0x101a29,1.45);scene.add(ambient);
    const key=new THREE.DirectionalLight(0xf0f6ff,3.2);key.position.set(5,8,7);scene.add(key);
    const rim=new THREE.DirectionalLight(0x4d91dc,2.8);rim.position.set(-7,3,-4);scene.add(rim);
    const blue=new THREE.PointLight(0x4c91e8,100,24);blue.position.set(-4,1,3);scene.add(blue);
    const amber=new THREE.PointLight(0xf58220,28,15);amber.position.set(4,-2,1);scene.add(amber);

    const world=new THREE.Group();scene.add(world);
    const mat={
      titanium:new THREE.MeshPhysicalMaterial({color:0xd9e5f2,metalness:.78,roughness:.2,clearcoat:1,clearcoatRoughness:.1}),
      satin:new THREE.MeshStandardMaterial({color:0x647f9f,metalness:.82,roughness:.28}),
      glass:new THREE.MeshPhysicalMaterial({color:0x75aee8,metalness:.34,roughness:.12,transparent:true,opacity:.42,transmission:.3,thickness:.7,clearcoat:1,side:THREE.DoubleSide}),
      midnight:new THREE.MeshStandardMaterial({color:0x14263b,metalness:.78,roughness:.3}),
      orange:new THREE.MeshStandardMaterial({color:0xf58220,metalness:.48,roughness:.24,emissive:0x552006,emissiveIntensity:.2}),
      glow:new THREE.MeshBasicMaterial({color:0x8ec5ff,transparent:true,opacity:.78})
    };

    const gateway=new THREE.Group();world.add(gateway);
    const frameParts=[
      {size:[.19,6.5,.48],pos:[-2.45,0,-.7]},
      {size:[.19,6.5,.48],pos:[2.45,0,-.7]},
      {size:[5.1,.2,.48],pos:[0,3.16,-.7]},
      {size:[5.1,.16,.48],pos:[0,-3.16,-.7]}
    ];
    frameParts.forEach((p,i)=>{
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(...p.size),i===2?mat.titanium:mat.satin);
      mesh.position.set(...p.pos);gateway.add(mesh);
    });
    const innerFrame=new THREE.Mesh(new THREE.BoxGeometry(4.55,5.92,.07),mat.glass);
    innerFrame.position.set(0,0,-.92);gateway.add(innerFrame);
    const innerEdge=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4.6,5.98,.1)),new THREE.LineBasicMaterial({color:0x9bcaff,transparent:true,opacity:.55}));
    innerEdge.position.copy(innerFrame.position);gateway.add(innerEdge);
    const threshold=new THREE.Mesh(new THREE.BoxGeometry(5.7,.045,.95),mat.orange);
    threshold.position.set(0,-3.3,-.45);gateway.add(threshold);
    const lintel=new THREE.Mesh(new THREE.BoxGeometry(1.5,.035,.52),mat.glow);
    lintel.position.set(0,3.28,-.4);gateway.add(lintel);

    const floatingSlabs=new THREE.Group();world.add(floatingSlabs);
    for(let i=0;i<7;i++){
      const side=i%2===0?-1:1;
      const y=-2.4+i*.78;
      const slab=new THREE.Mesh(new THREE.BoxGeometry(.95,.055,.72),i===3?mat.orange:mat.titanium);
      slab.position.set(side*(3.15+(i%3)*.45),y,-.1-i*.35);
      slab.rotation.z=side*.08;floatingSlabs.add(slab);
      const edge=new THREE.Mesh(new THREE.BoxGeometry(.98,.012,.74),mat.glow);
      edge.position.set(slab.position.x,y-.04,slab.position.z);floatingSlabs.add(edge);
    }

    const orbitGroup=new THREE.Group();world.add(orbitGroup);
    const orbit1=new THREE.Mesh(new THREE.TorusGeometry(3.55,.018,8,220),mat.glow);
    orbit1.rotation.set(.88,.15,-.2);orbitGroup.add(orbit1);
    const orbit2=new THREE.Mesh(new THREE.TorusGeometry(3.85,.012,8,220),mat.orange);
    orbit2.rotation.set(1.05,-.24,.18);orbitGroup.add(orbit2);
    const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.5,2),new THREE.MeshPhysicalMaterial({color:0xe0edfb,metalness:.75,roughness:.12,clearcoat:1,emissive:0x204b78,emissiveIntensity:.35}));
    core.position.set(0,0,-1.4);orbitGroup.add(core);
    const coreRing=new THREE.Mesh(new THREE.TorusGeometry(.78,.012,8,120),mat.orange);
    coreRing.rotation.set(.7,.35,.25);coreRing.position.copy(core.position);orbitGroup.add(coreRing);

    const environment=new THREE.Group();world.add(environment);
    for(let i=0;i<12;i++){
      const h=1.5+(i%4)*.72;
      const x=-8.3+i*1.5;
      const z=-3.6-Math.abs(i-5.5)*.22;
      const tower=new THREE.Mesh(new THREE.BoxGeometry(.34,h,.5),i%5===0?mat.glass:mat.midnight);
      tower.position.set(x,-2.55+h/2,z);environment.add(tower);
      const crown=new THREE.Mesh(new THREE.BoxGeometry(.42,.035,.56),i%4===0?mat.orange:mat.titanium);
      crown.position.set(x,-2.55+h+.02,z);environment.add(crown);
      const slit=new THREE.Mesh(new THREE.BoxGeometry(.018,h*.58,.012),mat.glow);
      slit.position.set(x+.18,-2.55+h*.54,z+.26);environment.add(slit);
    }

    const floor=new THREE.Mesh(new THREE.PlaneGeometry(34,24),new THREE.MeshPhysicalMaterial({color:0x0b1b2c,metalness:.68,roughness:.29,transparent:true,opacity:.7}));
    floor.rotation.x=-Math.PI/2;floor.position.set(0,-3.34,-2);world.add(floor);
    const grid=new THREE.GridHelper(36,72,0x6796c8,0x294665);
    grid.position.set(0,-3.31,-2);grid.material.transparent=true;grid.material.opacity=.2;world.add(grid);
    const floorLine=new THREE.Mesh(new THREE.PlaneGeometry(20,.012),mat.glow);
    floorLine.rotation.x=-Math.PI/2;floorLine.position.set(0,-3.29,1.2);world.add(floorLine);

    const lightRays=new THREE.Group();world.add(lightRays);
    for(let i=0;i<5;i++){
      const beam=new THREE.Mesh(new THREE.BoxGeometry(.012,8,.012),new THREE.MeshBasicMaterial({color:i===2?0xf58220:0x75b7ff,transparent:true,opacity:.25}));
      beam.position.set(-4+i*2,0,-2.4);beam.rotation.z=(i-2)*-.12;lightRays.add(beam);
    }

    const count=window.innerWidth<700?420:1000;
    const positions=new Float32Array(count*3),colors=new Float32Array(count*3);
    const blueColor=new THREE.Color(0x8fc5ff),whiteColor=new THREE.Color(0xe7f2ff),orangeColor=new THREE.Color(0xf58220);
    for(let i=0;i<count;i++){
      positions[i*3]=(Math.random()-.5)*22;
      positions[i*3+1]=(Math.random()-.5)*12;
      positions[i*3+2]=(Math.random()-.5)*15-3;
      const c=Math.random()>.975?orangeColor:Math.random()>.48?blueColor:whiteColor;
      colors[i*3]=c.r;colors[i*3+1]=c.g;colors[i*3+2]=c.b;
    }
    const dustGeometry=new THREE.BufferGeometry();
    dustGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
    dustGeometry.setAttribute("color",new THREE.BufferAttribute(colors,3));
    const dust=new THREE.Points(dustGeometry,new THREE.PointsMaterial({size:.018,vertexColors:true,transparent:true,opacity:.65,depthWrite:false}));
    world.add(dust);

    const cameraRig=new THREE.Group();scene.add(cameraRig);cameraRig.add(camera);
    const resize=()=>{
      const w=el.clientWidth||1,h=el.clientHeight||1;
      camera.aspect=w/h;camera.fov=window.innerWidth<700?43:34;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
    };
    const observer=new ResizeObserver(resize);observer.observe(el);resize();
    let pointerX=0,pointerY=0;
    const onPointer=e=>{
      if(reduce)return;
      pointerX=(e.clientX/window.innerWidth-.5)*.24;
      pointerY=(e.clientY/window.innerHeight-.5)*.14;
    };
    window.addEventListener("pointermove",onPointer,{passive:true});

    const entrance=gsap.timeline({defaults:{ease:"power3.out"}});
    entrance.fromTo(gateway.scale,{x:.72,y:.72,z:.72},{x:1,y:1,z:1,duration:2.1},0)
      .fromTo(gateway.position,{z:-2.2,y:-.25},{z:0,y:0,duration:2.1},0)
      .fromTo(core.scale,{x:.15,y:.15,z:.15},{x:1,y:1,z:1,duration:1.8,ease:"elastic.out(1,.65)"},.45)
      .fromTo(orbitGroup.rotation,{y:-.8},{y:0,duration:2.4},.2)
      .fromTo(floatingSlabs.position,{y:-.35},{y:0,duration:1.8,stagger:.05},.35);

    const scroll=gsap.timeline({scrollTrigger:{trigger:".hero-stage",start:"top top",end:"bottom top",scrub:1.35}});
    scroll.to(camera.position,{z:9.2,y:.3,ease:"none"},0)
      .to(cameraRig.position,{x:.35,y:.1,ease:"none"},0)
      .to(gateway.rotation,{y:.22,z:-.035,ease:"none"},0)
      .to(gateway.scale,{x:1.18,y:1.18,z:1.18,ease:"none"},.1)
      .to(orbitGroup.rotation,{y:1.05,z:.22,ease:"none"},.15)
      .to(core.scale,{x:1.65,y:1.65,z:1.65,ease:"none"},.2)
      .to(floatingSlabs.position,{x:.25,y:.35,ease:"none"},.25)
      .to(environment.position,{y:.45,ease:"none"},.3);

    let frame=0;
    const render=()=>{
      frame=requestAnimationFrame(render);
      if(!reduce){
        gateway.rotation.y+=.00055;
        orbitGroup.rotation.y+=.0012;
        core.rotation.y+=.002;
        core.rotation.x+=.0008;
        dust.rotation.y+=.000035;
        cameraRig.rotation.y+=(pointerX-cameraRig.rotation.y)*.018;
        cameraRig.rotation.x+=(-pointerY-cameraRig.rotation.x)*.018;
        blue.position.x=Math.sin(performance.now()*.00028)*4.2;
        amber.intensity=25+Math.sin(performance.now()*.00045)*4;
      }
      renderer.render(scene,camera);
    };
    render();
    return ()=>{
      cancelAnimationFrame(frame);observer.disconnect();
      window.removeEventListener("pointermove",onPointer);
      scroll.scrollTrigger?.kill();scroll.kill();entrance.kill();
      scene.traverse(o=>{
        o.geometry?.dispose?.();
        if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());
        else o.material?.dispose?.();
      });
      renderer.dispose();renderer.domElement.remove();
    };
  },[]);
  return <div className="scene-canvas" ref={host} aria-hidden="true"/>;
}
