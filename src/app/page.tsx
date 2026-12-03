import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import Reveal from "@/components/reveal";
import SearchForm from "@/components/search";
import { CategoryIcon, PortfolioCard, Empty } from "@/components/portfolio";
import { categories } from "@/lib/sections";
import { getPortfolios,getStats } from "@/lib/data";
export const dynamic="force-dynamic";
export default async function Home(){
 const [archive,stats]=await Promise.all([getPortfolios(),getStats()]);
 const featured=archive.items.filter(p=>p.is_featured).slice(0,3);const items=featured.length?featured:archive.items.slice(0,3);
 return <><section className="hero"><div className="shell hero-inner"><Reveal><div className="eyebrow"><span className="status-dot"/> RUANG KARYA & PRESTASI MADRASAH</div><h1>Berawal dari belajar.<br/> <span>Bertumbuh lewat karya.</span></h1><p className="hero-copy">Jelajahi perjalanan, inovasi, dan pencapaian siswa MAN 1 Indramayu. Satu ruang untuk mendokumentasikan potensi yang terus berkembang.</p></Reveal><Reveal delay={0.1}><SearchForm/><div className="hero-points"><span><Check size={15}/> Karya siswa</span><span><Check size={15}/> Prestasi madrasah</span><span><Check size={15}/> Dokumentasi terkurasi</span></div></Reveal></div><div className="hero-index" aria-hidden="true">01 / RUANG KARYA</div></section>
 <section className="category-band"><div className="shell"><div className="band-label">JELAJAHI BIDANG PENGEMBANGAN</div><div className="band-grid">{categories.map(c=><Link href={"/portofolio?kategori="+encodeURIComponent(c.name)} key={c.name}><CategoryIcon category={c.name} size={20}/><span>{c.name}</span><ChevronRight size={14}/></Link>)}</div></div></section>
 <section className="shell section"><div className="section-heading"><div><p className="kicker">01 / ARSIP MADRASAH</p><h2>Karya & prestasi.</h2><p>Dokumentasi pencapaian dan proses belajar di luar ruang kelas.</p></div><Link className="text-link" href="/portofolio">Semua portofolio <ArrowRight size={17}/></Link></div>{items.length?<div className="portfolio-grid">{items.map(p=><PortfolioCard item={p} key={p.id}/>)}</div>:<Empty state={archive.state}/>}</section>
 {stats.length>0&&<section className="stats-section"><div className="shell section"><p className="kicker">02 / MADRASAH DALAM ANGKA</p><div className="stats-grid">{stats.map(s=><div key={s.id}><strong>{s.value}</strong><h3>{s.label}</h3><p>{s.description}</p></div>)}</div></div></section>}
 <section className="shell section last-section"><div className="section-heading"><div><p className="kicker">BIDANG PENGEMBANGAN</p><h2>Potensi yang beragam.</h2><p>Setiap karya memiliki ruangnya sendiri.</p></div><Link className="text-link" href="/program">Jelajahi bidang <ArrowRight size={17}/></Link></div><div className="category-grid">{categories.map(c=><Link className="category-tile" key={c.name} href={"/portofolio?kategori="+encodeURIComponent(c.name)}><span className="tile-index">{c.code}</span><CategoryIcon category={c.name}/><h3>{c.name}</h3><p>{c.description}</p><ArrowUpRight className="tile-arrow" size={19}/></Link>)}</div></section>
 <section className="shell cta-wrap"><div className="cta"><div><p className="kicker">MAN 1 INDRAMAYU</p><h2>Kenali madrasah lebih dekat.</h2><p>Temukan ruang pengembangan dan tujuan dokumentasi karya siswa.</p></div><Link className="button light" href="/profil">Profil madrasah <ArrowUpRight size={16}/></Link></div></section></>
}
