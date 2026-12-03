# MAN 1 Indramayu — Portofolio Madrasah

Portal dokumentasi dengan Next.js App Router, React 19, TypeScript, Tailwind CSS 4, GSAP, ScrollTrigger, Lenis, Motion, Lucide dan Supabase. Desain monokrom editorial, responsif, dan navigasi multi-halaman.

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

Logo berupa ikon wisuda sementara, bukan lambang resmi. Statistik, program resmi, profil, foto, dan prestasi perlu data terverifikasi dari pihak madrasah.

## Struktur tampilan dan animasi

- `src/app/globals.css`: gaya dasar dan komponen umum.
- `src/app/landing.css`: gaya beranda dan dokumentasi madrasah.
- `src/app/desktop.css`: penyesuaian layar desktop.
- `src/app/animations.css`: gaya pendukung animasi.
- `src/lib/animation-config.ts`: konfigurasi animasi bersama.
- `src/components/gsap-kit.tsx`: intro hero, reveal, parallax dan ambient.
- `src/components/motion-kit.tsx`: smooth scroll, interaksi dan angka statistik.

Pencarian beranda menggunakan form GET asli. GSAP menangani animasi scroll dan timeline; Motion menangani interaksi komponen; Lenis menangani smooth scroll dengan sinkronisasi GSAP ticker. Preferensi reduced motion dihormati. Sumber foto dan statistik default berada di `src/lib/campus-content.ts`; pastikan hak penggunaan foto dan data resmi sebelum peluncuran.

## Pengujian browser

```sh
npm run build
npx playwright install chromium
npm run test:responsive
````

Tes mencakup responsivitas, overflow, CLS, carousel, lightbox, pencarian, reduced motion, serta keterbacaan konten tanpa JavaScript.
