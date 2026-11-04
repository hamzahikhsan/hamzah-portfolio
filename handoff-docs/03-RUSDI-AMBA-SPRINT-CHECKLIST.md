# SPRINT ACTION PLAN & CHECKLIST: AMBATRON & RUSDI
**Target Eksekusi**: 100% Sinkronisasi Portofolio `hamzahikhsan.my.id`  
**Pembagian Peran**:
- **Ambatron (Amba)**: Orchestrator, Data Validator, Asset Curator & Preparation.
- **Rusdi**: Frontend & Next.js 16 Code Engineer (Type-safety, UI layout, Motion, Build & Deploy).

---

## 1. TIKET AMBATRON (AMBA) — DATA & ASET PREPARATION

- [ ] **A-01: Asset Sync ke `public/assets/projects/`**
  - Pastikan gambar/thumbnail untuk masing-masing project tersedia di `public/assets/projects/`:
    - `maioffice.webp`
    - `laju-pos.webp`
    - `vendora.webp`
    - `euphoric.webp`
    - `faza-rentcar.webp`
    - `martial-arts-3d.webp`
    - `fight-gym-3d.webp`
    - `mlaku-travel.webp`
    - `handcook.webp`
  - *Fallback:* Jika belum ada mockup baru, sediakan asset SVG/WebP beresolusi tinggi dengan branding warna identik tiap produk.

- [ ] **A-02: Subpage Hero Image Wiring**
  - Pasang `/assets/64aa81360b9982d5e08de2ba_skydiving.webp` ke subpage `/life` (menggantikan placeholder formal crop).
  - Pasang `/assets/64a774cd6359407b8e551ba2_motorcycle_2x.webp` ke subpage `/loves` (menggantikan placeholder formal crop).

- [ ] **A-03: Audit Dead-Links & External URLs**
  - Verifikasi seluruh link eksternal: Lovable live app, Figma case study, Gumroad stores, Dribbble shots, GitHub repos, WhatsApp direct click. Zero dead button.

---

## 2. TIKET RUSDI — NEXT.JS 16 CODE REFACTORING

### Epic 1: Data Architecture (`src/data/portfolio.ts`)
- [ ] **R-01: Perluas Schema & Array Data**
  - Update `CaseStudyItem` agar mendukung:
    ```typescript
    export interface CaseStudyItem {
      id: string;
      title: string;
      client: string;
      category: string;
      year: string;
      summary: string;
      metrics: string[];
      tags: string[];
      stack: string[];
      image?: string;
      link?: string;
      linkLabel?: string;
      secondaryLink?: string;
      secondaryLinkLabel?: string;
    }
    ```
  - Masukkan 5 Flagship Projects lengkap: `maioffice`, `laju-pos`, `vendora`, `euphoric`, `faza-rent-car`.
  - Tambahkan array baru `EXPLORATION_PROJECTS`: untuk 3D Martial Arts, Fight Gym, MLAKU, HandCook, Hilang, dan Design Verse.
  - Update `METRICS_DATA` dengan 4 angka riil Hamzah:
    1. **100+** Trainees Mentored (BBPVP Kemnaker & Vocational Schools).
    2. **6.1 / 7.0** Single Ease Question (SEQ) Usability Score (MAIOFFICE).
    3. **9.7 / 10** Net Promoter Score (NPS) Beta Testing.
    4. **88 JP** SKKNI AI Creative Design Training Delivered.

### Epic 2: Selected Works Page (`src/app/work/page.tsx`)
- [ ] **R-02: Redesign Case Studies Stack & Explorations Grid**
  - Bagian 1: Flagship Case Studies dengan visual showcase tebal, verified outcomes badges, dan action buttons (Live Demo / Figma / Store).
  - Bagian 2: "Curated Craft & Explorations" grid 2-3 kolom minimalis brutalist untuk menampung proyek 3D dan konsep Dribbble (menggantikan list 16 item looping Framer yang rusak).
  - Pastikan styling konsisten dengan Swiss Brutalist typography (Right Grotesk, border tipis, high contrast).

### Epic 3: Homepage Credibility Section (`src/app/page.tsx`)
- [ ] **R-03: Ganti Client Logos & Testimonial Mockup**
  - Hapus logo Nike, Shopify, Barnes & Noble, New Line Cinema, dan nama Kurt Merriweather.
  - Ganti dengan institusi nyata: **MAIA Digital Network**, **BBPVP Bekasi Kemnaker**, **SMK IDN Boarding School**, **Skilvul**, **Gumroad**, **Eduprima**.
  - Pasang kutipan testimonial evaluasi magang MAIA atau peserta pelatihan vokasi.

### Epic 4: Life & Loves Subpages (`src/app/life/page.tsx` & `src/app/loves/page.tsx`)
- [ ] **R-04: Inject Timeline Riil & Visual Aset**
  - Di `/life`: Tampilkan timeline riil mengajar (BBPVP, SMK Al-Irsyad, SMK Islamic Village) dan latar belakang DKV IDN.
  - Di `/loves`: Tampilkan 4 pilar kecintaan (Tactile Typography, 3D Modeling Blender, Motion & Sound, Machine Autonomy).

### Epic 5: Page Transitions & Mobile Polish
- [ ] **R-05: Cinematic Shutter Wipe Transition**
  - Upgrade `src/app/template.tsx` agar menggunakan shutter wipe curtain overlay saat navigasi antar route.
- [ ] **R-06: Mobile SVG Text Check**
  - Cek Hero SVG di mobile (< 640px) agar rasio glif tetap kokoh dan tidak distorsi berlebihan.

---

## 3. VERIFIKASI AKHIR & DEPLOYMENT

1. **Jalankan Static Build Lokal**:
   ```bash
   cd /home/admin123/work/hamzah-portfolio
   npm run build
   ```
   *Acceptance Criteria: 0 errors, static HTML pages generated di folder `out/`.*

2. **Deploy ke VPS Produksi**:
   ```bash
   /home/admin123/work/deploy-portfolio.sh
   ```
   *Acceptance Criteria: Rsync sukses ke `/var/www/hamzah-portfolio`.*

3. **Verifikasi Live HTTPS**:
   ```bash
   curl -I https://hamzahikhsan.my.id/
   curl -I https://hamzahikhsan.my.id/work
   curl -I https://hamzahikhsan.my.id/life
   curl -I https://hamzahikhsan.my.id/loves
   curl -I https://hamzahikhsan.my.id/contact
   ```
   *Acceptance Criteria: Seluruh endpoint merespons HTTP 200 OK.*
