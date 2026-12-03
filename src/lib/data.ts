import "server-only";
import { createClient } from "@supabase/supabase-js";

export type Portfolio = { id:string; title:string; category:string; level:string; year:number; student_or_team:string; mentor:string|null; summary:string; description:string; is_featured:boolean };
export type Stat = { id:string; label:string; value:string; description:string|null; sort_order:number };
export type DataState = "ready"|"unconfigured"|"unavailable";
function db(){
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!url || !key || url.includes("YOUR_PROJECT") || key.includes("REPLACE_ME")) return null;
  try{return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>fetch(input,{...init,cache:"no-store"})}})}catch{return null}
}
export async function getPortfolios():Promise<{items:Portfolio[];state:DataState}>{
  const client=db(); if(!client)return {items:[],state:"unconfigured"};
  try{
    const {data,error}=await client.from("portfolios").select("id,title,category,level,year,student_or_team,mentor,summary,description,is_featured").eq("is_published",true).order("year",{ascending:false}).order("created_at",{ascending:false});
    if(error)return {items:[],state:"unavailable"};
    return {items:(data??[]) as Portfolio[],state:"ready"};
  }catch{return {items:[],state:"unavailable"}}
}
export async function getStats():Promise<Stat[]>{
  const client=db(); if(!client)return [];
  try{const {data,error}=await client.from("school_stats").select("id,label,value,description,sort_order").eq("is_published",true).order("sort_order");return error?[]:(data??[]) as Stat[];}catch{return []}
}
export async function getPortfolio(id:string):Promise<{item:Portfolio|null;state:DataState}>{
  const client=db();if(!client)return {item:null,state:"unconfigured"};
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))return {item:null,state:"ready"};
  try{const {data,error}=await client.from("portfolios").select("id,title,category,level,year,student_or_team,mentor,summary,description,is_featured").eq("id",id).eq("is_published",true).maybeSingle();return error?{item:null,state:"unavailable"}:{item:data as Portfolio|null,state:"ready"};}catch{return {item:null,state:"unavailable"}}
}
