import { defineConfig } from "@playwright/test";
export default defineConfig({
 testDir:"./tests",timeout:90000,workers:1,reporter:"list",
 use:{baseURL:"http://127.0.0.1:3100",browserName:"chromium",reducedMotion:"reduce",screenshot:"only-on-failure"},
 webServer:{command:"npm run start -- --hostname 127.0.0.1 --port 3100",url:"http://127.0.0.1:3100",timeout:120000,reuseExistingServer:false,env:{NEXT_PUBLIC_SUPABASE_URL:"",NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:"",NEXT_PUBLIC_SUPABASE_ANON_KEY:""}}
});
