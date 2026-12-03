"use client";
import { useEffect,useRef,useState,type ReactNode,type PointerEvent } from "react";
import { motion,animate,useInView,useMotionValue,useReducedMotion,useScroll,useSpring } from "motion/react";
import Lenis from "lenis";

export function SmoothScroll(){
 const reduce=useReducedMotion();
 useEffect(()=>{
  if(reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;
  const lenis=new Lenis({lerp:.09,wheelMultiplier:.95});
  let id=0;const raf=(t:number)=>{lenis.raf(t);id=requestAnimationFrame(raf)};id=requestAnimationFrame(raf);
  return()=>{cancelAnimationFrame(id);lenis.destroy()};
 },[reduce]);
 return null;
}

export function ScrollProgress(){
 const {scrollYProgress}=useScroll();
 const scaleX=useSpring(scrollYProgress,{stiffness:140,damping:26,restDelta:.001});
 return <motion.div className="scroll-progress" style={{scaleX}} aria-hidden="true"/>;
}

export function SplitHeading({lines}:{lines:string[]}){
 const reduce=useReducedMotion();
 let n=0;
 return <h1 aria-label={lines.join(" ")}>{lines.map((line,li)=><span key={li} className={li%2?"sl alt":"sl"} aria-hidden="true">{line.split(" ").map(w=>{const i=n++;return <span className="sw" key={i}><motion.span className="swi" initial={reduce?false:{y:"105%"}} animate={{y:0}} transition={{duration:reduce?0:.62,delay:reduce?0:.07+i*.055,ease:[.22,1,.36,1]}}>{w}</motion.span></span>})}</span>)}</h1>;
}

export function CountUp({value}:{value:string}){
 const ref=useRef<HTMLSpanElement>(null);
 const seen=useInView(ref,{once:true,margin:"-10% 0px"});
 const reduce=useReducedMotion();
 const [txt,setTxt]=useState(value);
 useEffect(()=>{
  if(!seen||reduce)return;
  const m=value.match(/^(\D*?)(\d+)(\D*)$/);
  if(!m)return;
  const c=animate(0,parseInt(m[2],10),{duration:1.6,ease:[.22,1,.36,1],onUpdate:v=>setTxt(m[1]+Math.round(v)+m[3])});
  return()=>c.stop();
 },[seen,reduce,value]);
 return <span ref={ref}>{txt}</span>;
}

export function Magnetic({children}:{children:ReactNode}){
 const reduce=useReducedMotion();
 const x=useMotionValue(0),y=useMotionValue(0);
 const sx=useSpring(x,{stiffness:220,damping:18}),sy=useSpring(y,{stiffness:220,damping:18});
 return <motion.div className="magnetic" style={{x:sx,y:sy}} onPointerMove={e=>{if(reduce||e.pointerType!=="mouse")return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.25);y.set((e.clientY-r.top-r.height/2)*.35)}} onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.div>;
}

export function spot(e:PointerEvent<HTMLElement>){
 const r=e.currentTarget.getBoundingClientRect();
 e.currentTarget.style.setProperty("--mx",(e.clientX-r.left)+"px");
 e.currentTarget.style.setProperty("--my",(e.clientY-r.top)+"px");
}

export function CardShell({children}:{children:ReactNode}){
 return <article className="portfolio-card" onPointerMove={spot}>{children}</article>;
}
