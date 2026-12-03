import Link from "next/link";
import Share from "@/components/share";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPortfolio } from "@/lib/data";
import { CategoryIcon,Empty } from "@/components/portfolio";
export const dynamic="force-dynamic";
export default async function Detail({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const {item,state}=await getPortfolio(id);
 if(!item){if(state==="ready")notFound();return <section className="shell section"><Empty state={state}/></section>}
 return <article className="shell section detail"><Link href="/portofolio" className="text-link"><ArrowLeft size={16}/> Kembali ke portofolio</Link><div className="detail-head"><p className="kicker">{item.category} / {item.level} / {item.year}</p><h1>{item.title}</h1><p className="intro">{item.summary}</p></div><div className="detail-art"><CategoryIcon category={item.category} size={100}/><span>{item.category} / {item.year}</span></div><div className="detail-layout"><div className="prose-copy"><h2>Tentang karya</h2>{item.description.split(/\n+/).map((p,i)=><p key={i}>{p}</p>)}</div><aside className="detail-facts"><h2>Informasi portofolio</h2><dl>{[["Siswa / Tim",item.student_or_team],["Pembina",item.mentor],["Tingkat",item.level],["Tahun",String(item.year)]].filter(([,v])=>v).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></aside></div><Share/></article>
}
