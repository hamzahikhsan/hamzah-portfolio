# TEKNIKAL SPESIFIKASI: SINKRONISASI PORTOFOLIO 100% FAKTUAL
**Proyek**: Rebuild & Content Sync `https://hamzahikhsan.my.id/`  
**Sumber Data**: Framer (`hamzahikhsan.framer.ai`), Digital Dossier, Second Brain Obsidian Vault  
**Target Codebase**: Next.js 16 (App Router, SSG `output: 'export'`), React 19, Tailwind CSS v4, Framer Motion  
**Target Deploy**: VPS Biznet GIO (`103.103.22.45`) via `/home/admin123/work/deploy-portfolio.sh`

---

## 1. TUJUAN UTAMA (OBJECTIVE)
Mengubah seluruh data placeholder/mockup yang masih ada di portofolio baru (`hamzahikhsan.my.id`) menjadi 100% data riil terverifikasi milik Master Hamzah, mengimpor seluruh portfolio item dari Framer lama dengan hierarki visual yang jauh lebih matang (Swiss Brutalist), memperbaiki seluruh dead-link, dan memastikan pengalaman interaktif antar halaman berjalan tanpa cela.

---

## 2. ARSITEKTUR KONTEN PER HALAMAN

### A. Homepage (`/` - `src/app/page.tsx`)
1. **Hero Section (`Hero.tsx`)**:
   - SVG 100vw Display Title: `HAMZAH IKHSAN` (Z-10).
   - Interactive Three.js Shader: `hamzah-formal-crop.webp` reveal to `hamzah-casual-crop.webp` (Z-20).
   - Role Descriptors (Z-30): `Product Designer`, `Swiss Brutalist`, `Design-to-Code Sprint`, `Vocational Educator`.
2. **Post-Hero Statement**:
   - Giant Typography: `CREATING MY.` (Solid Red `#F10000`) + `OWN PATH` (Stroke Wireframe).
   - Emerson Quote Block dengan inline 4-strip candid image (`Quoute_Img.jpg`).
3. **Road Narrative (`road__row`)**:
   - Kolom kiri: Foto studio candid Hamzah (`64a5e5bea4914750bddf9387_www.webp`).
   - Kolom kanan: Bio naratif berfokus pada transisi dari visual DKV ke high-speed frontend engineering & AI workflows.
4. **Partner & Credibility Section (Pengganti Mockup Nike/Shopify/Kurt Merriweather)**:
   - Ganti logo generik luar negeri dengan institusi & ekosistem riil tempat Hamzah berkiprah:
     - **MAIA Digital Network** (Internship & Product Build MAIOFFICE)
     - **BBPVP Bekasi / Kemnaker RI** (Lead Instructor AI Creative Design)
     - **SMK IDN Boarding School** (Formal DKV Background)
     - **Skilvul** (Gold Grade UI/UX Mastery Certification)
     - **Gumroad** (Commercial Creator Platform)
     - **Eduprima & SMK Al-Irsyad** (Vocational Mentorship)
   - Testimonial riil: Gunakan kutipan evaluasi/apresiasi dari stakeholder magang MAIA atau peserta pelatihan Kemnaker.
5. **Operating Principles (Manifesto)**:
   - 6 prinsip operasional desain & eksekusi kode (Speed, Parity, Brutalism, Metrics, Originality, Rigor).

---

### B. Selected Works (`/work` - `src/app/work/page.tsx`)
Halaman ini menerima perombakan terbesar untuk menampung seluruh karya dari Framer lama:
1. **Header Ingress**:
   - PageHero Title: `SELECTED WORKS`.
   - Motto: *"Treat your user the way you would want to be treated: respect attention, eliminate friction, and ship products that solve real problems."*
2. **Services & Disciplines Matrix**:
   - 01: User Experience Architecture (Research, SEQ Testing, Wireframing).
   - 02: Design Systems & Tokenomics (Figma Variables, Dev Mode, Atomic Architecture).
   - 03: Frontend & MVP Engineering (Next.js 16, TypeScript Strict, 10-Day Sprints).
3. **Flagship Case Studies (Deep Dive Showcase)**:
   - Setiap card memiliki: Kategori, Tahun, Judul, Summary mendalam, Verified Outcomes (Metrics), Tags, Tech Stack, dan **Action Buttons Fungsional** (View Live / Figma / Store / Code).
   - Item:
     1. **MAIOFFICE** (AI Project & Task Scribe — Live Lovable App).
     2. **LAJU POS** (Modern Retail & F&B Cashier Ecosystem — Figma Case Study).
     3. **Vendora UI Kit** (E-Commerce Admin System — Gumroad Commercial Product).
     4. **Euphoric Disorder** (Brutalist Streetwear & 3D Interactive Web — Live Web / Repo).
     5. **FAZA Rent Car** (Modern Fleet Rental & 4-Step Direct WA Conversion — Live Web).
4. **Curated Craft & Explorations Grid (Pengganti "Other Projects" Framer)**:
   - Grid 2-kolom atau 3-kolom brutalist untuk proyek visual, 3D, dan mobile eksplorasi:
     - **Martial Arts 3D Icon Pack** (Blender asset pack di Gumroad).
     - **Fight Gym 3D Scene** (Blender lighting & stylized environment).
     - **MLAKU Travel Platform** (Archipelago Tourism UI di Dribbble).
     - **HandCook** (Food Recipe Community Web UI).
     - **Hilang - Indocamp** (3D Model & Motion Graphics).
     - **Design Verse** (UI/UX Educational Module).

---

### C. Life & Career Journey (`/life` - `src/app/life/page.tsx`)
1. **PageHero**:
   - Title: `MY LIFE`.
   - Portrait Cutout: Menggunakan foto aksi skydiving (`skydiving.webp`).
2. **Vocational Educator & Mentorship Ledger**:
   - Timeline riil pelatihan: BBPVP Bekasi (88 JP, 29 siswa), Eduprima, SMK Al-Irsyad Cirebon (30 siswa), SMK Islamic Village Tangerang, Ponpes At-Taubah Karawang, Pondok Media Islam Bekasi.
   - Total impact: 100+ talent terbina.
3. **DKV & Self-Taught Engineer Memoir**:
   - Perjalanan dari SMK IDN Boarding School Jonggol menuju spesialisasi modern frontend & AI agent orchestrator (Hermes Agent & Claude Code).
4. **Sertifikasi & Kredensial**:
   - Google UX Design Specialization (Coursera).
   - UI/UX Design Mastery - Gold Grade (Skilvul).

---

### D. Loves & Craft Disciplines (`/loves` - `src/app/loves/page.tsx`)
1. **PageHero**:
   - Title: `MY LOVES`.
   - Portrait Visual: Aset motor/touring brutalist (`motorcycle_2x.webp`).
2. **4 Core Pillars**:
   - **Tactile Typography**: Kecintaan pada font Swiss, Helvetica, Right Grotesk, micro-spacing, dan layout koran editorial.
   - **3D Modeling & Blender**: Hard surface, material shaders, stylized assets untuk UI integration.
   - **Kinetic Motion & Sound**: Sound design taktil (foley, whoosh, tape clicks), transisi Barba/Framer Motion, video editing (Premiere & AE).
   - **Machine Autonomy**: Eksplorasi autonomous coding agents (Hermes, Claude Code, Antigravity) untuk melipatgandakan kecepatan produksi.

---

### E. Contact & Booking Hub (`/contact` - `src/app/contact/page.tsx`)
1. **PageHero**:
   - Title: `GET IN TOUCH`.
2. **Interactive Availability Radar**:
   - Timezone: WIB / UTC+07:00 (Jakarta/Bekasi).
   - Status: Open for Selected High-Impact Sprints & Consultations.
3. **Direct Action Channels**:
   - WhatsApp Direct Dispatch link.
   - Email bisnis terverifikasi.
   - Link Profil: GitHub (`github.com/hamzahikhsan`), LinkedIn (`linkedin.com/in/hamzah-ikhsan`), Gumroad (`anikiisaan.gumroad.com`), Dribbble (`dribbble.com/hamzah_student`).

---

## 3. TRANSISI HALAMAN & POLISH INTERAKSI
- **Transisi Halaman**: Implementasikan *Cinematic Shutter Wipe Overlay* di `src/app/template.tsx` (tirai hitam/aksen merah yang menyapu viewport saat navigasi rute aktif).
- **Mobile Responsiveness (< 640px)**:
  - Cek SVG display text di Hero pada viewport iPhone (390px) agar rasio glif tetap terbaca gagah dan tidak gepeng.
  - Sempurnakan padding horizontal dan wrapping text di headline post-hero.
- **Strict Verification**:
  - `npm run build` wajib 0 error & 0 warning tipe TypeScript.
  - Hasil SSG di `out/` di-deploy via script rsync dan diverifikasi HTTP 200 di VPS Biznet GIO.
