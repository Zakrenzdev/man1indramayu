"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, BookOpen } from "lucide-react";
import { useState } from "react";
const nav=[["Beranda","/"],["Portofolio","/portofolio"],["Program","/program"],["Profil Madrasah","/profil"]];
export function Brand(){return <Link className="brand" href="/" aria-label="MAN 1 Indramayu, beranda"><span className="brand-mark"><BookOpen size={21} strokeWidth={1.7}/></span><span><strong>MAN 1 Indramayu</strong><small>PORTOFOLIO MADRASAH</small></span></Link>}
export default function Header(){
 const pathname=usePathname();const [open,setOpen]=useState(false);
 return <><div className="utility"><div className="shell utility-inner"><span>Madrasah Aliyah Negeri 1 Indramayu</span><span>Indramayu, Jawa Barat · Indonesia</span></div></div>
 <header className="header"><div className="shell header-inner"><Brand/><nav aria-label="Navigasi utama" className={open?"nav open":"nav"}>{nav.map(([name,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={(href==="/"?pathname==="/":pathname.startsWith(href))?"page":undefined}>{name}</Link>)}<Link href="/portofolio" className="mobile-action" onClick={()=>setOpen(false)}>Jelajahi karya <ArrowUpRight size={15}/></Link></nav><Link className="button header-action" href="/portofolio">Jelajahi karya <ArrowUpRight size={15}/></Link><button type="button" className="menu" aria-label={open?"Tutup menu":"Buka menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header></>
}
