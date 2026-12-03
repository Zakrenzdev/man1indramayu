"use client";
import { motion, useReducedMotion } from "motion/react";
import { Award, BookOpen, FlaskConical, Palette, ArrowUpRight } from "lucide-react";
import Link from "next/link";
const fields=[{name:"Akademik",icon:Award,category:"Prestasi Akademik",note:"Prestasi & olimpiade"},{name:"Riset & teknologi",icon:FlaskConical,category:"Riset & Teknologi",note:"Eksperimen & inovasi"},{name:"Keagamaan",icon:BookOpen,category:"Keagamaan & Tahfidz",note:"Literasi & nilai"},{name:"Seni & olahraga",icon:Palette,category:"Seni & Olahraga",note:"Kreativitas & bakat"}];
export default function HeroVisual({count}:{count:number|null}){
 const reduce=useReducedMotion();
 return <motion.div className="hero-atlas" initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.65}}>
 <div className="atlas-head"><span>BIDANG PORTOFOLIO</span><span>MAN 1 / 04</span></div>
 <div className="atlas-grid">{fields.map(({name,icon:Icon,category,note},i)=><Link className="atlas-tile" key={name} href={"/portofolio?kategori="+encodeURIComponent(category)}><div className="atlas-tile-top"><span>0{i+1}</span><ArrowUpRight size={16}/></div><div className="atlas-art"><Icon size={48} strokeWidth={1.15}/><span/><span/></div><strong>{name}</strong><small>{note}</small></Link>)}</div>
 <div className="atlas-foot"><span>Jelajahi karya & prestasi</span><span>{count===null||count===0?"4 bidang":count+" karya"}</span></div>
 </motion.div>
}
