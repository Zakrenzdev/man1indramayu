import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Search, SlidersHorizontal, FolderOpen } from "lucide-react";
import Reveal from "@/components/reveal";
import { CountUp } from "@/components/motion-kit";
import HeroSearch from "@/components/hero-search";
import HeroVisual from "@/components/hero-visual";
import Bento from "@/components/bento";
import HomeArchive from "@/components/home-archive";
import { getPortfolios, getStats } from "@/lib/data";

export const dynamic="force-dynamic";

export default async function Home(){
 const [archive,stats]=await Promise.all([getPortfolios(),getStats()]);
 return <>
 <section className="home-hero hero-v5 institutional-hero">
  <div className="shell hero-composition">
   <div className="hero-editorial">
    <Reveal><div className="editorial-label institutional-label"><span className="editorial-dot" aria-hidden="true"/><span>PORTOFOLIO MADRASAH</span><span className="label-rule" aria-hidden="true"/><span>MAN 1 INDRAMAYU</span></div>
    <h1>Mencetak Generasi Unggul, Berkarakter &amp; Berprestasi.</h1>
    <p className="editorial-lead">Etalase resmi rekam jejak akademik, riset ilmiah madrasah, inovasi teknologi siswa, serta capaian kompetisi tingkat provinsi hingga nasional MAN 1 Indramayu.</p></Reveal>
    <Reveal delay={.12}><HeroSearch/><div className="hero-actions"><Link className="button secondary-button" href="/portofolio">Lihat Portofolio <ArrowUpRight size={16}/></Link><Link className="hero-text-link" href="/profil">Profil Madrasah <ArrowRight size={16}/></Link></div></Reveal>
   </div>
   <HeroVisual count={archive.state==="ready"?archive.items.length:null}/>
  </div>
 </section>
 {stats.length>0&&<section className="stats-section"><div className="shell section"><p className="kicker">MADRASAH DALAM ANGKA</p><div className="stats-grid">{stats.map(s=><div key={s.id}><strong><CountUp value={s.value}/></strong><h3>{s.label}</h3><p>{s.description}</p></div>)}</div></div></section>}
 <Bento/>
 <section className="shell section archive-home"><div className="section-heading"><div><p className="kicker"><span className="section-index">02</span> / KOLEKSI DIGITAL</p><h2>Rekam jejak siswa.</h2><p>Karya dan pencapaian yang telah disetujui untuk dipublikasikan.</p></div>{archive.items.length>0&&<Link className="button secondary-button" href="/portofolio">Lihat semua <ArrowRight size={17}/></Link>}</div><HomeArchive items={archive.items} state={archive.state}/></section>
 <section className="shell section archive-guide"><div className="guide-heading"><p className="kicker"><span className="section-index">03</span> / PANDUAN ARSIP</p><h2>Jelajahi sesuai minatmu.</h2></div><div className="guide-grid">{[{Icon:Search,title:"Mulai dari pencarian",copy:"Masukkan judul karya, nama siswa, atau kata kunci.",href:"/portofolio"},{Icon:SlidersHorizontal,title:"Persempit hasil",copy:"Pilih kategori, tingkat prestasi, dan tahun.",href:"/portofolio"},{Icon:FolderOpen,title:"Buka detail karya",copy:"Baca deskripsi dan bagikan tautan portofolio yang tersedia.",href:"/portofolio"}].map(({Icon,title,copy,href},i)=><Link className="guide-item" key={title} href={href}><span className="guide-icon"><Icon size={21}/></span><span className="guide-num">0{i+1}</span><h3>{title}</h3><p>{copy}</p><ArrowUpRight className="guide-arrow" size={17}/></Link>)}</div></section>
 <section className="shell section cta-wrap"><div className="cta editorial-cta"><div className="cta-copy"><p className="kicker">MAN 1 INDRAMAYU / PROFIL</p><h2>Di balik setiap karya,<br/> ada sebuah perjalanan.</h2><p>Kenali madrasah dan ruang pengembangan potensi siswa.</p><Link className="button light" href="/profil">Kenali madrasah <ArrowUpRight size={17}/></Link></div><div className="cta-art" aria-hidden="true"><span/><span/><span/><BookOpen size={100} strokeWidth={.7}/></div></div></section>
 </>
}
