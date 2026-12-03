import type { Portfolio } from "./data";

export const quickSearches = ["Olimpiade", "Tahfidz", "Robotik", "Pramuka"] as const;
export const searchGroups = ["Karya", "Prestasi", "Siswa"] as const;
export const HISTORY_KEY = "man1indramayu:search-history:v1";
export const HISTORY_LIMIT = 5;
export const SUGGESTION_LIMIT = 6;
export const DEBOUNCE_MS = 250;

export type SearchEntry = Pick<Portfolio, "id" | "title" | "category" | "level" | "year" | "student_or_team" | "summary">;
export type SearchGroup = typeof searchGroups[number];
export type Suggestion = { key: string; group: SearchGroup; title: string; subtitle: string; href: string; score: number };
const normalize = (s: string) => s.trim().toLocaleLowerCase("id");
const isAchievement = (p: SearchEntry) => p.category === "Prestasi Akademik" || /\b(juara|medali|finalis|penghargaan|olimpiade|kompetisi|lomba|paskibra|prestasi)\b/i.test(p.title);

export function getSuggestions(entries: SearchEntry[], query: string, category: string): Suggestion[] {
  const q = normalize(query);
  if (!q) return [];
  const groups: Record<SearchGroup, Suggestion[]> = { Karya: [], Prestasi: [], Siswa: [] };
  for (const p of entries) {
    if (category && p.category !== category) continue;
    const title = normalize(p.title), student = normalize(p.student_or_team);
    const href = "/portofolio/" + encodeURIComponent(p.id);
    const matchingText = [p.title, p.summary, p.category, p.level].find(s => normalize(s).includes(q));
    if (matchingText) {
      const group = isAchievement(p) ? "Prestasi" : "Karya";
      groups[group].push({
        key: group + ":" + p.id, group, title: p.title,
        subtitle: title.includes(q) ? p.category + " · " + p.year : matchingText,
        href, score: title.startsWith(q) ? 0 : title.includes(q) ? 1 : 3
      });
    }
    if (student.includes(q)) groups.Siswa.push({
      key: "Siswa:" + p.id, group: "Siswa", title: p.student_or_team,
      subtitle: p.title, href, score: student.startsWith(q) ? 0 : 1
    });
  }
  for (const group of searchGroups) groups[group].sort((a,b) => a.score - b.score);
  // Round-robin gives each matching group space, then present results in stable group order.
  const selected: Suggestion[] = [];
  for (let i = 0; selected.length < SUGGESTION_LIMIT; i++) {
    let added = false;
    for (const group of searchGroups) {
      if (groups[group][i] && selected.length < SUGGESTION_LIMIT) {
        selected.push(groups[group][i]); added = true;
      }
    }
    if (!added) break;
  }
  return searchGroups.flatMap(group => selected.filter(s => s.group === group));
}

export function archiveHref(query: string, category: string) {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim().slice(0,100));
  if (category) params.set("kategori", category);
  return "/portofolio" + (params.size ? "?" + params.toString() : "");
}

export function cleanHistory(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.filter((s): s is string => typeof s === "string")
    .map(s => s.trim().slice(0,100))
    .filter(s => {const key = normalize(s);if (!key || seen.has(key)) return false;seen.add(key);return true;})
    .slice(0,HISTORY_LIMIT);
}

export function rememberSearch(history: string[], query: string) {
  return cleanHistory([query,...history]);
}

export function highlightParts(value: string, query: string): {text:string; match:boolean}[] {
  if (!query.trim()) return [{text:value,match:false}];
  const needle = normalize(query), haystack = value.toLocaleLowerCase("id");
  const parts: {text:string;match:boolean}[] = [];
  let start = 0, found = haystack.indexOf(needle);
  while (found !== -1) {
    if (found > start) parts.push({text:value.slice(start,found),match:false});
    parts.push({text:value.slice(found,found+needle.length),match:true});
    start = found+needle.length; found = haystack.indexOf(needle,start);
  }
  if (start < value.length) parts.push({text:value.slice(start),match:false});
  return parts.length ? parts : [{text:value,match:false}];
}
