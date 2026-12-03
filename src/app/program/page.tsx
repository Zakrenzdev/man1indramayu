import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/sections";
import { CategoryIcon } from "@/components/portfolio";
export const metadata:Metadata={title:"Program"};
export default function Program(){return <section className="shell section interior"><div className="breadcrumb"><Link href="/">Beranda</Link> / Program</div><p className="kicker">PENGEMBANGAN POTENSI</p><h1>Ruang untuk bertumbuh.</h1><p className="intro">Empat bidang pengelompokan karya dalam arsip portofolio. Jelajahi dokumentasi sesuai minat.</p><div className="program-list">{categories.map(c=><Link className="program-row" key={c.name} href={"/portofolio?kategori="+encodeURIComponent(c.name)}><span>{c.code}</span><CategoryIcon category={c.name}/><div><h2>{c.name}</h2><p>{c.description}</p></div><ArrowUpRight size={24}/></Link>)}</div><p className="footnote">Daftar kegiatan resmi dan jadwal program akan ditambahkan setelah informasi madrasah diverifikasi.</p></section>}
