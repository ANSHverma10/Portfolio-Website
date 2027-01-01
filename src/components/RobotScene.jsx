import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// eslint-disable-next-line react/prop-types
export default function RobotScene({ spin, flightPose }) {
  const host = useRef(null);
  const spinRef = useRef(spin);
  const [ready, setReady] = useState(false);
  useEffect(() => { spinRef.current = spin; }, [spin]);

  useEffect(() => {
    const element = host.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return undefined; // CSS robot remains visible without WebGL.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 40);
    camera.position.set(0, .3, 4.7);
    camera.lookAt(0, .05, 0);
    scene.add(new THREE.HemisphereLight(0xf7f7ff, 0x474747, 2.9));
    const key = new THREE.DirectionalLight(0xffffff, 3.2);
    key.position.set(-3, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xf6e27f, 1.3);
    rim.position.set(3, 1, -2); scene.add(rim);

    const shell = new THREE.MeshStandardMaterial({ color: 0xecece8, roughness: .29, metalness: .2 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: .32, metalness: .32 });
    const silver = new THREE.MeshStandardMaterial({ color: 0x92969b, roughness: .35, metalness: .6 });
    const glow = new THREE.MeshStandardMaterial({ color: 0xf6e27f, emissive: 0xf6e27f, emissiveIntensity: .45, roughness: .45 });
    const root = new THREE.Group(); scene.add(root);
    const head = new THREE.Group(); head.position.y = .44; root.add(head);

    function add(group, geometry, material, x=0, y=0, z=0) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x,y,z); group.add(mesh); return mesh;
    }
    add(head, new RoundedBoxGeometry(1.30, .94, .86, 4, .22), shell);
    add(head, new RoundedBoxGeometry(1.09, .67, .12, 4, .2), dark, 0, -.005, .42);
    const eyes = [-.22, .22].map(x => {
      const eye = add(head, new THREE.SphereGeometry(.095, 20, 14), glow, x, .04, .508);
      eye.scale.set(.77, 1.25, .35); return eye;
    });
    add(head, new RoundedBoxGeometry(.15, .037, .025, 3, .017), glow, 0, -.15, .51);
    for (const side of [-1, 1]) {
      const ear = add(head, new THREE.CylinderGeometry(.16,.16,.12,24), silver, side*.7, 0, 0);
      ear.rotation.z=Math.PI/2;
    }
    add(head, new THREE.CylinderGeometry(.033,.033,.22,14), silver, 0, .53, 0);
    add(head, new THREE.SphereGeometry(.085,20,16), glow, 0, .67, 0);
    add(root, new RoundedBoxGeometry(.82,.66,.62,4,.2), shell, 0,-.45,0);
    add(root, new RoundedBoxGeometry(.33,.2,.035,3,.07), dark, 0,-.41,.316);
    add(root, new THREE.SphereGeometry(.057,16,12), glow, 0,-.41,.345);
    const arms = [];
    const jets=[];
    const jetMaterial=new THREE.MeshBasicMaterial({color:0xf6e27f,transparent:true,opacity:.82,depthWrite:false});
    const jetCoreMaterial=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.94,depthWrite:false});
    for (const side of [-1,1]) {
      const arm = new THREE.Group(); arm.position.set(side*.5,-.27,0); arm.rotation.z=side*.3; root.add(arm);
      add(arm,new THREE.CapsuleGeometry(.115,.26,4,12),silver,0,-.19,0);
      add(arm,new THREE.SphereGeometry(.12,16,12),shell,0,-.39,0);
      arms.push(arm);
      add(root,new RoundedBoxGeometry(.25,.20,.36,3,.09),dark,side*.2,-.83,.035);
      const jet=new THREE.Group();jet.position.set(side*.2,-.94,.035);root.add(jet);
      const flame=add(jet,new THREE.ConeGeometry(.105,.43,16),jetMaterial,0,-.20,0);flame.rotation.z=Math.PI;
      const core=add(jet,new THREE.ConeGeometry(.062,.25,12),jetCoreMaterial,0,-.10,0);core.rotation.z=Math.PI;
      jet.visible=false;jets.push(jet);
    }
    const ring = add(scene,new THREE.TorusGeometry(.6,.018,10,60),glow,0,-1.02,0);
    ring.rotation.x=Math.PI/2;
    let px=0, py=0, angle=0, targetAngle=0, previousSpin=spinRef.current, frame=0, last=0, disposed=false, lastReduced=false;
    function size() {
      const w=Math.max(1,element.clientWidth),h=Math.max(1,element.clientHeight);
      renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
      renderer.render(scene,camera);
    }
    const observer = new ResizeObserver(size); observer.observe(element); size();
    const move = event => {
      if (event.pointerType !== "mouse" || reduced.matches) return;
      const r=element.getBoundingClientRect();
      px=THREE.MathUtils.clamp((event.clientX-r.left-r.width/2)/560,-1,1);
      py=THREE.MathUtils.clamp((event.clientY-r.top-r.height/2)/450,-1,1);
    };
    window.addEventListener("pointermove", move, { passive:true });
    function tick(time) {
      if (disposed) return;
      frame=requestAnimationFrame(tick);
      if (document.hidden || time-last<1000/30) return;
      last=time;
      const still=reduced.matches;
      if (still && lastReduced && previousSpin===spinRef.current) return;
      lastReduced=still;
      if (previousSpin!==spinRef.current) { previousSpin=spinRef.current; targetAngle+=Math.PI*2; }
      angle=still?targetAngle:THREE.MathUtils.lerp(angle,targetAngle,.13);
      // eslint-disable-next-line react/prop-types
      const flight=!still&&flightPose.current.active?flightPose.current:null;
      const blend=.2,boost=flight?.boost||0;
      root.rotation.y=THREE.MathUtils.lerp(root.rotation.y,angle+(flight?flight.yaw:still?0:px*.6),blend);
      root.rotation.x=THREE.MathUtils.lerp(root.rotation.x,flight?flight.pitch:0,blend);
      root.rotation.z=THREE.MathUtils.lerp(root.rotation.z,flight?-flight.bank*.65:0,blend);
      root.position.y=THREE.MathUtils.lerp(root.position.y,still||flight?0:Math.sin(time*.0022)*.07,blend);
      camera.position.z=THREE.MathUtils.lerp(camera.position.z,flight?5.45:4.7,blend);
      head.rotation.x=THREE.MathUtils.lerp(head.rotation.x,still||flight?0:py*.16,.13);
      head.rotation.y=THREE.MathUtils.lerp(head.rotation.y,still||flight?0:px*.22,.13);
      arms[0].rotation.z=THREE.MathUtils.lerp(arms[0].rotation.z,flight?-.06:-.3,.2);
      arms[1].rotation.z=THREE.MathUtils.lerp(arms[1].rotation.z,flight?.06:still?.3:.3+Math.sin(time*.003)*.16+Math.min(Math.abs(targetAngle-angle),1)*.7,.2);
      ring.visible=!flight;
      jets.forEach((jet,index)=>{jet.visible=boost>.03;jet.scale.y=.35+boost*(.8+Math.sin(time*.04+index)*.15);});
      jetMaterial.opacity=boost*.9;jetCoreMaterial.opacity=boost;
      const blink=still?1:(time%4700>4520?.16:1);
      eyes.forEach(e=>{ e.scale.y=1.25*blink; });
      ring.scale.setScalar(still?1:1+Math.sin(time*.0022)*.035);
      renderer.render(scene,camera);
    }
    function loseContext(event) { event.preventDefault(); disposed=true; cancelAnimationFrame(frame); setReady(false); }
    renderer.domElement.addEventListener("webglcontextlost",loseContext);
    setReady(true);
    frame=requestAnimationFrame(tick);
    return () => {
      disposed=true; cancelAnimationFrame(frame); observer.disconnect();
      window.removeEventListener("pointermove",move);
      renderer.domElement.removeEventListener("webglcontextlost",loseContext);
      scene.traverse(object=>{ if(object.geometry) object.geometry.dispose(); });
      [shell,dark,silver,glow,jetMaterial,jetCoreMaterial].forEach(material=>material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [flightPose]);

  return <div ref={host} className={`orbit-scene ${ready?"orbit-scene--ready":""}`} aria-hidden="true"><span className="orbit-fallback"><span className="orbit-fallback-head"><i/><i/></span><span className="orbit-fallback-body"/></span></div>;
}
