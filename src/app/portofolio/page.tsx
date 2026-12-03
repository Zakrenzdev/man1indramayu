import type { Metadata } from "next";
import Link from "next/link";
import { getPortfolios } from "@/lib/data";
import ArchiveBrowser from "@/components/archive-browser";
export const metadata:Metadata={title:"Portofolio & Prestasi"};
export const dynamic="force-dynamic";
type Params={q?:string|string[];kategori?:string|string[];cat?:string|string[];tahun?:string|string[];tingkat?:string|string[];level?:string|string[]};
const one=(v:string|string[]|undefined)=>Array.isArray(v)?v[0]??"":v??"";
export default async function Archive({searchParams}:{searchParams:Promise<Params>}){
 const [params,data]=await Promise.all([searchParams,getPortfolios()]);const initial={q:one(params.q).trim().slice(0,100),category:one(params.kategori??params.cat),year:one(params.tahun),level:one(params.tingkat??params.level)};
 return <><section className="page-hero"><div className="shell"><div className="breadcrumb"><Link href="/">Beranda</Link> / Portofolio</div><span className="section-pill">Arsip digital madrasah</span><h1>Portofolio & prestasi.</h1><p className="intro">Temukan karya, pencapaian, dan dokumentasi siswa berdasarkan bidang, tingkat, dan tahun.</p></div></section><section className="shell section archive archive-page"><ArchiveBrowser key={JSON.stringify(initial)} initial={initial} items={data.items} state={data.state}/></section></>
}
