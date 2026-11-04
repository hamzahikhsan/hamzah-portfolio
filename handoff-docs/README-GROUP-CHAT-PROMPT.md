# BASE PROMPT: GROUP CHAT DELEGASI (AMBATRON + RUSDI)
*Gunakan prompt ini saat membuka room group chat bersama Rusdi & Amba.*

---

```markdown
Halo Rusdi & Amba, gw Hamzah.

Kita mau mulai Sprint Sinkronisasi Total portofolio gw di https://hamzahikhsan.my.id/ agar 100% menggunakan data faktual, karya asli, dan riwayat karier gw (menggantikan sisa data placeholder/mockup Won J You seperti logo Nike, Shopify, dll.).

Semua data dari Framer lama (hamzahikhsan.framer.ai) dan arsip Second Brain udah dibedah dan disusun jadi 3 dokumen panduan teknis yang WAJIB dibaca sebelum nulis kode:

1. SPESIFIKASI TEKNIS & ARSITEKTUR KONTEN:
   /home/admin123/work/hamzah-portfolio/handoff-docs/01-PORTFOLIO-SYNC-TECH-SPEC.md
2. DATA RIIL & INVENTORY PROYEK (Kamus Tunggal Fakta):
   /home/admin123/work/hamzah-portfolio/handoff-docs/02-MASTER-DATA-AND-ASSETS-MANIFEST.md
3. SPRINT CHECKLIST & PEMBAGIAN TIKET:
   /home/admin123/work/hamzah-portfolio/handoff-docs/03-RUSDI-AMBA-SPRINT-CHECKLIST.md

PEMBAGIAN PERAN:
- AMBA: Orkestrasi data, kurasi aset gambar/thumbnail di public/assets/, validasi dead-links, dan verifikasi deployment.
- RUSDI: Eksekusi coding Next.js 16 (App Router, TypeScript strict, Tailwind v4, Framer Motion), refactor src/data/portfolio.ts, rombak src/app/work/page.tsx, pasang real credibility partners di homepage, dan build lokal.

ATURAN EKSEKUSI:
1. Zero Hallucination: Pakai data proyek riil (MAIOFFICE SEQ 6.1, LAJU POS, Vendora UI Kit 5.0★, Euphoric Disorder, FAZA Rent Car, Kemnaker BBPVP 88 JP).
2. Zero Dead Link: Tombol di Case Studies dan Grid wajib punya href aktif (live demo, figma, gumroad, atau repo).
3. Build & Deploy: Setiap perubahan wajib lolos `npm run build` lokal di server lalu eksekusi `/home/admin123/work/deploy-portfolio.sh`.

Rusdi, langsung mulai dari Tiket R-01 (Refactor src/data/portfolio.ts) dan R-02 (Rombak src/app/work/page.tsx). Amba, siapkan mapping aset pendukungnya.

Gas sekarang!
```
