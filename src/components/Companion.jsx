import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiEyeOff, FiRefreshCw, FiX } from "react-icons/fi";
import { useReducedMotion } from "framer-motion";
import { useScrollNavigation } from "../animated/scrollNavigation";
import { useOrbitFlight } from "../animated/useOrbitFlight";

const RobotScene = lazy(() => import("./RobotScene"));
const destinations = [["About","about"],["Skills","skills"],["Work","projects"],["Contact","Contact-me"]];

export default function Companion() {
  const [open,setOpen] = useState(false);
  const [hidden,setHidden] = useState(false);
  const [spin,setSpin] = useState(0);
  const [pastHero,setPastHero] = useState(false);
  const reduced = useReducedMotion();
  const scroll = useScrollNavigation();
  const {flying,vehicle,trail,pose}=useOrbitFlight();
  const trigger = useRef(null);
  const first = useRef(null);
  useEffect(()=>{
    const update=()=>setPastHero(window.scrollY>window.innerHeight*.7);
    update(); window.addEventListener("scroll",update,{passive:true});
    return ()=>window.removeEventListener("scroll",update);
  },[]);
  useEffect(()=>{
    if(!open) return;
    first.current?.focus({preventScroll:true});
    const close = event=>{if(event.key==="Escape"){setOpen(false); trigger.current?.focus({preventScroll:true});}};
    window.addEventListener("keydown",close);
    return ()=>window.removeEventListener("keydown",close);
  },[open]);
  function go(id) { setOpen(false); scroll(id); }
  return (
    <aside className={`orbit ${pastHero&&!open?"orbit--compact":""} ${flying?"orbit--flying":""}`} aria-label="Orbit, portfolio guide">
      {flying && <canvas ref={trail} className="orbit-flight-trail" aria-hidden="true" />}
      {open && !hidden && <div className="orbit-panel" id="orbit-panel">
        <div className="orbit-panel-heading"><div><strong>Hi, I’m Orbit.</strong><p>Your portfolio guide.</p></div><button ref={first} className="orbit-icon-btn" aria-label="Close Orbit menu" onClick={()=>{setOpen(false);trigger.current?.focus({preventScroll:true});}}><FiX /></button></div>
        <p className="orbit-panel-label">Where shall we go?</p>
        <div className="orbit-links">{destinations.map(([label,id])=><button key={id} onClick={()=>go(id)}>{label}<FiArrowUpRight aria-hidden="true" /></button>)}</div>
        <div className="orbit-actions"><button disabled={reduced} onClick={()=>setSpin(n=>n+1)}><FiRefreshCw /> Spin me</button><button onClick={()=>{setOpen(false);setHidden(true);}}><FiEyeOff /> Hide Orbit</button></div>
      </div>}
      {hidden ? <button className="orbit-show" onClick={()=>setHidden(false)}>Show Orbit</button> : <button type="button" ref={trigger} className="orbit-trigger" aria-label={open?"Close Orbit guide":"Open Orbit guide"} disabled={flying} aria-expanded={open} aria-controls={open?"orbit-panel":undefined} onClick={()=>{setOpen(v=>!v);setSpin(s=>s+1);}}>
        <div ref={vehicle} className="orbit-vehicle"><Suspense fallback={<span className="orbit-fallback"><span className="orbit-fallback-head"><i/><i/></span><span className="orbit-fallback-body"/></span>}><RobotScene spin={spin} flightPose={pose} /></Suspense></div>
        <span className="orbit-label"><span/> Orbit <FiArrowUpRight aria-hidden="true" /></span>
      </button>}
    </aside>
  );
}
