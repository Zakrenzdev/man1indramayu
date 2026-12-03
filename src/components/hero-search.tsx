"use client";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Search, Layers3, ChevronDown, Check, X, Award, FlaskConical, BookOpen, Palette } from "lucide-react";
import { categories } from "@/lib/sections";

const icons=[Award,FlaskConical,BookOpen,Palette];
const options=[
 {value:"",label:"Semua kategori",description:"Telusuri seluruh bidang portofolio",Icon:Layers3},
 ...categories.map((c,i)=>({value:c.name,label:c.name,description:c.description,Icon:icons[i]}))
];

export default function HeroSearch(){
 const [query,setQuery]=useState("");
 const [category,setCategory]=useState("");
 const [open,setOpen]=useState(false);
 const reduce=useReducedMotion();
 const menuId=useId();
 const inputId=useId();
 const root=useRef<HTMLDivElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const input=useRef<HTMLInputElement>(null);
 const choices=useRef<Array<HTMLButtonElement|null>>([]);
 const focusOnOpen=useRef<number|null>(null);
 const selectedIndex=Math.max(0,options.findIndex(o=>o.value===category));
 const selected=options[selectedIndex];
 const SelectedIcon=selected.Icon;

 useEffect(()=>{
  if(!open)return;
  if(focusOnOpen.current!==null){choices.current[focusOnOpen.current]?.focus();focusOnOpen.current=null}
  function outside(e:PointerEvent){if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false)}
  document.addEventListener("pointerdown",outside);
  return()=>document.removeEventListener("pointerdown",outside);
 },[open]);

 function close(restore=false){setOpen(false);if(restore)trigger.current?.focus()}
 function choose(value:string){setCategory(value);close(true)}
 function triggerKeys(e:KeyboardEvent<HTMLButtonElement>){
  if(e.key==="Escape"&&open){e.preventDefault();close(true)}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){
   e.preventDefault();
   const i=open?(selectedIndex+(e.key==="ArrowDown"?1:-1)+options.length)%options.length:selectedIndex;
   if(open)choices.current[i]?.focus();else{focusOnOpen.current=i;setOpen(true)}
  }
 }
 function optionKeys(e:KeyboardEvent<HTMLButtonElement>,i:number){
  let next=i;
  if(e.key==="ArrowDown")next=(i+1)%options.length;
  else if(e.key==="ArrowUp")next=(i-1+options.length)%options.length;
  else if(e.key==="Home")next=0;
  else if(e.key==="End")next=options.length-1;
  else if(e.key==="Escape"){e.preventDefault();close(true);return}
  else return;
  e.preventDefault();choices.current[next]?.focus();
 }
 return <form className="hero-search-custom" action="/portofolio" method="get" role="search" aria-label="Cari portofolio madrasah">
  <div className="hs-query">
   <span className="hs-search-icon" aria-hidden="true"><Search size={21} strokeWidth={1.7}/></span>
   <div className="hs-query-body"><label htmlFor={inputId}>Kata kunci</label><input ref={input} id={inputId} name="q" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari karya, prestasi, atau siswa…" maxLength={100} autoComplete="off"/></div>
   {query&&<button className="hs-clear" type="button" aria-label="Hapus kata kunci" onClick={()=>{setQuery("");input.current?.focus()}}><X size={16}/></button>}
  </div>
  <div className="hs-controls">
   <div className="hs-category" ref={root} onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget as Node))close()}}>
    <input type="hidden" name="kategori" value={category}/>
    <button className="hs-category-trigger" type="button" ref={trigger} aria-expanded={open} aria-controls={menuId} aria-label={"Kategori: "+selected.label} onClick={()=>{focusOnOpen.current=null;setOpen(v=>!v)}} onKeyDown={triggerKeys}>
     <span className="hs-category-icon"><SelectedIcon size={18} strokeWidth={1.65}/></span><span className="hs-category-copy"><small>Bidang</small><strong>{selected.label}</strong></span><ChevronDown className="hs-chevron" size={16} strokeWidth={1.8}/>
    </button>
    <AnimatePresence initial={false}>{open&&<motion.div id={menuId} className="hs-dropdown" role="group" aria-label="Pilihan kategori" initial={reduce?false:{opacity:0,y:-5,scale:.985}} animate={{opacity:1,y:0,scale:1}} exit={reduce?{opacity:0}:{opacity:0,y:-4,scale:.985}} transition={{duration:reduce?0:.18,ease:[.22,1,.36,1]}}>
     <div className="hs-menu-heading"><span>Pilih bidang portofolio</span><span>05 PILIHAN</span></div>
     {options.map(({value,label,description,Icon},i)=><button key={value} ref={el=>{choices.current[i]=el}} type="button" className="hs-option" aria-pressed={category===value} onClick={()=>choose(value)} onKeyDown={e=>optionKeys(e,i)}><span className="hs-option-icon"><Icon size={17} strokeWidth={1.65}/></span><span className="hs-option-copy"><strong>{label}</strong><small>{description}</small></span>{category===value&&<Check size={16} className="hs-option-check" strokeWidth={2}/>}</button>)}
    </motion.div>}</AnimatePresence>
   </div>
   <button className="hs-submit" type="submit"><span>Cari portofolio</span><span className="hs-submit-arrow"><ArrowRight size={18} strokeWidth={1.8}/></span></button>
  </div>
 </form>
}
