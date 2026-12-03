import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/header";
import Footer from "@/components/footer";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import { MotionPreferences,SmoothScroll,ScrollProgress } from "@/components/motion-kit";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./landing.css";
import "./desktop.css";
import "./animations.css";
const desktopInter=localFont({src:"../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",variable:"--desktop-inter-font",weight:"100 900",display:"swap",adjustFontFallback:"Arial",preload:true});
const desktopJakarta=localFont({src:"../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",variable:"--desktop-jakarta-font",weight:"200 800",display:"swap",adjustFontFallback:"Arial",preload:true});
export const metadata:Metadata={title:{default:"MAN 1 Indramayu — Profil, Informasi & Portofolio Madrasah",template:"%s | MAN 1 Indramayu"},description:"Kenali profil, program, informasi madrasah, serta karya dan prestasi siswa MAN 1 Indramayu.",applicationName:"MAN 1 Indramayu"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id" className={desktopInter.variable+" "+desktopJakarta.variable}><body id="top"><MotionPreferences><SmoothScroll/><ScrollProgress/><a className="skip-link" href="#main">Lewati ke konten</a><Header/><main id="main">{children}</main><Footer/></MotionPreferences></body></html>}
