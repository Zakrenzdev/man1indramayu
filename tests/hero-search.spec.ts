import {test,expect} from "@playwright/test";
import {getSuggestions, highlightParts, cleanHistory, rememberSearch, archiveHref, type SearchEntry} from "../src/lib/hero-search";

const fixture:SearchEntry[]=[
 {id:"a",title:"Robotik Olimpiade",category:"Riset & Teknologi",level:"Nasional",year:2026,student_or_team:"Siswa A",summary:"Robotik dan pemrograman"},
 {id:"b",title:"Juara Robotik",category:"Prestasi Akademik",level:"Nasional",year:2026,student_or_team:"Siswa B",summary:"Kompetisi robotik"},
 {id:"c",title:"Karya sensor",category:"Riset & Teknologi",level:"Sekolah",year:2025,student_or_team:"Tim Robotik",summary:"Sensor air"},
 ...Array.from({length:8},(_,i)=>({id:"d"+i,title:"Karya Robotik "+i,category:"Riset & Teknologi",level:"Sekolah",year:2025,student_or_team:"Tim "+i,summary:"Proyek"}))
];
test("search grouping, filtering, limit, highlight and history",()=>{
 const result=getSuggestions(fixture,"robotik","");
 expect(result).toHaveLength(6);
 expect(new Set(result.map(r=>r.group))).toEqual(new Set(["Karya","Prestasi","Siswa"]));
 expect(result.every(r=>r.href.startsWith("/portofolio/"))).toBeTruthy();
 expect(getSuggestions(fixture,"robotik","Prestasi Akademik").map(r=>r.href)).toEqual(["/portofolio/b"]);
 expect(getSuggestions(fixture,"xyz","")).toEqual([]);
 expect(highlightParts("Robotik & robotik","robotik").filter(p=>p.match)).toHaveLength(2);
 expect(cleanHistory(["Robotik","robotik","",5,"Tahfidz"])).toEqual(["Robotik","Tahfidz"]);
 expect(rememberSearch(["1","2","3","4","5"],"6")).toEqual(["6","1","2","3","4"]);
 expect(archiveHref("Riset & robotik","Riset & Teknologi")).toBe("/portofolio?q=Riset+%26+robotik&kategori=Riset+%26+Teknologi");
});
for(const width of [360,390,430,1440])test("hero search keyboard, category, history and quick search at "+width,async({page})=>{
 await page.setViewportSize({width,height:844});
 await page.route("**/_next/image?**",r=>r.fulfill({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="640" height="400" fill="#e4e4e7"/></svg>'}));
 await page.addInitScript(()=>{localStorage.setItem("man1indramayu:search-history:v1",JSON.stringify(["Tahfidz","Robotik"]))});
 await page.goto("/");
 const input=page.getByRole("combobox",{name:"Kata kunci"});
 await expect(page.locator(".hero-award-badge")).toHaveText("Etalase karya & prestasi siswa");
 await page.keyboard.press("/");
 await expect(input).toBeFocused();
 await expect(page.locator(".hs-history")).toBeVisible();
 await page.getByRole("button",{name:"Hapus riwayat Tahfidz"}).click();
 await expect(page.locator(".hs-history-row")).toHaveCount(1);
 await input.fill("tidak-ada-hasil");
 await expect(page.locator(".hs-empty")).toBeVisible();
 await expect(input).toHaveAttribute("aria-expanded","true");
 await page.keyboard.press("Escape");
 await expect(page.locator(".hs-results")).toHaveCount(0);
 await page.getByRole("button",{name:"Hapus kata kunci"}).click();
 await expect(input).toHaveValue("");
 await page.locator(".hs-category-trigger").click();
 await expect(page.locator(".hs-dropdown")).toBeVisible();
 if(width<=760)await expect(page.locator(".hs-category-sheet")).toBeVisible();
 await page.locator(".hs-option").filter({hasText:"Keagamaan & Tahfidz"}).click();
 await expect(page.locator(".hs-category-trigger")).toContainText("Keagamaan & Tahfidz");
 await expect(page.locator(".hs-dropdown")).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 await page.locator(".hs-quick").getByRole("button",{name:"Tahfidz",exact:true}).click();
 await expect(page).toHaveURL(/\/portofolio\?q=Tahfidz&kategori=/);
});
