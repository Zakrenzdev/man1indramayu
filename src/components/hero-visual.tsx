"use client";
import { useState } from "react";
import { useRef } from "react";
import CampusImage from "./campus-image";
import { heroPhotos } from "@/lib/campus-content";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Award, BookOpen, FlaskConical, Palette, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const fields=[
 {name:"Akademik",icon:Award,category:"Prestasi Akademik",note:"Prestasi & olimpiade",tone:"academic"},
 {name:"Riset & teknologi",icon:FlaskConical,category:"Riset & Teknologi",note:"Eksperimen & inovasi",tone:"research"},
 {name:"Keagamaan",icon:BookOpen,category:"Keagamaan & Tahfidz",note:"Literasi & nilai",tone:"faith"},
 {name:"Seni & olahraga",icon:Palette,category:"Seni & Olahraga",note:"Kreativitas & bakat",tone:"creative"}
];
export default function HeroVisual({count}:{count:number|null}){
 const reduce=useReducedMotion();
 const [active,setActive]=useState(0);
 const rail=useRef<HTMLDivElement>(null);
 const photo=heroPhotos[active];
 function select(i:number){const next=(i+heroPhotos.length)%heroPhotos.length;setActive(next);const el=rail.current?.children[next] as HTMLElement|undefined;const parent=rail.current;if(el&&parent)parent.scrollTo({left:el.offsetLeft-parent.clientWidth/2+el.clientWidth/2,behavior:reduce?"instant":"smooth"})}
 return <div className="hero-campus">
  <figure className="campus-photo" aria-label="Carousel dokumentasi madrasah">
   <div className="campus-photo-frame">
    <a className="campus-photo-link" href={photo.source} target="_blank" rel="noopener noreferrer" aria-label={"Baca "+photo.title}><div className="hero-parallax-media"><AnimatePresence initial={false}><motion.div key={photo.id} className="hero-carousel-slide" initial={reduce?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduce?0:.3}}><CampusImage photo={photo} sizes="(max-width: 900px) 90vw, (max-width: 1360px) 46vw, 630px" priority={active===0}/></motion.div></AnimatePresence></div><span className="campus-photo-arrow"><ArrowUpRight size={19}/></span></a>
    <button type="button" className="photo-prev photo-control" onClick={()=>select(active-1)} aria-label="Foto sebelumnya"><ChevronLeft size={20}/></button><button type="button" className="photo-next photo-control" onClick={()=>select(active+1)} aria-label="Foto berikutnya"><ChevronRight size={20}/></button><span className="photo-counter" aria-live="polite">{String(active+1).padStart(2,"0")} / {String(heroPhotos.length).padStart(2,"0")}</span>
   </div>
   <figcaption><div><span className="campus-caption-label">DOKUMENTASI MADRASAH</span><strong>{photo.title}</strong></div><a href={photo.source} target="_blank" rel="noopener noreferrer">Sumber: MAN 1 <ArrowUpRight size={12}/></a></figcaption>
   <div className="photo-thumbs" ref={rail} aria-label="Pilih dokumentasi">{heroPhotos.map((p,i)=><button type="button" key={p.id} className="photo-thumb" aria-label={p.title} aria-pressed={active===i} onClick={()=>select(i)}><CampusImage photo={p} sizes="100px"/><span className="thumb-index">{String(i+1).padStart(2,"0")}</span></button>)}</div>
   <div className="photo-indicators" aria-label="Indikator foto">{heroPhotos.map((p,i)=><button type="button" key={p.id} aria-label={"Foto "+(i+1)} aria-current={active===i?"true":undefined} onClick={()=>select(i)}/>)}</div>
  </figure>
  <div className="campus-field-head"><h2>Bidang portofolio</h2><span>{count&&count>0?count+" karya":"4 bidang"}</span></div>
  <div className="campus-fields">{fields.map(({name,icon:Icon,category,note,tone})=><Link className="campus-field" key={name} href={"/portofolio?kategori="+encodeURIComponent(category)}><span className={"campus-field-icon "+tone}><Icon size={22} strokeWidth={1.7}/></span><span className="campus-field-copy"><strong>{name}</strong><small>{note}</small></span><ArrowUpRight className="campus-field-arrow" size={15}/></Link>)}</div>
 </div>
}
