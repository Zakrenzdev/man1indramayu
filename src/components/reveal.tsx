"use client";
import { ScrollReveal } from "./gsap-kit";
import type { ReactNode } from "react";
export default function Reveal({children,className,delay=0}:{children:ReactNode;className?:string;delay?:number}){
 return <ScrollReveal className={className} delay={delay} immediate>{children}</ScrollReveal>;
}
