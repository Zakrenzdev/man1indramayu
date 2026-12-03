"use client";
import { useState } from "react";
import { Share2, Check, Copy } from "lucide-react";
export default function Share(){const [status,setStatus]=useState("");async function share(){try{if(navigator.share){await navigator.share({title:document.title,url:window.location.href});setStatus("Tautan dibagikan");return}await navigator.clipboard.writeText(window.location.href);setStatus("Tautan disalin")}catch(e){if(e instanceof Error&&e.name==="AbortError")return;setStatus("Salin URL dari bilah alamat browser.")}}return <div className="share-action"><button className="button secondary-button" onClick={share}>{status==="Tautan disalin"?<Check size={16}/>:status?<Copy size={16}/>:<Share2 size={16}/>} Bagikan portofolio</button><span role="status">{status}</span></div>}
