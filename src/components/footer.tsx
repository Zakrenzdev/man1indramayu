import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./header";
export default function Footer(){return <footer className="footer"><div className="shell"><div className="footer-main"><div><Brand/><p>Ruang dokumentasi karya, prestasi, dan pengembangan potensi siswa madrasah.</p></div><div><h3>Jelajahi</h3><Link href="/">Beranda</Link><Link href="/portofolio">Portofolio</Link><Link href="/program">Program</Link></div><div><h3>Madrasah</h3><Link href="/profil">Profil madrasah <ArrowUpRight size={13}/></Link><span>Indramayu, Jawa Barat</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} MAN 1 Indramayu</span><span>Arsip digital · Portofolio madrasah</span></div></div></footer>}
