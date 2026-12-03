import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import Reveal from "@/components/reveal";
import { SplitHeading,CountUp,Magnetic } from "@/components/motion-kit";
import SearchForm from "@/components/search";
import HeroVisual from "@/components/hero-visual";
import Bento,{InView} from "@/components/bento";
import HomeArchive from "@/components/home-archive";
import { CategoryIcon } from "@/components/portfolio";
import { categories } from "@/lib/sections";
import { getPortfolios,getStats } from "@/lib/data";
export const dynamic="force-dynamic";
export default async function Home(){
 const [archive,stats]=await Promise.all([getPortfolios(),getStats()]);
 return <><section className="hero hero-v2"><div className="shell hero-inner"><Reveal><div className="eyebrow"><span className="status-dot"/> PORTOFOLIO MADRASAH <span className="eyebrow-divider"/> MAN 1 INDRAMAYU</div><SplitHeading lines={["Mencetak generasi unggul,","berkarakter & berprestasi."]}/><p className="hero-copy">Ruang digital untuk mendokumentasikan karya, perjalanan belajar, dan prestasi siswa MAN 1 Indramayu.</p></Reveal><Reveal delay={.1}><SearchForm/><div className="hero-points"><span><Check size={15}/> Karya siswa</span><span><Check size={15}/> Arsip prestasi</span><span><Check size={15}/> Data terkurasi</span></div></Reveal><HeroVisual count={archive.state==="ready"?archive.items.length:null}/></div></section>
 <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0,1].map(k=><div className="marquee-group" key={k}>{[...categories.map(c=>c.name),"MAN 1 Indramayu","Karya siswa","Arsip prestasi"].map(t=><span key={t}>{t}<i/></span>)}</div>)}</div></div>
 <section className="category-band"><div className="shell"><div className="band-label">JELAJAHI BIDANG PORTOFOLIO</div><div className="band-grid">{categories.map(c=><Link href={"/portofolio?kategori="+encodeURIComponent(c.name)} key={c.name}><CategoryIcon category={c.name} size={21}/><span>{c.name}</span><ChevronRight size={14}/></Link>)}</div></div></section>
 {stats.length>0&&<section className="stats-section"><div className="shell section"><p className="kicker">MADRASAH DALAM ANGKA</p><div className="stats-grid">{stats.map(s=><div key={s.id}><strong><CountUp value={s.value}/></strong><h3>{s.label}</h3><p>{s.description}</p></div>)}</div></div></section>}
 <section className="shell section"><InView><div className="section-heading"><div><span className="section-pill">Rekam jejak terpilih</span><h2>Portofolio & prestasi siswa.</h2><p>Dokumentasi pencapaian dan proses belajar di luar ruang kelas.</p></div><Link className="button secondary-button" href="/portofolio">Semua portofolio <ArrowRight size={17}/></Link></div></InView><HomeArchive items={archive.items} state={archive.state}/></section>
 <Bento/>
 <section className="shell section cta-wrap"><div className="cta"><div><p className="kicker">MAN 1 INDRAMAYU</p><h2>Kenali madrasah lebih dekat.</h2><p>Temukan ruang pengembangan dan tujuan dokumentasi karya siswa.</p></div><Magnetic><Link className="button light" href="/profil">Profil madrasah <ArrowUpRight size={16}/></Link></Magnetic></div></section></>
}
