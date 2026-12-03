"use client";
import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import { animation } from "@/lib/animation-config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollReveal({children,className,order=0,delay=0,immediate=false}:{children:ReactNode;className?:string;order?:number;delay?:number;immediate?:boolean}){
 const ref=useRef<HTMLDivElement>(null);
 const reduced=useReducedMotion();
 useGSAP((_context,contextSafe)=>{
  if(!contextSafe)return;
  const el=ref.current;
  if(!el || reduced || window.matchMedia(animation.reduced).matches)return;
  const distance=window.innerWidth<768?8:animation.revealDistance;
  const play=contextSafe(()=>gsap.fromTo(el,{opacity:.55,y:distance},{opacity:1,y:0,duration:animation.duration,delay:delay+(window.innerWidth>=768?Math.min(order,4)*animation.stagger:0),ease:animation.ease,clearProps:"opacity,transform"}));
  if(immediate)play();
  else ScrollTrigger.create({trigger:el,start:"top 94%",once:true,onEnter:play});
 },{scope:ref,dependencies:[reduced,order,delay,immediate],revertOnUpdate:true});
 return <div ref={ref} className={className}>{children}</div>;
}

export function LandingMotion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 const reduced=useReducedMotion();
 useGSAP((_context,contextSafe)=>{
  if(!contextSafe)return;
  const el=root.current;
  if(!el || reduced || window.matchMedia(animation.reduced).matches)return;
  const mobile=window.innerWidth<768;
  const heading=el.querySelector<HTMLElement>(".hero-editorial h1");
  const split=heading?new SplitType(heading,{types:"lines",lineClass:"hero-split-line"}):null;
  const lines=split?.lines??[];
  for(const line of lines){
   const inner=document.createElement("span");
   inner.className="hero-split-inner";
   while(line.firstChild)inner.appendChild(line.firstChild);
   line.appendChild(inner);
  }
  const lineContents=lines.map(line=>line.firstElementChild).filter(Boolean);
  const timeline=gsap.timeline({defaults:{duration:animation.duration,ease:animation.ease},onComplete:()=>split?.revert()});
  const intro=(selector:string,at:number)=>{
   const targets=el.querySelectorAll(selector);
   if(targets.length)timeline.fromTo(targets,{opacity:.35,y:mobile?8:15},{opacity:1,y:0,clearProps:"opacity,transform"},at);
  };
  intro(".hero-award-badge",0);
  if(lineContents.length)timeline.fromTo(lineContents,{yPercent:105},{yPercent:0,stagger:animation.stagger},.08);
  else intro(".hero-editorial h1",.08);
  intro(".editorial-lead",.22);
  intro("[data-hero-search]",.32);
  intro(".hero-actions",.4);
  intro(".hero-campus",.16);
  for(const target of el.querySelectorAll(".bento-heading,.archive-home .section-heading,.guide-heading,.editorial-cta .cta-copy")){
   ScrollTrigger.create({trigger:target,start:"top 94%",once:true,onEnter:contextSafe(()=>gsap.fromTo(target,{opacity:.6,y:mobile?8:16},{opacity:1,y:0,duration:animation.duration,ease:animation.ease,clearProps:"opacity,transform"}))});
  }
  for(const target of el.querySelectorAll(".hero-parallax-media,.about-parallax,.gallery-parallax-media")){
   gsap.fromTo(target,{yPercent:mobile?-1:-3,scale:1.08},{yPercent:mobile?1:3,scale:1.08,ease:"none",scrollTrigger:{trigger:target.parentElement??target,start:"top bottom",end:"bottom top",scrub:mobile?true:.7}});
  }
  const media=gsap.matchMedia();
  media.add(animation.desktop,()=>{
   const art=el.querySelector(".cta-art>svg");
   const book=el.querySelector(".art-faith .book-cover");
   if(art)gsap.to(art,{y:-7,duration:3.8,ease:"sine.inOut",repeat:-1,yoyo:true,scrollTrigger:{trigger:art,start:"top bottom",end:"bottom top",toggleActions:"play pause resume pause"}});
   if(book)gsap.to(book,{y:-4,duration:3.2,ease:"sine.inOut",repeat:-1,yoyo:true,scrollTrigger:{trigger:book,start:"top bottom",end:"bottom top",toggleActions:"play pause resume pause"}});
  });
  return()=>{media.revert();split?.revert()};
 },{scope:root,dependencies:[reduced],revertOnUpdate:true});
 return <div ref={root} className="landing-page">{children}</div>;
}
