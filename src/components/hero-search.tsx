"use client";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, useTransition, type KeyboardEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Search, Layers3, ChevronDown, Check, X, Award, FlaskConical, BookOpen, Palette, Clock3, Trash2, LoaderCircle, UserRound, FileSearch } from "lucide-react";
import { categories } from "@/lib/sections";
import { archiveHref, cleanHistory, rememberSearch, getSuggestions, highlightParts, quickSearches, searchGroups, HISTORY_KEY, DEBOUNCE_MS, type SearchEntry, type Suggestion } from "@/lib/hero-search";
import type { DataState } from "@/lib/data";

const icons = [Award, FlaskConical, BookOpen, Palette];
const options = [
  {value:"", label:"Semua kategori", description:"Telusuri seluruh bidang portofolio", Icon:Layers3},
  ...categories.map((c,i)=>({value:c.name,label:c.name,description:c.description,Icon:icons[i]}))
];
const groupIcons = { Karya: BookOpen, Prestasi: Award, Siswa: UserRound };
const breakpoint = "(max-width: 760px)";
function subscribeMobile(callback:()=>void) {
  const m = window.matchMedia(breakpoint);
  m.addEventListener("change",callback);
  return ()=>m.removeEventListener("change",callback);
}
function mobileSnapshot(){return window.matchMedia(breakpoint).matches}
function serverSnapshot(){return false}
function readHistory(){
  try{return cleanHistory(JSON.parse(localStorage.getItem(HISTORY_KEY)??"[]"))}catch{return []}
}
function saveHistory(value:string[]){
  try{localStorage.setItem(HISTORY_KEY,JSON.stringify(value))}catch{/* Storage may be disabled; search still works. */}
}
function Highlight({value,query}:{value:string;query:string}){
  return <>{highlightParts(value,query).map((part,i)=>part.match?<mark key={i}>{part.text}</mark>:<span key={i}>{part.text}</span>)}</>;
}

export default function HeroSearch({entries,dataState}:{entries:SearchEntry[];dataState:DataState}){
  const router=useRouter();
  const reduce=useReducedMotion();
  const mobile=useSyncExternalStore(subscribeMobile,mobileSnapshot,serverSnapshot);
  const [query,setQuery]=useState("");
  const [settled,setSettled]=useState("");
  const [category,setCategory]=useState("");
  const [categoryOpen,setCategoryOpen]=useState(false);
  const [panelOpen,setPanelOpen]=useState(false);
  const [active,setActive]=useState(-1);
  const [history,setHistory]=useState<string[]>([]);
  const [pending,startTransition]=useTransition();
  const inputId=useId(),listId=useId(),menuId=useId(),hintId=useId();
  const form=useRef<HTMLFormElement>(null);
  const input=useRef<HTMLInputElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const choices=useRef<Array<HTMLButtonElement|null>>([]);
  const launching=useRef(false);
  const resultList=useRef<HTMLDivElement>(null);
  const selectedIndex=Math.max(0,options.findIndex(o=>o.value===category));
  const selected=options[selectedIndex], SelectedIcon=selected.Icon;
  const waiting=query.trim()!==settled;
  const suggestions=useMemo(()=>getSuggestions(entries,settled,category),[entries,settled,category]);
  const showResults=panelOpen&&!categoryOpen&&query.trim().length>0;
  const showHistory=panelOpen&&!categoryOpen&&!query.trim()&&history.length>0;
  const motionProps={initial:reduce?false:{opacity:0,y:5},animate:{opacity:1,y:0},transition:{duration:reduce?0:.17}};

  useEffect(()=>{
    const timer=window.setTimeout(()=>{setSettled(query.trim());setActive(-1)},DEBOUNCE_MS);
    return ()=>window.clearTimeout(timer);
  },[query]);

  useEffect(()=>{
    function outside(e:PointerEvent){
      if(e.target instanceof Node&&!form.current?.contains(e.target)){setPanelOpen(false);setCategoryOpen(false);setActive(-1)}
    }
    function keyboard(e:globalThis.KeyboardEvent){
      const target=e.target;
      const editable=target instanceof HTMLElement&&(target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if(e.key==="/"&&!editable&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&!e.defaultPrevented&&!document.querySelector("dialog[open]")){
        e.preventDefault();input.current?.focus();
      }
    }
    document.addEventListener("pointerdown",outside);
    document.addEventListener("keydown",keyboard);
    return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",keyboard)};
  },[]);

  useEffect(()=>{
    if(!categoryOpen)return;
    const node=dialog.current;
    if(mobile&&node&&!node.open)node.showModal();
    const frame=requestAnimationFrame(()=>choices.current[selectedIndex]?.focus());
    return()=>{cancelAnimationFrame(frame);if(node?.open)node.close()};
  },[categoryOpen,mobile,selectedIndex]);

  useEffect(()=>{
    if(!showResults||waiting||active<0)return;
    const list=resultList.current, option=document.getElementById(listId+"-"+active);
    if(!list||!option)return;
    const parent=list.getBoundingClientRect(), child=option.getBoundingClientRect();
    if(child.bottom>parent.bottom)list.scrollTop+=child.bottom-parent.bottom;
    if(child.top<parent.top)list.scrollTop-=parent.top-child.top;
  },[active,showResults,waiting,listId]);

  function closeCategory(restore=true){
    if(dialog.current?.open)dialog.current.close();
    setCategoryOpen(false);
    if(restore)trigger.current?.focus();
  }
  function choose(value:string){setCategory(value);setActive(-1);closeCategory()}
  function categoryKeys(e:KeyboardEvent<HTMLButtonElement>,i:number){
    let next=i;
    if(e.key==="ArrowDown")next=(i+1)%options.length;
    else if(e.key==="ArrowUp")next=(i-1+options.length)%options.length;
    else if(e.key==="Home")next=0;
    else if(e.key==="End")next=options.length-1;
    else if(e.key==="Escape"){e.preventDefault();closeCategory();return}
    else return;
    e.preventDefault();choices.current[next]?.focus();
  }
  function openCategory(){
    setPanelOpen(false);setActive(-1);
    if(categoryOpen)closeCategory();else setCategoryOpen(true);
  }
  function updateHistory(value:string[]){
    setHistory(value);saveHistory(value);
  }
  function navigate(href:string,term:string){
    if(pending||launching.current)return;
    launching.current=true;
    if(term.trim())updateHistory(rememberSearch(readHistory(),term));
    setPanelOpen(false);setCategoryOpen(false);setActive(-1);
    startTransition(()=>router.push(href));
    // A navigation to the current URL can complete immediately.
    window.setTimeout(()=>{launching.current=false},500);
  }
  function search(term=query,field=category){
    navigate(archiveHref(term,field),term);
  }
  function selectSuggestion(item:Suggestion){navigate(item.href,query)}
  function inputKeys(e:KeyboardEvent<HTMLInputElement>){
    if(e.nativeEvent.isComposing)return;
    if(e.key==="Escape"){e.preventDefault();setPanelOpen(false);setActive(-1);return}
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      e.preventDefault();setPanelOpen(true);
      if(waiting||!suggestions.length)return;
      setActive(i=>e.key==="ArrowDown"?(i+1)%suggestions.length:i<=0?suggestions.length-1:i-1);
    }
    if(e.key==="Enter"&&showResults&&!waiting&&active>=0&&suggestions[active]){
      e.preventDefault();selectSuggestion(suggestions[active]);
    }
  }
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();search()}
  function quick(term:string){setQuery(term);search(term)}
  function clearQuery(){setQuery("");setSettled("");setActive(-1);setHistory(readHistory());setPanelOpen(true);input.current?.focus()}
  const categoryContent=<>
    <div className="hs-menu-heading"><span id={menuId+"-title"}>Pilih bidang portofolio</span><span>{String(options.length).padStart(2,"0")} PILIHAN</span>{mobile&&<button type="button" className="hs-sheet-close" aria-label="Tutup pilihan bidang" onClick={()=>closeCategory()}><X size={20}/></button>}</div>
    {options.map(({value,label,description,Icon},i)=><button key={value} ref={el=>{choices.current[i]=el}} type="button" className="hs-option" aria-pressed={category===value} onClick={()=>choose(value)} onKeyDown={e=>categoryKeys(e,i)}><span className="hs-option-icon"><Icon size={17} strokeWidth={1.65}/></span><span className="hs-option-copy"><strong>{label}</strong><small>{description}</small></span>{category===value&&<Check size={16} className="hs-option-check" strokeWidth={2}/>}</button>)}
  </>;

  return <div className="hs-search-shell"><form ref={form} className="hero-search-custom hs-enhanced" action="/portofolio" method="get" role="search" aria-label="Cari portofolio madrasah" onSubmit={submit} onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget as Node)){setPanelOpen(false);setActive(-1);if(!mobile)setCategoryOpen(false)}}}>
    <div className="hs-query">
      <span className="hs-search-icon" aria-hidden="true"><Search size={21} strokeWidth={1.7}/></span>
      <div className="hs-query-body"><label htmlFor={inputId}>Kata kunci</label><input ref={input} id={inputId} name="q" role="combobox" aria-autocomplete="list" aria-expanded={showResults} aria-controls={showResults?listId:undefined} aria-activedescendant={showResults&&!waiting&&active>=0&&suggestions[active]?listId+"-"+active:undefined} aria-describedby={hintId} value={query} onChange={e=>{setQuery(e.target.value);setPanelOpen(true);setActive(-1);setCategoryOpen(false)}} onFocus={()=>{setHistory(readHistory());setPanelOpen(true);setCategoryOpen(false)}} onKeyDown={inputKeys} placeholder="Cari karya, prestasi, atau siswa…" maxLength={100} autoComplete="off"/></div>
      {query&&<button className="hs-clear" type="button" aria-label="Hapus kata kunci" onClick={clearQuery}><X size={16}/></button>}
      <kbd className="hs-shortcut" aria-hidden="true">/</kbd>
      <span className="sr-only" id={hintId}>Tekan garis miring untuk fokus. Panah atas atau bawah memilih saran, Enter membuka hasil atau mencari, Escape menutup saran.</span>
    </div>
    <div className="hs-controls">
      <div className="hs-category">
        <input type="hidden" name="kategori" value={category}/>
        <button className="hs-category-trigger" type="button" ref={trigger} aria-expanded={categoryOpen} aria-controls={categoryOpen?menuId:undefined} aria-haspopup={mobile?"dialog":undefined} aria-label={"Kategori: "+selected.label} onClick={openCategory} onKeyDown={e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!categoryOpen)openCategory();else choices.current[selectedIndex]?.focus()}else if(e.key==="Escape"&&categoryOpen){e.preventDefault();closeCategory()}}}>
          <span className="hs-category-icon"><SelectedIcon size={18} strokeWidth={1.65}/></span><span className="hs-category-copy"><small>Bidang</small><strong>{selected.label}</strong></span><ChevronDown className="hs-chevron" size={16} strokeWidth={1.8}/>
        </button>
      </div>
      <button className="hs-submit" type="submit" disabled={pending} aria-busy={pending}><span>Cari portofolio</span><span className="hs-submit-arrow">{pending?<LoaderCircle className="hs-spinner" size={18} aria-label="Memuat"/>:<ArrowRight size={18} strokeWidth={1.8}/>}</span></button>
    </div>

    {categoryOpen&&(mobile?<dialog ref={dialog} id={menuId} className="hs-category-sheet" aria-labelledby={menuId+"-title"} onCancel={e=>{e.preventDefault();closeCategory()}} onClick={e=>{if(e.target===e.currentTarget)closeCategory()}}><motion.div className="hs-dropdown hs-sheet-content" data-lenis-prevent initial={reduce?false:{y:18,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:reduce?0:.2}}>{categoryContent}</motion.div></dialog>:<motion.div id={menuId} className="hs-dropdown hs-category-inline" data-lenis-prevent role="group" aria-labelledby={menuId+"-title"} {...motionProps}>{categoryContent}</motion.div>)}

    {showResults&&<motion.div className="hs-results" {...motionProps}>
      <div className="hs-results-heading"><strong>Saran pencarian</strong><span role="status">{waiting?"Mencari…":suggestions.length+" hasil"}</span></div>
      <div ref={resultList} role="listbox" id={listId} aria-label="Saran pencarian" aria-busy={waiting} data-lenis-prevent className="hs-results-list">
        {!waiting&&searchGroups.map(group=>{
          const items=suggestions.filter(s=>s.group===group);
          const Icon=groupIcons[group];
          return items.length>0&&<div role="group" aria-label={group} key={group}><div className="hs-group-label" aria-hidden="true">{group}</div>{items.map(item=>{
            const i=suggestions.indexOf(item);
            return <div key={item.key} id={listId+"-"+i} role="option" aria-selected={active===i} className="hs-result-option" onMouseDown={e=>e.preventDefault()} onClick={()=>selectSuggestion(item)} onPointerMove={()=>setActive(i)}><span className="hs-result-icon"><Icon size={17}/></span><span className="hs-result-copy"><strong><Highlight value={item.title} query={settled}/></strong><small><Highlight value={item.subtitle} query={settled}/></small></span><ArrowUpRight size={15} aria-hidden="true"/></div>
          })}</div>
        })}
      </div>
      {waiting?<div className="hs-search-status"><LoaderCircle size={18} className="hs-spinner"/> Menyiapkan saran…</div>:suggestions.length===0?<div className="hs-empty"><FileSearch size={23} strokeWidth={1.6}/><strong>{dataState==="ready"?"Belum menemukan hasil yang cocok.":"Arsip belum tersedia."}</strong><p>{dataState==="ready"?"Coba kata kunci lain atau ubah bidang pencarian.":"Saran akan muncul ketika portofolio terpublikasi tersedia. Kamu tetap bisa membuka arsip."}</p><div className="hs-empty-chips">{quickSearches.map(term=><button type="button" key={term} disabled={pending} onClick={()=>quick(term)}>{term}</button>)}</div></div>:null}
    </motion.div>}

    {showHistory&&<motion.div className="hs-history" {...motionProps}><div className="hs-results-heading"><strong>Terakhir dicari</strong><button type="button" className="hs-history-clear" onClick={()=>updateHistory([])}><Trash2 size={13}/> Hapus semua</button></div>{history.map(term=><div className="hs-history-row" key={term}><button type="button" className="hs-history-term" disabled={pending} onClick={()=>quick(term)}><Clock3 size={15}/><span>{term}</span><ArrowUpRight size={14}/></button><button type="button" className="hs-history-remove" aria-label={"Hapus riwayat "+term} onClick={()=>updateHistory(history.filter(v=>v!==term))}><X size={16}/></button></div>)}</motion.div>}

  </form>
    <div className="hs-quick"><span>Pencarian cepat</span><div>{quickSearches.map(term=><button type="button" key={term} disabled={pending} onClick={()=>quick(term)}>{term}</button>)}</div></div>
  </div>
}
