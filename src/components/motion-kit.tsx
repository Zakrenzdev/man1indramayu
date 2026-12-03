"use client";
import { useEffect,useRef,type ReactNode,type PointerEvent } from "react";
import { MotionConfig,motion,useMotionValue,useReducedMotion,useSpring } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { animation } from "@/lib/animation-config";

gsap.registerPlugin(ScrollTrigger,useGSAP);

export function MotionPreferences({children}:{children:ReactNode}){return <MotionConfig reducedMotion="user">{children}</MotionConfig>}

export function SmoothScroll(){
 const reduce=useReducedMotion();
 useEffect(()=>{
  if(reduce || window.matchMedia(animation.reduced).matches)return;
  const lenis=new Lenis({lerp:.09,wheelMultiplier:.95,autoRaf:false,syncTouch:false,prevent:node=>Boolean(node.closest(".hs-dropdown,.photo-thumbs,.achievement-track,.gallery-lightbox,.mobile-menu-panel,[data-lenis-prevent]"))});
  const update=()=>ScrollTrigger.update();
  const tick=(time:number)=>lenis.raf(time*1000);
  lenis.on("scroll",update);
  gsap.ticker.add(tick);
  return()=>{gsap.ticker.remove(tick);lenis.off("scroll",update);lenis.destroy()};
 },[reduce]);
 return null;
}

export function ScrollProgress(){
 const ref=useRef<HTMLDivElement>(null);
 useGSAP(()=>{
  const bar=ref.current;
  if(!bar)return;
  const root=document.documentElement;
  let frame=0;
  let disposed=false;

  // Only ScrollTrigger observes scrolling. Read the actual document range
  // rather than a section's start/end or an initial height snapshot.
  const sync=()=>{
   const max=root.scrollHeight-window.innerHeight;
   const y=window.scrollY;
   const progress=max<=0?0:y>=max-.5?1:Math.max(0,Math.min(1,y/max));
   bar.style.transform=`scaleX(${progress})`;
  };
  const trigger=ScrollTrigger.create({
   trigger:root,
   start:0,
   end:"max",
   scrub:true,
   invalidateOnRefresh:true,
   onUpdate:sync,
   onRefresh:sync,
  });
  const scheduleRefresh=()=>{
   if(disposed||frame)return;
   frame=requestAnimationFrame(()=>{
    frame=0;
    if(disposed)return;
    ScrollTrigger.refresh();
    sync();
   });
  };
  // Load capture also catches lazy images arriving after the window load.
  window.addEventListener("load",scheduleRefresh);
  document.addEventListener("load",scheduleRefresh,true);
  window.addEventListener("resize",scheduleRefresh);
  window.addEventListener("orientationchange",scheduleRefresh);
  const observer=typeof ResizeObserver==="undefined"?null:new ResizeObserver(scheduleRefresh);
  observer?.observe(root);
  observer?.observe(document.body);
  document.fonts?.ready.then(scheduleRefresh);
  document.fonts?.addEventListener("loadingdone",scheduleRefresh);
  sync();
  scheduleRefresh();
  // Lenis already calls ScrollTrigger.update(); no additional scroll listener.
  // Without Lenis (reduced motion), progress follows native scroll directly.
  return()=>{
   disposed=true;
   cancelAnimationFrame(frame);
   observer?.disconnect();
   window.removeEventListener("load",scheduleRefresh);
   document.removeEventListener("load",scheduleRefresh,true);
   window.removeEventListener("resize",scheduleRefresh);
   window.removeEventListener("orientationchange",scheduleRefresh);
   document.fonts?.removeEventListener("loadingdone",scheduleRefresh);
   trigger.kill();
   bar.style.removeProperty("transform");
  };
 },{scope:ref});
 return <div ref={ref} className="scroll-progress" aria-hidden="true"/>;
}

export function CountUp({value}:{value:string}){
 const ref=useRef<HTMLSpanElement>(null);
 const reduce=useReducedMotion();
 useGSAP(()=>{
  const el=ref.current;
  const match=value.match(/^(\D*?)(\d+)(\D*)$/);
  if(!el||!match||reduce||window.matchMedia(animation.reduced).matches)return;
  const count={number:0};
  const tween=gsap.to(count,{paused:true,number:Number(match[2]),duration:1.25,ease:animation.ease,onUpdate:()=>{el.textContent=match[1]+Math.round(count.number)+match[3]},onComplete:()=>{el.textContent=value}});
  ScrollTrigger.create({trigger:el,start:"top 92%",once:true,onEnter:()=>{tween.play()}});
  return()=>{el.textContent=value};
 },{scope:ref,dependencies:[reduce,value],revertOnUpdate:true});
 return <span ref={ref} className="count-up">{value}</span>;
}

export function Magnetic({children}:{children:ReactNode}){
 const reduce=useReducedMotion();
 const x=useMotionValue(0),y=useMotionValue(0);
 const sx=useSpring(x,{stiffness:220,damping:18}),sy=useSpring(y,{stiffness:220,damping:18});
 return <motion.div className="magnetic" style={{x:sx,y:sy}} onPointerMove={e=>{if(reduce||e.pointerType!=="mouse"||!window.matchMedia(animation.desktop).matches)return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.25);y.set((e.clientY-r.top-r.height/2)*.35)}} onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.div>;
}

export function spot(e:PointerEvent<HTMLElement>){
 if(e.pointerType!=="mouse"||!window.matchMedia(animation.desktop).matches||window.matchMedia(animation.reduced).matches)return;
 const r=e.currentTarget.getBoundingClientRect();
 e.currentTarget.style.setProperty("--mx",(e.clientX-r.left)+"px");
 e.currentTarget.style.setProperty("--my",(e.clientY-r.top)+"px");
}

export function CardShell({children}:{children:ReactNode}){
 const reduce=useReducedMotion();
 return <motion.article className="portfolio-card" onPointerMove={spot} whileHover={reduce?undefined:{y:-4}} whileTap={reduce?undefined:{scale:.99}} whileFocus={reduce?undefined:{scale:1.005}} transition={animation.spring}>{children}</motion.article>;
}
