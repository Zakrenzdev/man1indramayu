"use client";
import { motion, useReducedMotion } from "motion/react";
import { Award, BookOpen, FlaskConical, Palette, ArrowUpRight, GraduationCap } from "lucide-react";
import Link from "next/link";
const fields=[{name:"Akademik",icon:Award,style:"academic",category:"Prestasi Akademik"},{name:"Riset & teknologi",icon:FlaskConical,style:"research",category:"Riset & Teknologi"},{name:"Keagamaan",icon:BookOpen,style:"faith",category:"Keagamaan & Tahfidz"},{name:"Seni & olahraga",icon:Palette,style:"creative",category:"Seni & Olahraga"}];
export default function HeroVisual({count}:{count:number|null}){
 const reduce=useReducedMotion();
 return <div className="hero-collection" aria-label="Bidang portofolio madrasah">
  <div className="collection-grid-bg" aria-hidden="true"/>
  <div className="collection-top"><span>MAN 1 / INDRAMAYU</span><span>01 — 04</span></div>
  <motion.div className="collection-emblem" aria-hidden="true" initial={reduce?false:{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:reduce?0:.8,ease:[.22,1,.36,1]}}>
    <svg viewBox="0 0 340 220" fill="none" className="emblem-lines"><g stroke="currentColor" strokeWidth=".7"><circle cx="170" cy="110" r="94"/><circle cx="170" cy="110" r="76"/><ellipse cx="170" cy="110" rx="146" ry="65" transform="rotate(-24 170 110)"/><ellipse cx="170" cy="110" rx="146" ry="65" transform="rotate(24 170 110)"/><path d="M170 6v208M18 110h304" strokeDasharray="3 5"/></g><g fill="#a3a3a8"><circle cx="170" cy="16" r="2"/><circle cx="76" cy="110" r="2"/><circle cx="264" cy="110" r="2"/><circle cx="170" cy="204" r="2"/></g></svg>
    <div className="emblem-plaque"><GraduationCap size={62} strokeWidth={1.15}/><span>MAN 1</span></div>
    <span className="emblem-tag tag-one"><Award size={16}/> Prestasi</span><span className="emblem-tag tag-two"><FlaskConical size={16}/> Inovasi</span>
  </motion.div>
  <div className="collection-content"><div className="collection-title"><div><span>KOLEKSI DIGITAL</span><h2>Ruang karya.</h2></div>{count!==null&&count>0?<div className="collection-count"><strong>{count}</strong><small>Arsip publik</small></div>:<span className="collection-type">4 bidang</span>}</div>
  <div className="collection-links">{fields.map(({name,icon:Icon,style,category})=><Link key={name} href={"/portofolio?kategori="+encodeURIComponent(category)}><span className={"mini-icon "+style}><Icon size={17}/></span><span>{name}</span><ArrowUpRight size={13}/></Link>)}</div></div>
 </div>
}
