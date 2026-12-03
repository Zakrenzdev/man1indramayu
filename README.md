# MAN 1 Indramayu — Portofolio Madrasah

Portal dokumentasi dengan Next.js App Router, React 19, TypeScript, Tailwind CSS 4, Motion, Lucide dan Supabase. Desain monokrom editorial, aksen hijau, responsif, dan navigasi multi-halaman.

## Instalasi lokal

Node.js 20.9 atau lebih baru (disarankan LTS yang masih didukung).
```sh
npm install
cp .env.example .env.local
npm run dev
```
Buka http://localhost:3000. Tanpa konfigurasi database, situs tetap tampil dengan empty state; tidak ada data palsu.

## Supabase

1. Buka SQL Editor project Supabase.
2. Salin dan jalankan `supabase/migrations/001_portfolio.sql`. Migration kompatibel dengan dua tabel dari rancangan sebelumnya, mempertahankan data lama dan menambahkan status publikasi. Kebijakan baca publik lama yang bernama sama dengan rancangan sebelumnya diganti.
3. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` pada .env.local. Legacy anon key didukung lewat NEXT_PUBLIC_SUPABASE_ANON_KEY. Jangan gunakan secret/service_role key.
4. Tambahkan data terverifikasi lewat Table Editor. Centang is_published untuk data yang boleh tampil. Jangan publikasikan nama siswa tanpa persetujuan yang diperlukan. is_featured memilih karya unggulan. Data contoh sebelumnya tidak otomatis dipublikasikan.
5. Periksa kebijakan RLS tambahan jika project pernah dimodifikasi di luar migration ini.

## Halaman

- / — beranda, pencarian, karya unggulan, kategori, statistik terverifikasi
- /portofolio — pencarian dan filter kategori/tahun
- /portofolio/[id] — detail
- /program — kelompok bidang portofolio
- /profil — profil dasar, informasi resmi perlu dilengkapi

## Deploy Vercel

Import repository GitHub ini ke Vercel, gunakan framework Next.js, tambahkan dua environment variable Supabase di Project Settings, lalu Deploy. Jangan aktifkan static export; aplikasi membaca Supabase pada server saat request. Deploy ulang setelah mengubah environment variable.

## Validasi

```sh
npm run typecheck
npm run lint
npm run build
```

Logo berupa ikon buku sementara, bukan lambang resmi. Statistik, program resmi, profil, foto, dan prestasi perlu data terverifikasi dari pihak madrasah.

## V2 — UI refresh

Hero interaktif dengan miniatur arsip, bento 3+2, palet monokrom, ilustrasi UI dengan CSS, font lokal Inter dan Plus Jakarta Sans, filter langsung kategori/tingkat/tahun, grid/list, sortir, dan berbagi tautan. Ilustrasi hanya menggambarkan navigasi; bukan data prestasi. Status publikasi Supabase tetap dipertahankan.

## V3 — Motion

Tema tetap hitam putih bersih. Stylesheet digabung dalam satu file (`src/app/globals.css`). Animasi: judul hero per kata, latar titik bergerak, hero miring mengikuti kursor, marquee bidang, angka statistik naik, sorot kursor pada kartu, filter arsip beranimasi, transisi halaman, pil navigasi, tombol magnetik, progres scroll, smooth scroll (Lenis). Nonaktif otomatis saat reduced motion.

Jalankan `npm install` (dependensi baru: lenis).

## V4 — Editorial collection
Mobile-first hero, explicit spacing between animated words, compact collection index, illustrated bento, compact empty archive, search guide, stable sticky navigation, native touch scrolling, and updated footer. No database migration or publication changes.

## Landing V6
Adds campus photo carousel, stats, latest achievement slider, about, gallery and closing CTA while retaining original sections. Photo sources and editable placeholder stats: `src/lib/campus-content.ts`. Published Supabase statistics take precedence; unknown numbers are displayed as dashes. External photos are optimized through Next Image with fallback; confirm usage rights and availability before official launch. Contact from school admissions information; no new database migration needed.

## V7 — Monochrome desktop
Restores neutral UI; category colors unchanged. Desktop layout is scoped to 1024px+ in `src/app/desktop-v7.css`. Gallery retains source links and opens a keyboard-accessible lightbox on desktop. Browser tests cover 360, 390, 430, 1024, 1280, 1440, 1920 and 2560px with placeholder image responses and no database dependency. Run `npm run build`, `npx playwright install chromium`, then `npm run test:responsive`. Tests check visible content, horizontal overflow, CLS and carousel/lightbox interactions; live photo and production checks remain separate.
