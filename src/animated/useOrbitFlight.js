import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { buildFlightPath, sampleFlight } from "./orbitFlight";

const restingPose = {active:false, bank:0, yaw:0, pitch:0, boost:0};

function canFly() {
  return typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.scrollY < 32 && !window.location.hash && !document.hidden;
}

export function useOrbitFlight() {
  const [flying,setFlying]=useState(canFly);
  const vehicle=useRef(null);
  const trail=useRef(null);
  const pose=useRef({...restingPose});

  useLayoutEffect(()=>{
    if(!flying) return;
    const element=vehicle.current;
    const canvas=trail.current;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer=0, frame=0, timeline=null, ended=false;
    let ctx=null, points=[], lastTrail=0;
    const stop=(update=true)=>{
      if(ended) return;
      ended=true;
      clearTimeout(timer); cancelAnimationFrame(frame);
      timeline?.kill();
      if(element) gsap.set(element,{clearProps:"transform,visibility,opacity"});
      pose.current={...restingPose};
      if(ctx&&canvas)ctx.clearRect(0,0,canvas.width,canvas.height);
      if(update)setFlying(false);
    };
    function cancelOnScroll(){ if(window.scrollY>32)stop(); }
    function motionChange(){if(reduced.matches)stop();}
    function key(event){if(event.key==="Escape")stop();}
    function visibility(){if(document.hidden)stop();}
    window.addEventListener("scroll",cancelOnScroll,{passive:true});
    window.addEventListener("resize",stop);
    window.addEventListener("keydown",key);
    document.addEventListener("visibilitychange",visibility);
    reduced.addEventListener("change",motionChange);

    function start(){
      if(ended||!element||!canvas||!canFly()){stop();return;}
      const rect=element.getBoundingClientRect();
      const rows=[...document.querySelectorAll(".hero-row-mask")].map(node=>node.getBoundingClientRect());
      if(!rows.length||!rect.width){stop();return;}
      const dock={x:rect.left+rect.width/2,y:rect.top+rect.height/2};
      const title={left:Math.min(...rows.map(r=>r.left)),right:Math.max(...rows.map(r=>r.right)),top:Math.min(...rows.map(r=>r.top)),bottom:Math.max(...rows.map(r=>r.bottom))};
      const width=window.innerWidth,height=window.innerHeight;
      const segments=buildFlightPath({width,height,title,dock,size:Math.min(rect.width,rect.height)});
      // The trail is rendered at a capped pixel ratio and only while flying.
      const ratio=Math.min(window.devicePixelRatio||1,1.25);
      canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
      ctx=canvas.getContext("2d");ctx?.setTransform(ratio,0,0,ratio,0,0);
      function paint(p,boost){
        if(!ctx)return;
        const now=performance.now();
        if(now-lastTrail>=12){points.push({x:p.x,y:p.y,t:now});lastTrail=now;}
        points=points.filter(q=>now-q.t<260);
        ctx.clearRect(0,0,width,height);
        ctx.lineCap="round";
        for(let i=1;i<points.length;i++){
          const a=points[i-1],b=points[i],alpha=Math.max(0,1-(now-b.t)/260)*boost;
          ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
          ctx.lineWidth=1.5+alpha*2;ctx.strokeStyle=`rgba(246,226,127,${alpha*.65})`;
          ctx.shadowColor="#f6e27f";ctx.shadowBlur=7*alpha;ctx.stroke();
        }
        ctx.shadowBlur=0;
      }
      let bank=0,yaw=0,pitch=0;
      function render(segment,t,index){
        const p=sampleFlight(segment,t);
        const braking=index===segments.length-1?1-Math.pow(t,2):1;
        const desiredBank=p.dx*.47*braking;
        bank+=(desiredBank-bank)*.18;
        yaw+=(p.dx*.68*braking-yaw)*.15;
        pitch+=((-.22+p.dy*.28)*braking-pitch)*.16;
        const boost=segment.boost*braking;
        pose.current={active:true,bank,yaw,pitch,boost};
        gsap.set(element,{x:p.x-dock.x,y:p.y-dock.y,scale:p.scale,rotation:bank*13,visibility:"visible"});
        paint(p,boost);
      }
      render(segments[0],0,0);
      timeline=gsap.timeline({onComplete:()=>stop()});
      segments.forEach((segment,index)=>{
        const progress={t:0};
        timeline.to(progress,{t:1,duration:segment.duration,ease:segment.ease,onUpdate:()=>render(segment,progress.t,index)});
      });
    }
    // Allow the lazy WebGL model to initialize, but never keep the hero
    // waiting on slow hardware or a failed WebGL context.
    const deadline=performance.now()+650;
    function waitForModel(){
      if(ended)return;
      if(element?.querySelector(".orbit-scene--ready")||performance.now()>=deadline){start();return;}
      frame=requestAnimationFrame(waitForModel);
    }
    timer=window.setTimeout(()=>{frame=requestAnimationFrame(waitForModel);},80);
    return ()=>{
      stop(false);
      window.removeEventListener("scroll",cancelOnScroll);
      window.removeEventListener("resize",stop);
      window.removeEventListener("keydown",key);
      document.removeEventListener("visibilitychange",visibility);
      reduced.removeEventListener("change",motionChange);
    };
  },[flying]);

  return {flying,vehicle,trail,pose};
}
