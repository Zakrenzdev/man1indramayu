import type { Metadata } from "next";
import Link from "next/link";
import { getPortfolios } from "@/lib/data";
import { categories } from "@/lib/sections";
import SearchForm from "@/components/search";
import { Empty,PortfolioCard } from "@/components/portfolio";
export const metadata:Metadata={title:"Portofolio"};
export const dynamic="force-dynamic";
type Params={q?:string|string[];kategori?:string|string[];tahun?:string|string[]};
const one=(v:string|string[]|undefined)=>Array.isArray(v)?v[0]??"":v??"";
export default async function Archive({searchParams}:{searchParams:Promise<Params>}){
 const [params,data]=await Promise.all([searchParams,getPortfolios()]);
 const q=one(params.q).trim().slice(0,100);const category=one(params.kategori);const year=one(params.tahun);
 const items=data.items.filter(p=>(!category||p.category===category)&&(!year||String(p.year)===year)&&(!q||[p.title,p.summary,p.student_or_team,p.category,p.level].join(" ").toLocaleLowerCase("id").includes(q.toLocaleLowerCase("id"))));
 const url=(cat:string,y=year)=>{const s=new URLSearchParams();if(q)s.set("q",q);if(cat)s.set("kategori",cat);if(y)s.set("tahun",y);return "/portofolio"+(s.size?"?"+s:"")};
 const years=[...new Set(data.items.map(p=>p.year))].sort((a,b)=>b-a);
 return <section className="shell section archive"><div className="breadcrumb"><Link href="/">Beranda</Link> / Portofolio</div><p className="kicker">ARSIP DIGITAL</p><h1>Portofolio madrasah.</h1><p className="intro">Temukan karya, pencapaian, dan dokumentasi siswa berdasarkan bidang dan tahun.</p><SearchForm q={q} category={category}/><div className="filters" aria-label="Filter kategori">{["",...categories.map(c=>c.name)].map(c=><Link key={c} className={c===category?"filter active":"filter"} href={url(c)}>{c||"Semua karya"}</Link>)}</div>{years.length>0&&<div className="filters" aria-label="Filter tahun">{["",...years.map(String)].map(y=><Link key={y} className={y===year?"filter active":"filter"} href={url(category,y)}>{y||"Semua tahun"}</Link>)}</div>}<div className="results-line"><span>{items.length} portofolio {q&&"untuk “"+q+"”"}</span>{(q||category||year)&&<Link href="/portofolio">Reset filter</Link>}</div>{items.length?<div className="portfolio-grid">{items.map(p=><PortfolioCard key={p.id} item={p}/>)}</div>:<Empty state={data.state} filtered={Boolean(q||category||year)&&data.state==="ready"}/>}</section>
}
