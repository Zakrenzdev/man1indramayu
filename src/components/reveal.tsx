"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
export default function Reveal({children, className,delay=0}:{children:ReactNode;className?:string;delay?:number}){
 const reduce=useReducedMotion();
 return <motion.div className={className} initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:0.48,delay:reduce?0:delay,ease:[0.22,1,0.36,1]}}>{children}</motion.div>
}
