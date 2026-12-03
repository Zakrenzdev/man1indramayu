import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import "./ui-v2.css";
export const metadata:Metadata={title:{default:"MAN 1 Indramayu — Portofolio Madrasah",template:"%s | MAN 1 Indramayu"},description:"Jelajahi dokumentasi karya dan prestasi siswa MAN 1 Indramayu.",applicationName:"Portofolio MAN 1 Indramayu"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body><a className="skip-link" href="#main">Lewati ke konten</a><Header/><main id="main">{children}</main><Footer/></body></html>}
