"use client";
import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import type { CampusPhoto } from "@/lib/campus-content";
export default function CampusImage({photo,sizes,priority=false}:{photo:CampusPhoto;sizes:string;priority?:boolean}){
 const [failed,setFailed]=useState(false);
 return failed?<span className="campus-image-fallback"><ImageOff size={22}/><span>Foto belum tersedia</span></span>:<Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={priority} loading={priority?undefined:"lazy"} onError={()=>setFailed(true)}/>;
}
