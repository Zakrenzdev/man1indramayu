"use client";
export default function ErrorPage({reset}:{error:Error&{digest?:string};reset:()=>void}){return <section className="shell section interior"><p className="kicker">TERJADI GANGGUAN</p><h1>Halaman gagal dimuat.</h1><p className="intro">Coba muat ulang halaman.</p><button className="button" onClick={reset}>Coba lagi</button></section>}
