"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Award, BookOpen, FlaskConical, Palette, ArrowUpRight, School } from "lucide-react";
import Link from "next/link";

const photo="https://man1indramayu.sch.id/wp-content/uploads/2024/11/IRMA-MAN-1-IM-raih-prestasi-di-JPI-04-11-2024.jpeg";
const source="https://man1indramayu.sch.id/2024/11/04/irma-man-1-indramayu-raih-prestasi-gemilang-di-lomba-jumpa-pelajar-islam/";
const fields=[
 {name:"Akademik",icon:Award,category:"Prestasi Akademik",note:"Prestasi & olimpiade",tone:"academic"},
 {name:"Riset & teknologi",icon:FlaskConical,category:"Riset & Teknologi",note:"Eksperimen & inovasi",tone:"research"},
 {name:"Keagamaan",icon:BookOpen,category:"Keagamaan & Tahfidz",note:"Literasi & nilai",tone:"faith"},
 {name:"Seni & olahraga",icon:Palette,category:"Seni & Olahraga",note:"Kreativitas & bakat",tone:"creative"}
];
export default function HeroVisual({count}:{count:number|null}){
 const reduce=useReducedMotion();
 const [imageFailed,setImageFailed]=useState(false);
 return <motion.div className="hero-campus" initial={reduce?false:{opacity:0,y:9}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.5}}>
  <figure className="campus-photo">
   <a className="campus-photo-link" href={source} target="_blank" rel="noopener noreferrer" aria-label="Baca dokumentasi prestasi IRMA MAN 1 Indramayu">
    <div className="campus-photo-frame">
     {!imageFailed?<Image src={photo} alt="Dokumentasi siswa dan guru MAN 1 Indramayu bersama piala prestasi Jumpa Pelajar Islam" fill unoptimized sizes="(max-width: 900px) 90vw, 460px" loading="eager" onError={()=>setImageFailed(true)}/>:<div className="campus-photo-fallback"><School size={35} strokeWidth={1.4}/><span>Dokumentasi kegiatan madrasah</span><small>Lihat foto di situs madrasah</small></div>}
     <span className="campus-photo-arrow"><ArrowUpRight size={19}/></span>
    </div>
   </a>
   <figcaption><div><span className="campus-caption-label">DOKUMENTASI MADRASAH</span><strong>Prestasi di Jumpa Pelajar Islam</strong></div><a href={source} target="_blank" rel="noopener noreferrer">Sumber: MAN 1 <ArrowUpRight size={12}/></a></figcaption>
  </figure>
  <div className="campus-field-head"><h2>Bidang portofolio</h2><span>{count&&count>0?count+" karya":"4 bidang"}</span></div>
  <div className="campus-fields">{fields.map(({name,icon:Icon,category,note,tone})=><Link className="campus-field" key={name} href={"/portofolio?kategori="+encodeURIComponent(category)}><span className={"campus-field-icon "+tone}><Icon size={22} strokeWidth={1.7}/></span><span className="campus-field-copy"><strong>{name}</strong><small>{note}</small></span><ArrowUpRight className="campus-field-arrow" size={15}/></Link>)}</div>
 </motion.div>
}
