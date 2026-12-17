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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
    camera.position.set(0, 0, 9.5);

    const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:"high-performance" });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    host.appendChild(renderer.domElement);

    const universe = new THREE.Group();
    scene.add(universe);

    const makeMaterial = (color, opacity=1) => new THREE.MeshBasicMaterial({ color, transparent:opacity<1, opacity, wireframe:true });
    const nucleus = new THREE.Group();
    universe.add(nucleus);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 3), makeMaterial(0x70b5ff, .55));
    nucleus.add(core);
    const coreInner = new THREE.Mesh(new THREE.IcosahedronGeometry(.84, 2), makeMaterial(0x438be8, .28));
    nucleus.add(coreInner);
    [1.7,2.05,2.42].forEach((radius,index)=>{
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius,.009,8,220),new THREE.MeshBasicMaterial({color:index===1?0xf58220:0x438be8,transparent:true,opacity:index===1?.65:.36}));
      ring.rotation.set(.8+index*.42,.3+index*.38,index*.5);
      nucleus.add(ring);
    });

    const starCount=1700;
    const starPositions=new Float32Array(starCount*3);
    const starColors=new Float32Array(starCount*3);
    const blue=new THREE.Color(0x579bea), orange=new THREE.Color(0xf58220);
    for(let i=0;i<starCount;i++){
      const radius=3+Math.random()*7, theta=Math.random()*Math.PI*2, phi=Math.acos(2*Math.random()-1);
      starPositions[i*3]=radius*Math.sin(phi)*Math.cos(theta);
      starPositions[i*3+1]=radius*Math.cos(phi);
      starPositions[i*3+2]=radius*Math.sin(phi)*Math.sin(theta);
      const c=Math.random()>.93?orange:blue;
      starColors[i*3]=c.r;starColors[i*3+1]=c.g;starColors[i*3+2]=c.b;
    }
    const starGeometry=new THREE.BufferGeometry();
    starGeometry.setAttribute("position",new THREE.BufferAttribute(starPositions,3));
    starGeometry.setAttribute("color",new THREE.BufferAttribute(starColors,3));
    const stars=new THREE.Points(starGeometry,new THREE.PointsMaterial({size:.018,vertexColors:true,transparent:true,opacity:.8}));
    universe.add(stars);

    const network=new THREE.Group();
    universe.add(network);
    const points=[[-2.5,1.25,0],[0,2.2,.3],[2.45,1.05,-.2],[-2.2,-1.4,.2],[0,-2.1,-.3],[2.25,-1.4,.1],[0,0,0]];
    const nodeObjects=[];
    points.forEach((point,index)=>{
      const node=new THREE.Mesh(new THREE.SphereGeometry(index===6?.13:.075,18,18),new THREE.MeshBasicMaterial({color:index===6?0xf58220:0x83b7f2}));
      node.position.set(...point);network.add(node);nodeObjects.push(node);
    });
    [[0,1],[1,2],[0,3],[3,4],[4,5],[5,2],[1,6],[3,6],[4,6],[5,6],[2,6],[0,6]].forEach(([a,b])=>{
      const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...points[a]),new THREE.Vector3(...points[b])]),new THREE.LineBasicMaterial({color:0x438be8,transparent:true,opacity:.45}));
      network.add(line);
    });

    const interfaceGroup=new THREE.Group();
    universe.add(interfaceGroup);
    const frameMaterial=new THREE.LineBasicMaterial({color:0x83b7f2,transparent:true,opacity:.7});
    const makeFrame=(w,h,z=0)=>{
      const shape=new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-w/2,-h/2,z),new THREE.Vector3(w/2,-h/2,z),
        new THREE.Vector3(w/2,h/2,z),new THREE.Vector3(-w/2,h/2,z),new THREE.Vector3(-w/2,-h/2,z)
      ]);
      interfaceGroup.add(new THREE.Line(shape,frameMaterial));
    };
    makeFrame(3.9,2.6);
    [-.75,-.35,.05,.45].forEach((y,index)=>{
      const bar=new THREE.Mesh(new THREE.BoxGeometry(.12+index*.14,.035,.035),new THREE.MeshBasicMaterial({color:index===3?0xf58220:0x438be8}));
      bar.position.set(-1.3,y,.03);interfaceGroup.add(bar);
    });
    for(let i=0;i<5;i++){
      const bar=new THREE.Mesh(new THREE.BoxGeometry(.27,.32+i*.18,.05),new THREE.MeshBasicMaterial({color:i===4?0xf58220:0x438be8,transparent:true,opacity:.8}));
      bar.position.set(-.35+i*.48,-.88+(i*.02),.05);interfaceGroup.add(bar);
    }
    for(let i=0;i<3;i++){
      const tile=new THREE.Mesh(new THREE.PlaneGeometry(.68,.36),new THREE.MeshBasicMaterial({color:0x1d4b7a,transparent:true,opacity:.65,side:THREE.DoubleSide}));
      tile.position.set(.9+(i%2)*.55,.65-(i>1?.55:0),.04);interfaceGroup.add(tile);
    }

    const orbitGroup=new THREE.Group();
    universe.add(orbitGroup);
    const orbitCore=new THREE.Mesh(new THREE.IcosahedronGeometry(.82,2),makeMaterial(0x9acbff,.55));
    orbitGroup.add(orbitCore);
    for(let i=0;i<6;i++){
      const angle=i*Math.PI/3;
      const p=new THREE.Vector3(Math.cos(angle)*2.1,Math.sin(angle)*1.25,Math.sin(angle*2)*.4);
      const dot=new THREE.Mesh(new THREE.SphereGeometry(.09,16,16),new THREE.MeshBasicMaterial({color:i===2?0xf58220:0x83b7f2}));
      dot.position.copy(p);orbitGroup.add(dot);
      const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),p]),new THREE.LineBasicMaterial({color:0x438be8,transparent:true,opacity:.4}));
      orbitGroup.add(line);
    }

    const groups=[nucleus,network,interfaceGroup,orbitGroup];
    groups.forEach((group,index)=>{group.visible=index===0;group.scale.setScalar(index===0?1:.001);});
    const resize=()=>{
      const width=host.clientWidth||1,height=host.clientHeight||1;
      camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false);
    };
    const observer=new ResizeObserver(resize);observer.observe(host);resize();

    let pointerX=0,pointerY=0;
    const onPointerMove=(event)=>{
      pointerX=(event.clientX/window.innerWidth-.5)*.16;
      pointerY=(event.clientY/window.innerHeight-.5)*.12;
    };
    window.addEventListener("pointermove",onPointerMove,{passive:true});

    const timeline=gsap.timeline({
      scrollTrigger:{
        trigger:".journey-section",start:"top top",end:"bottom bottom",
        scrub:reducedMotion?false:1.1,
      }
    });
    timeline
      .to(nucleus.rotation,{y:Math.PI*1.8,x:.7,ease:"none"},0)
      .to(nucleus.scale,{x:.45,y:.45,z:.45,ease:"none"},.2)
      .to(nucleus.position,{x:-.4,z:-1.2,ease:"none"},.2)
      .set(network,{visible:true},.24)
      .fromTo(network.scale,{x:.001,y:.001,z:.001},{x:1,y:1,z:1,ease:"power2.out"},.25)
      .to(network.rotation,{y:Math.PI*.8,z:.3,ease:"none"},.25)
      .to(network.scale,{x:.62,y:.62,z:.62,ease:"none"},.49)
      .to(network.position,{x:.3,z:-.7,ease:"none"},.49)
      .set(interfaceGroup,{visible:true},.5)
      .fromTo(interfaceGroup.scale,{x:.001,y:.001,z:.001},{x:1,y:1,z:1,ease:"power2.out"},.51)
      .to(interfaceGroup.rotation,{y:-.42,x:.18,ease:"none"},.52)
      .to(interfaceGroup.position,{x:-.3,z:-.6,ease:"none"},.72)
      .to(interfaceGroup.scale,{x:.72,y:.72,z:.72,ease:"none"},.72)
      .set(orbitGroup,{visible:true},.73)
      .fromTo(orbitGroup.scale,{x:.001,y:.001,z:.001},{x:1,y:1,z:1,ease:"power2.out"},.74)
      .to(orbitGroup.rotation,{y:Math.PI*1.1,z:-.35,ease:"none"},.75)
      .to(camera.position,{z:7.5,ease:"none"},.85);

    let raf=0;
    const render=()=>{
      raf=requestAnimationFrame(render);
      if(!reducedMotion){
        nucleus.rotation.y+=.0008;
        stars.rotation.y-=.00008;
        network.rotation.y+=.00035;
        orbitGroup.rotation.z+=.0004;
        universe.rotation.y+=(pointerX-universe.rotation.y)*.012;
        universe.rotation.x+=(pointerY-universe.rotation.x)*.012;
      }
      renderer.render(scene,camera);
    };
    render();

    return ()=>{
      cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener("pointermove",onPointerMove);
      timeline.scrollTrigger?.kill();timeline.kill();
      scene.traverse((object)=>{
        object.geometry?.dispose?.();
        if(Array.isArray(object.material))object.material.forEach((material)=>material.dispose());
        else object.material?.dispose?.();
      });
      renderer.dispose();renderer.domElement.remove();
    };
  },[]);

  return <div className="scene-canvas" ref={hostRef} aria-hidden="true"/>;
}