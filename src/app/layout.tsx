import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import { SmoothScroll,ScrollProgress } from "@/components/motion-kit";
import "./globals.css";
import "./landing-v6.css";
import "./desktop-v7.css";
export const metadata:Metadata={title:{default:"MAN 1 Indramayu — Profil, Informasi & Portofolio Madrasah",template:"%s | MAN 1 Indramayu"},description:"Kenali profil, program, informasi madrasah, serta karya dan prestasi siswa MAN 1 Indramayu.",applicationName:"MAN 1 Indramayu"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body id="top"><SmoothScroll/><ScrollProgress/><a className="skip-link" href="#main">Lewati ke konten</a><Header/><main id="main">{children}</main><Footer/></body></html>}
