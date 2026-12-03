"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowRight, GraduationCap, House, LibraryBig, Layers3, School, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from "motion/react";
import { Magnetic, ScrollProgress } from "./motion-kit";
import { animation } from "@/lib/animation-config";

const nav=[
 {name:"Beranda",href:"/",description:"Halaman utama madrasah",icon:House},
 {name:"Portofolio & Prestasi",href:"/portofolio",description:"Arsip karya dan pencapaian siswa",icon:LibraryBig},
 {name:"Program",href:"/program",description:"Bidang pengembangan potensi",icon:Layers3},
 {name:"Profil Madrasah",href:"/profil",description:"Mengenal MAN 1 Indramayu",icon:School}
];
export function Brand({mobileDetail=false}:{mobileDetail?:boolean}){
 return <Link className="brand" href="/" aria-label="MAN 1 Indramayu, beranda"><span className="brand-mark"><GraduationCap size={22} strokeWidth={1.65}/></span><span className="brand-copy"><span className="brand-title"><strong>MAN 1 Indramayu</strong>{mobileDetail&&<span className="brand-mobile-tag">AKREDITASI A</span>}</span><small>{mobileDetail?"Kementerian Agama Kab. Indramayu":"PORTOFOLIO MADRASAH"}</small></span></Link>
}
export default function Header(){
 const pathname=usePathname();
 const [open,setOpen]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 const reduce=useReducedMotion();
 const buttonRef=useRef<HTMLButtonElement>(null);
 const {scrollY}=useScroll();
 useMotionValueEvent(scrollY,"change",v=>setScrolled(v>24));
 const active=(href:string)=>href==="/"?pathname==="/":pathname.startsWith(href);
 useEffect(()=>{
   if(!open)return;
   function escape(e:KeyboardEvent){if(e.key==="Escape"){setOpen(false);buttonRef.current?.focus()}}
   const media=window.matchMedia("(min-width: 761px)");
   function resize(){if(media.matches)setOpen(false)}
   window.addEventListener("keydown",escape);
   media.addEventListener("change",resize);
   return()=>{window.removeEventListener("keydown",escape);media.removeEventListener("change",resize)};
 },[open]);
 return <>
 <div className="utility"><div className="shell utility-inner">
  <span className="utility-identity"><strong>Portofolio Madrasah</strong><span className="utility-sep">·</span><span className="utility-school">Madrasah Aliyah Negeri 1 Indramayu</span></span>
  <span className="utility-location"><span className="utility-city">Indramayu, Jawa Barat</span><span className="utility-location-sep"> · </span><span className="utility-country">Indonesia</span></span>
 </div></div>
 <header className={scrolled?"header scrolled":"header"}>
  <motion.div className="shell header-inner" initial={false} animate={{scale:scrolled&&!reduce?0.985:1}} transition={animation.spring}>
   <div className="header-brand" onClick={()=>setOpen(false)}><Brand mobileDetail/></div>
   <nav id="main-nav" aria-label="Navigasi utama" className="nav">{nav.map(({name,href})=><Link key={href} href={href} aria-current={active(href)?"page":undefined}>{active(href)&&<motion.span layoutId="nav-pill" className="nav-pill" transition={{type:"spring",stiffness:380,damping:32}}/>}<span className="nav-label">{name}</span></Link>)}</nav>
   <div className="header-cta-wrap"><Magnetic><Link className="button header-action" href="/portofolio">Eksplorasi karya <ArrowUpRight size={15}/></Link></Magnetic></div>
   <button ref={buttonRef} type="button" className="menu mobile-menu-trigger" aria-controls="mobile-navigation" aria-label={open?"Tutup menu navigasi":"Buka menu navigasi"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>
    <span className="menu-glyph" aria-hidden="true"><i/><i/><i/></span>
   </button>
  </motion.div>
  <ScrollProgress/>
  <AnimatePresence initial={false}>{open&&<motion.div className="mobile-menu-layer" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduce?0:.18}}>
   <button className="mobile-menu-scrim" tabIndex={-1} aria-label="Tutup menu" onClick={()=>{setOpen(false);buttonRef.current?.focus()}}/>
   <motion.nav id="mobile-navigation" aria-label="Navigasi perangkat seluler" className="mobile-menu-panel" initial={reduce?false:{opacity:0,y:-9,scale:.985}} animate={{opacity:1,y:0,scale:1}} exit={reduce?{opacity:0}:{opacity:0,y:-7,scale:.985}} transition={{duration:reduce?0:.24,ease:[.22,1,.36,1]}}>
    <div className="mobile-menu-heading"><span>Jelajahi madrasah</span><span>MENU / 04</span></div>
    <div className="mobile-menu-links">{nav.map(({name,href,description,icon:Icon})=><Link className="mobile-menu-link" key={href} href={href} aria-current={active(href)?"page":undefined} onClick={()=>setOpen(false)}><span className="mobile-link-icon"><Icon size={19} strokeWidth={1.65}/></span><span className="mobile-link-copy"><strong>{name}</strong><small>{description}</small></span><span className="mobile-link-end">{active(href)?<span className="mobile-active-dot" aria-label="Halaman aktif"/>:<ArrowUpRight size={15} strokeWidth={1.6}/>}</span></Link>)}</div>
    <div className="mobile-menu-bottom"><Link href="/portofolio" className="mobile-menu-cta" onClick={()=>setOpen(false)}>Eksplorasi karya <ArrowRight size={17}/></Link><div className="mobile-menu-location"><MapPin size={13} strokeWidth={1.7}/> Indramayu, Jawa Barat <span>·</span> Indonesia</div></div>
   </motion.nav>
  </motion.div>}</AnimatePresence>
 </header>
 </>
}
