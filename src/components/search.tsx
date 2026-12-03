import { Search, ChevronDown, ArrowRight } from "lucide-react";
import { categories } from "@/lib/sections";
export default function SearchForm({q="",category=""}:{q?:string;category?:string}){
 return <form action="/portofolio" method="get" className="search-form" role="search"><label className="search-field"><Search size={19} strokeWidth={1.6}/><span className="sr-only">Cari karya atau prestasi</span><input name="q" defaultValue={q} placeholder="Cari karya, prestasi, atau siswa…" maxLength={100}/></label><label className="select-field"><span className="sr-only">Kategori</span><select name="kategori" defaultValue={category}><option value="">Semua kategori</option>{categories.map(c=><option key={c.name}>{c.name}</option>)}</select><ChevronDown size={15}/></label><button className="button" type="submit">Cari portofolio <ArrowRight size={16}/></button></form>
}
