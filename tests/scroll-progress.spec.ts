import { test,expect,type Page } from "@playwright/test";

async function checkProgress(page:Page,fraction:number){
 await page.evaluate(value=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  window.scrollTo({top:max*value,behavior:"instant"});
 },fraction);
 await expect.poll(async()=>page.locator(".scroll-progress").evaluate(el=>{
  const matrix=new DOMMatrixReadOnly(getComputedStyle(el).transform);
  return matrix.a;
 })).toBeCloseTo(fraction,2);
}

for(const reducedMotion of ["no-preference","reduce"] as const){
 test("viewport scroll progress is exact ("+reducedMotion+")",async({page})=>{
  await page.emulateMedia({reducedMotion});
  await page.setViewportSize({width:390,height:844});
  await page.route("**/_next/image?**",route=>route.fulfill({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="640" height="400" fill="#e4e4e7"/></svg>'}));
  await page.goto("/",{waitUntil:"load"});
  await page.evaluate(()=>document.fonts.ready);
  const bar=page.locator(".scroll-progress");
  await expect(bar).toHaveCount(1);
  await expect(bar).toHaveCSS("position","fixed");
  await expect(bar).toHaveCSS("top","0px");
  await expect(bar).toHaveCSS("height","3px");
  await expect(bar).toHaveCSS("pointer-events","none");
  expect(await bar.evaluate(el=>el.parentElement===document.body&&!el.closest("header"))).toBe(true);
  await checkProgress(page,0);
  await checkProgress(page,.5);
  await checkProgress(page,1);

  // Simulate a late image with intrinsic dimensions that expands the document.
  await page.route("**/progress-test-image.svg",route=>route.fulfill({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="300" height="650"><rect width="300" height="650"/></svg>'}));
  const oldHeight=await page.evaluate(()=>document.documentElement.scrollHeight);
  await page.evaluate(async()=>{
   const image=document.createElement("img");
   image.style.cssText="display:block;width:300px;height:auto";
   const ready=new Promise<void>((resolve,reject)=>{image.onload=()=>resolve();image.onerror=()=>reject(new Error("Image failed to load"))});
   document.querySelector("footer")?.appendChild(image);
   image.src="/progress-test-image.svg";
   await ready;
  });
  expect(await page.evaluate(()=>document.documentElement.scrollHeight)).toBeGreaterThan(oldHeight);
  await checkProgress(page,.5);
  await checkProgress(page,1);

  // Portrait to landscape, then back to top.
  await page.setViewportSize({width:844,height:390});
  await checkProgress(page,.5);
  await checkProgress(page,1);
  await checkProgress(page,0);
 });
}
