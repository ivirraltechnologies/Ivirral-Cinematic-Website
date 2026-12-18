import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SceneCanvas() {
  const host = useRef(null);
  useEffect(() => {
    const el=host.current;if(!el)return;
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(36,1,.1,100);
    camera.position.set(0,.1,11);
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
    renderer.setSize(el.clientWidth,el.clientHeight);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.15;
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff,1.5));
    const key=new THREE.DirectionalLight(0xffffff,3.4);key.position.set(4,7,8);scene.add(key);
    const blueLight=new THREE.PointLight(0x4d8fff,85,18);blueLight.position.set(-4,1,3);scene.add(blueLight);
    const warmLight=new THREE.PointLight(0xffa65a,32,12);warmLight.position.set(4,-2,1);scene.add(warmLight);

    const world=new THREE.Group();scene.add(world);
    const pearl=new THREE.MeshPhysicalMaterial({color:0xdce8f5,metalness:.68,roughness:.22,clearcoat:1,clearcoatRoughness:.12});
    const ice=new THREE.MeshPhysicalMaterial({color:0x78aee8,metalness:.5,roughness:.16,transparent:true,opacity:.72,transmission:.25,thickness:.8,clearcoat:1});
    const darkMetal=new THREE.MeshStandardMaterial({color:0x24364e,metalness:.82,roughness:.27});
    const orange=new THREE.MeshStandardMaterial({color:0xf58220,metalness:.52,roughness:.25,emissive:0x4a1e05,emissiveIntensity:.18});

    const portal=new THREE.Group();world.add(portal);
    const outer=new THREE.Mesh(new THREE.TorusGeometry(2.25,.075,24,180),pearl);outer.scale.set(1,1.35,1);portal.add(outer);
    const inner=new THREE.Mesh(new THREE.TorusGeometry(1.86,.026,16,180),ice);inner.scale.set(1,1.35,1);portal.add(inner);
    const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.72,2),new THREE.MeshPhysicalMaterial({color:0xc4d9ef,metalness:.72,roughness:.13,clearcoat:1,emissive:0x17385f,emissiveIntensity:.22}));
    portal.add(core);
    const coreRing=new THREE.Mesh(new THREE.TorusGeometry(1.08,.018,8,160),orange);coreRing.rotation.set(.8,.3,.4);portal.add(coreRing);

    const architecture=new THREE.Group();world.add(architecture);
    for(let i=0;i<9;i++){
      const h=1.5+(i%3)*.85;
      const slab=new THREE.Mesh(new THREE.BoxGeometry(.34,h,.42),i%4===0?ice:pearl);
      slab.position.set(-4.2+i*1.05,-1.45+h/2,-1.6-Math.abs(i-4)*.18);
      slab.rotation.z=(i%2?.035:-.035);architecture.add(slab);
      const cap=new THREE.Mesh(new THREE.BoxGeometry(.42,.055,.5),i===4?orange:darkMetal);
      cap.position.set(slab.position.x,slab.position.y+h/2+.035,slab.position.z);architecture.add(cap);
    }
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(22,16),new THREE.MeshStandardMaterial({color:0x101d2e,metalness:.7,roughness:.35,transparent:true,opacity:.35}));
    floor.rotation.x=-Math.PI/2;floor.position.y=-2.15;floor.position.z=-1;world.add(floor);
    const grid=new THREE.GridHelper(24,48,0x5684bd,0x294361);grid.position.y=-2.13;grid.material.transparent=true;grid.material.opacity=.18;world.add(grid);

    const satellites=new THREE.Group();world.add(satellites);
    for(let i=0;i<5;i++){
      const angle=i*Math.PI*2/5;
      const node=new THREE.Mesh(new THREE.OctahedronGeometry(.19+i%2*.06),i===2?orange:ice);
      node.position.set(Math.cos(angle)*3.25,Math.sin(angle)*2.05,.25-Math.sin(angle)*.5);
      satellites.add(node);
      const connector=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,1,8),new THREE.MeshBasicMaterial({color:0x78aee8,transparent:true,opacity:.48}));
      connector.position.copy(node.position).multiplyScalar(.5);connector.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),node.position.clone().normalize());connector.scale.y=node.position.length();satellites.add(connector);
    }

    const dustCount=900,positions=new Float32Array(dustCount*3),colors=new Float32Array(dustCount*3);
    const cBlue=new THREE.Color(0x7eb7f2),cWhite=new THREE.Color(0xe7f1ff),cOrange=new THREE.Color(0xf58220);
    for(let i=0;i<dustCount;i++){
      positions[i*3]=(Math.random()-.5)*17;positions[i*3+1]=(Math.random()-.5)*10;positions[i*3+2]=(Math.random()-.5)*9-2;
      const c=Math.random()>.96?cOrange:Math.random()>.5?cBlue:cWhite;
      colors[i*3]=c.r;colors[i*3+1]=c.g;colors[i*3+2]=c.b;
    }
    const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));dustGeo.setAttribute("color",new THREE.BufferAttribute(colors,3));
    const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({size:.018,vertexColors:true,transparent:true,opacity:.65,depthWrite:false}));world.add(dust);

    const cameraRig=new THREE.Group();scene.add(cameraRig);cameraRig.add(camera);camera.position.set(0,.1,11);
    const resize=()=>{const w=el.clientWidth||1,h=el.clientHeight||1;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};
    const observer=new ResizeObserver(resize);observer.observe(el);resize();
    let px=0,py=0;
    const pointer=e=>{px=(e.clientX/innerWidth-.5)*.3;py=(e.clientY/innerHeight-.5)*.18;};
    window.addEventListener("pointermove",pointer,{passive:true});

    const tl=gsap.timeline({scrollTrigger:{trigger:".hero-stage",start:"top top",end:"bottom top",scrub:1.25}});
    tl.to(camera.position,{z:7.4,y:.25,ease:"none"},0)
      .to(portal.rotation,{y:.48,z:-.12,ease:"none"},0)
      .to(core.scale,{x:1.55,y:1.55,z:1.55,ease:"none"},.15)
      .to(architecture.position,{y:.3,ease:"none"},.18)
      .to(satellites.rotation,{y:1.1,z:.3,ease:"none"},.22)
      .to(cameraRig.position,{x:.25,y:.12,ease:"none"},.3);

    let raf;
    const render=()=>{
      raf=requestAnimationFrame(render);
      if(!reduce){
        portal.rotation.y+=.0018;core.rotation.y+=.0025;core.rotation.x+=.001;
        satellites.rotation.y-=.0011;dust.rotation.y+=.00008;
        cameraRig.rotation.y+=(px-cameraRig.rotation.y)*.012;
        cameraRig.rotation.x+=(-py-cameraRig.rotation.x)*.012;
        blueLight.position.x=Math.sin(performance.now()*.00035)*4;
      }
      renderer.render(scene,camera);
    };render();
    return ()=>{
      cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener("pointermove",pointer);
      tl.scrollTrigger?.kill();tl.kill();
      scene.traverse(o=>{o.geometry?.dispose?.();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose?.();});
      renderer.dispose();renderer.domElement.remove();
    };
  },[]);
  return <div className="scene-canvas" ref={host} aria-hidden="true"/>;
}
