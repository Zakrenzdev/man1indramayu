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
 const reduce=useReducedMotion();
 useGSAP(()=>{
  if(!ref.current||reduce||window.matchMedia(animation.reduced).matches)return;
  gsap.fromTo(ref.current,{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{start:0,end:()=>ScrollTrigger.maxScroll(window),scrub:true,invalidateOnRefresh:true}});
 },{scope:ref,dependencies:[reduce],revertOnUpdate:true});
 return <div ref={ref} className="scroll-progress" aria-hidden="true"/>;
}

export function SplitHeading({lines}:{lines:string[]}){
 const reduce=useReducedMotion();
 let n=0;
 return <h1 aria-label={lines.join(" ")}>{lines.map((line,li)=><span key={li} className={li%2?"sl alt":"sl"} aria-hidden="true">{line.split(" ").map(w=>{const i=n++;return <span className="sw" key={i}><motion.span className="swi" initial={reduce?false:{y:"105%"}} animate={{y:0}} transition={{duration:reduce?0:.62,delay:reduce?0:.07+i*.055,ease:[.22,1,.36,1]}}>{w}</motion.span></span>})}</span>)}</h1>;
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
