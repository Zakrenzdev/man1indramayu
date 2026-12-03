import type { NextConfig } from "next";
const config: NextConfig = { poweredByHeader: false, images:{remotePatterns:[{protocol:"https",hostname:"man1indramayu.sch.id",pathname:"/wp-content/uploads/**"}],formats:["image/webp"]} };
export default config;
