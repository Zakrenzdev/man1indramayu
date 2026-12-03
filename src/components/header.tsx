"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, GraduationCap } from "lucide-react";
import { useState } from "react";
const nav=[["Beranda","/"],["Portofolio & Prestasi","/portofolio"],["Program","/program"],["Profil Madrasah","/profil"]];
export function Brand(){return <Link className="brand" href="/" aria-label="MAN 1 Indramayu, beranda"><span className="brand-mark"><GraduationCap size={22} strokeWidth={1.65}/></span><span><strong>MAN 1 Indramayu</strong><small>PORTOFOLIO MADRASAH</small></span></Link>}
export default function Header(){
 const pathname=usePathname();const [open,setOpen]=useState(false);
 return <><div className="utility"><div className="shell utility-inner"><span><strong>Portofolio Madrasah</strong><span className="utility-sep">·</span> Madrasah Aliyah Negeri 1 Indramayu</span><span>Indramayu, Jawa Barat · Indonesia</span></div></div>
 <header className="header"><div className="shell header-inner"><Brand/><nav id="main-nav" aria-label="Navigasi utama" className={open?"nav open":"nav"}>{nav.map(([name,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={(href==="/"?pathname==="/":pathname.startsWith(href))?"page":undefined}>{name}</Link>)}<Link href="/portofolio" className="mobile-action" onClick={()=>setOpen(false)}>Eksplorasi karya <ArrowUpRight size={15}/></Link></nav><Link className="button header-action" href="/portofolio">Eksplorasi karya <ArrowUpRight size={15}/></Link><button type="button" className="menu" aria-controls="main-nav" aria-label={open?"Tutup menu":"Buka menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header></>
}
