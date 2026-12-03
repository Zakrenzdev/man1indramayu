import Link from "next/link";
import type { Metadata } from "next";
import Bento from "@/components/bento";
export const metadata:Metadata={title:"Program"};
export default function Program(){return <><section className="page-hero"><div className="shell"><div className="breadcrumb"><Link href="/">Beranda</Link> / Program</div><span className="section-pill">Pengembangan potensi</span><h1>Ruang untuk bertumbuh.</h1><p className="intro">Empat bidang pengelompokan karya dalam arsip portofolio. Jelajahi dokumentasi sesuai minat.</p></div></section><Bento/><section className="shell section program-note"><p className="footnote">Daftar kegiatan resmi dan jadwal program akan ditambahkan setelah informasi madrasah diverifikasi.</p></section></>}
