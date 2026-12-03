"use client";
import { motion,useReducedMotion } from "motion/react";
import { animation } from "@/lib/animation-config";
export default function Template({children}:{children:React.ReactNode}){
 const reduce=useReducedMotion();
 return <motion.div initial={false} animate={reduce?{opacity:1,y:0}:{opacity:[.88,1],y:[4,0]}} transition={{duration:reduce?0:.28,ease:animation.motionEase}}>{children}</motion.div>;
}
