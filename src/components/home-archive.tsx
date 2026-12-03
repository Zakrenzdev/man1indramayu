"use client";
import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioCard,Empty } from "./portfolio";
import { categories } from "@/lib/sections";
import type { Portfolio,DataState } from "@/lib/data";
export default function HomeArchive({items,state}:{items:Portfolio[];state:DataState}){const [category,setCategory]=useState("");const featured=items.filter(p=>p.is_featured);const visible=(category?items.filter(p=>p.category===category):featured.length?featured:items).slice(0,6);return <><div className="filters category-tabs home-tabs">{["",...categories.map(c=>c.name)].map(c=><button key={c} className={c===category?"filter active":"filter"} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c||"Semua bidang"}</button>)}</div>{visible.length?<div className="portfolio-grid">{visible.map((p,i)=><motion.div className="pc-wrap" key={p.id} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.6,delay:(i%3)*.08,ease:[.22,1,.36,1]}}><PortfolioCard item={p}/></motion.div>)}</div>:<Empty state={state} filtered={Boolean(category)&&state==="ready"&&items.length>0}/>}<div className="load-more"><Link className="button secondary-button" href={category?"/portofolio?kategori="+encodeURIComponent(category):"/portofolio"}>Lihat semua arsip <ArrowRight size={16}/></Link></div></>}
