"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowRight, FolderOpen, Search } from "lucide-react";
import { PortfolioCard, Empty } from "./portfolio";
import { categories } from "@/lib/sections";
import type { Portfolio,DataState } from "@/lib/data";
export default function HomeArchive({items,state}:{items:Portfolio[];state:DataState}){
 const [category,setCategory]=useState("");const reduce=useReducedMotion();
 const featured=items.filter(p=>p.is_featured);
 const visible=(category?items.filter(p=>p.category===category):featured.length?featured:items).slice(0,6);
 if(!items.length)return <div className="archive-placeholder"><div className="archive-placeholder-icon"><FolderOpen size={31} strokeWidth={1.45}/></div><div><h3>{state==="unavailable"?"Arsip sementara tidak tersedia":state==="unconfigured"?"Arsip sedang disiapkan":"Koleksi sedang disiapkan"}</h3><p>{state==="unavailable"?"Coba kembali atau muat ulang halaman.":"Karya siswa akan ditampilkan setelah proses verifikasi dan publikasi."}</p></div><Link className="button secondary-button" href="/portofolio"><Search size={16}/> Buka arsip <ArrowRight size={15}/></Link></div>;
 return <><div className="filters category-tabs home-tabs">{["",...categories.map(c=>c.name)].map(c=><button key={c} className={c===category?"filter active":"filter"} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c||"Semua bidang"}</button>)}</div>{visible.length?<div className="portfolio-grid">{visible.map((p,i)=><motion.div className="pc-wrap" key={p.id} initial={reduce?false:{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:reduce?0:.4,delay:reduce?0:(i%3)*.06}}><PortfolioCard item={p}/></motion.div>)}</div>:<Empty state={state} filtered={Boolean(category)}/>}</>
}
