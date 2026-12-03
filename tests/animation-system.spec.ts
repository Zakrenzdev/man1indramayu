import {test,expect} from "@playwright/test";
test("original search and Award badge survive reduced motion",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/");
 const form=page.locator(".hero-search-custom");
 await expect(form).toBeVisible();
 await expect(form.locator('input[name="q"]')).toBeVisible();
 await expect(form.locator(".hs-submit")).toBeVisible();
 await expect(page.locator(".hero-award-badge svg")).toHaveCount(1);
 await expect(page.locator(".hero-award-badge .status-dot")).toHaveCount(0);
 await expect(page.locator(".hero-editorial h1")).toBeVisible();
 await expect(page.locator(".hero-split-line")).toHaveCount(0);
 await form.locator(".hs-category-trigger").click();
 await expect(form.locator(".hs-dropdown")).toBeVisible();
 await page.keyboard.press("Escape");
 await expect(form.locator(".hs-dropdown")).not.toBeVisible();
});
test("original search still submits keyword via GET",async({page})=>{
 await page.goto("/");
 await page.locator('.hs-query input').fill("riset");
 await page.locator(".hs-submit").click();
 await expect(page).toHaveURL(/\/portofolio\?[^#]*q=riset/);
});

test("landing content remains visible without JavaScript",async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});
 try{
  const page=await context.newPage();
  await page.goto("/");
  await expect(page.locator(".hero-editorial h1")).toBeVisible();
  await expect(page.locator(".hero-editorial h1")).toHaveText("Mencetak Generasi Unggul, Berkarakter & Berprestasi.");
  await expect(page.locator(".hs-submit")).toBeVisible();
  await expect(page.locator(".landing-stat").first()).toBeVisible();
 }finally{await context.close()}
});
