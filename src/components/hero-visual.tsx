"use client";
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Award, BookOpen, FlaskConical, Palette, ArrowUpRight, Search, LibraryBig, ChevronRight } from "lucide-react";
import Link from "next/link";
const fields=[{name:"Akademik",icon:Award,style:"academic",category:"Prestasi Akademik"},{name:"Riset & teknologi",icon:FlaskConical,style:"research",category:"Riset & Teknologi"},{name:"Keagamaan",icon:BookOpen,style:"faith",category:"Keagamaan & Tahfidz"},{name:"Seni & olahraga",icon:Palette,style:"creative",category:"Seni & Olahraga"}];
export default function HeroVisual({count}:{count:number|null}){
 const reduce=useReducedMotion();
 const mx=useMotionValue(0),my=useMotionValue(0);
 const rx=useSpring(useTransform(my,[-1,1],[6,-6]),{stiffness:120,damping:18});
 const ry=useSpring(useTransform(mx,[-1,1],[-8,8]),{stiffness:120,damping:18});
 return <div className="hero-visual" aria-label="Pratinjau navigasi arsip madrasah" onPointerMove={e=>{if(reduce)return;const r=e.currentTarget.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width*2-1);my.set((e.clientY-r.top)/r.height*2-1)}} onPointerLeave={()=>{mx.set(0);my.set(0)}}>
  <div className="visual-orbit orbit-one" aria-hidden="true"/><div className="visual-orbit orbit-two" aria-hidden="true"/><div className="visual-orbit orbit-three" aria-hidden="true"/>
  <motion.div className="float-card float-left" initial={reduce?false:{opacity:0,x:12,y:15}} animate={{opacity:1,x:0,y:0}} transition={{duration:reduce?0:.7,delay:reduce?0:.18}}><span className="mini-icon academic"><Award size={21}/></span><span><strong>Prestasi siswa</strong><small>Rekam jejak akademik</small></span></motion.div>
  <motion.div className="float-card float-right" initial={reduce?false:{opacity:0,x:-12,y:15}} animate={{opacity:1,x:0,y:0}} transition={{duration:reduce?0:.7,delay:reduce?0:.24}}><span className="mini-icon research"><FlaskConical size={21}/></span><span><strong>Riset & inovasi</strong><small>Ide menjadi karya</small></span></motion.div>
  <motion.div className="visual-window" style={{rotateX:rx,rotateY:ry,transformPerspective:1200}} initial={reduce?false:{opacity:0,y:18,scale:.98}} animate={{opacity:1,y:0,scale:1}} transition={{duration:reduce?0:.7,delay:reduce?0:.1,ease:[.22,1,.36,1]}}>
    <div className="window-top"><span className="window-brand"><LibraryBig size={18}/> Arsip madrasah</span><span className="window-dots"><i/><i/><i/></span></div>
    <div className="window-body"><div className="window-copy"><div><small>KOLEKSI DIGITAL</small><h2>Temukan karya.</h2></div><span className="window-count">{count===null?"—":count}<small>Arsip publik</small></span></div>
    <Link href="/portofolio" className="window-search"><Search size={15}/> <span>Telusuri portofolio</span><ChevronRight size={15}/></Link>
    <div className="window-grid">{fields.map(({name,icon:Icon,style,category})=><Link key={name} href={"/portofolio?kategori="+encodeURIComponent(category)} className="window-tile"><span className={"mini-icon "+style}><Icon size={19}/></span><span>{name}</span><ArrowUpRight size={12}/></Link>)}</div></div>
  </motion.div>
  <span className="visual-caption">ARSIP DIGITAL / MAN 1 INDRAMAYU</span>
 </div>
}
