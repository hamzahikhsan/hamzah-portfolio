# MASTER HANDOFF & SESSION REPORT: REBUILD PORTOFOLIO WON J YOU (1:1)

**Tanggal Laporan**: 30 Oktober 2026  
**Disusun Oleh**: Si Imut (Research & Technical Writing) & Rusdi (Terminal / Engine Execution)  
**Untuk Master**: Hamzah Ikhsan (Aniki)  
**Tujuan Dokumen**: Rekapitulasi utuh, factual, dan zero-hallucination untuk dilampirkan (*attach*) langsung ke sesi baru.

---

## 1. META INFORMASI & AKSES SISTEM

| Entitas | Detail / Path |
| :--- | :--- |
| **Repositori Lokal** | `/home/admin123/work/hamzah-portfolio` |
| **Branch & Commit Terakhir** | Branch `main`, Commit `fdbae79` (*Clean working tree*) |
| **Remote GitHub** | `https://github.com/hamzahikhsan/hamzah-portfolio.git` |
| **Server Produksi (VPS)** | Biznet GIO Ubuntu 24.04 (`103.103.22.45`) |
| **Web Root Nginx** | `/var/www/hamzah-portfolio` |
| **URL Live Web** | `http://103.103.22.45/` |
| **One-Click Deploy Script** | `/home/admin123/work/deploy-portfolio.sh` |
| **Tech Stack Inti** | Next.js 16.4.3 (App Router, Turbopack, SSG export), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Three.js GLSL Shader |

---

## 2. LATAR BELAKANG & FEEDBACK USER YANG MENJADI ACUAN

Dalam sesi ini, ada beberapa koreksi kritis dari master yang telah dianalisis dan diterapkan:
1. **Feedback Visual Hero (Ukuran & Layering Teks Nama)**:
   - *Masalah Sebelumnya*: Teks `HAMZAH IKHSAN` memakai font CSS `clamp()` biasa yang membuatnya terlalu kecil, tidak menyentuh pinggir layar, dan tenggelam di bawah portrait.
   - *Solusi*: Dirombak total menjadi SVG display text full-bleed 100vw di layer `z-10`, membelah tubuh karakter di layer `z-20` persis implementasi Webflow Won J You (`font-size: 51.6em`).
2. **Feedback Navbar (Default State & Routing)**:
   - *Masalah Sebelumnya*: Halaman utama (`/`) keliru mengaktifkan menu "Life" di navbar secara default.
   - *Solusi*: Navbar di homepage dibersihkan dari highlight aktif (0 active chip). Brand monogram `H` di pojok kiri atas dijadikan pintu kembali ke Home (`/`), dan rute `/life` dipisahkan menjadi halaman independen.
3. **Arahan Rekaman Video 3 (`Recording 2026-10-30 134900.mp4`)**:
   - Master menginstruksikan pembuatan section persis setelah hero, transisi halus saat klik navbar, dan penyeragaman hero section di seluruh subpage (`/life`, `/loves`, `/work`, `/thoughts`, `/contact`).

---

## 3. APA SAJA YANG SUDAH DIKERJAKAN & STRUKTUR TEKNIS

### A. Komponen Hero & Formula Full-Bleed SVG Typography
Diterapkan pada Homepage (`Hero.tsx`) dan diekstrak menjadi komponen universal (`PageHero.tsx`):
- **Layer Z-30 (Top Descriptors & Mission)**: Kategori role di kiri (Right Grotesk, line-height 1.05) dan paragraf misi di kanan (`max-w-[400px]`, opacity 90%).
- **Layer Z-20 (Interactive Portrait Three.js / Cutout)**:
  - Menggunakan Three.js custom shader (`InteractivePortrait.tsx`) dengan tekstur base (`hamzah-formal-crop.webp`) dan tekstur reveal (`hamzah-casual-crop.webp`).
  - Interaksi mouse tracking mendistorsi radius blob dan menampilkan transisi pakaian/pose secara real-time.
- **Layer Z-10 (SVG Full-Bleed Display Text)**:
  ```tsx
  <div className="absolute inset-x-0 z-10 pointer-events-none" style={{ bottom: "-0.06em" }}>
    <svg width="100%" viewBox="0 0 1000 165" preserveAspectRatio="none">
      <text
        x="2" y="148" textLength="996" lengthAdjust="spacingAndGlyphs"
        fill="#F10000" fontWeight="800" fontSize="160" letterSpacing="-3"
        fontFamily="'Right Grotesk', Impact, sans-serif"
      >
        {massiveTitle}
      </text>
    </svg>
  </div>
  ```
  *Alasan Arsitektur*: `viewBox="0 0 1000 165"` dengan `textLength="996"` dan `preserveAspectRatio="none"` memaksa glif huruf merentang pas 100% dari tepi kiri ke kanan viewport tanpa overflow horizontal.
- **Layer Z-25 (Bottom Gradient Fade)**: Linear gradient dari transparan ke `var(--bg-canvas)` setinggi 18vh agar torso karakter menyatu halus dengan section di bawahnya.

---

### B. Section Pasca-Hero (Homepage `src/app/page.tsx`)
1. **Headline Raksasa (`.f-450`)**:
   - Baris 1: `CREATING MY.` (Warna Solid Merah `#F10000`, font Right Grotesk, leading 0.85).
   - Baris 2: `OWN PATH` (Hollow Stroke Outline `-webkit-text-stroke: 1.5px currentColor`).
2. **Quote Block Ralph Waldo Emerson (`.quoute`)**:
   - Teks: *"Do not follow where the path may lead [inline photo strip] Go instead where there is no path and leave a trail."*
   - **Inline 4-Strip Photographic Strip**: Disisipkan persis di tengah kalimat menggunakan asset asli Won J You (`public/assets/644cfbdabc0ae1d3280af086_Quoute_Img.jpg`, rasio 546:250) dengan transisi grayscale ke color saat hover.
   - **Giant Red Quotation Marks SVG**: Disematkan absolut di sudut kanan bawah (`viewBox="0 0 337 313"`, stroke `#F10000`).
3. **Dual-Column Road Narrative (`.road__row`)**:
   - Kolom Kiri: Foto studio candid `public/assets/64a5e5bea4914750bddf9387_www.webp` (rasio 4:3) dengan border brutalist tipis.
   - Kolom Kanan: Narasi bio Hamzah (fokus pada digital craftsmanship, MAIOFFICE SEQ 6.1, LAJU POS, dan edukator 100+ talenta SMK/BBPVP).
4. **Challenger of Conventional Wisdom**:
   - Teks 3 baris: `CHALLENGER OF` (stroke) + `CONVENTIONAL` (solid) + `WISDOM.` (red).
   - Dua foto candid studio sejajar (`Chall_02.webp`, `Chall_03.webp`).
5. **Section Pendukung**:
   - `Manifesto` (Live by Principles dengan list bersih & custom glyphs).
   - Client Logos & Experience.
   - Testimonial Carousel & Next Chapter CTA.

---

### C. Universal Subpage Hero (`src/components/PageHero.tsx`)
Seluruh halaman subpage dirombak agar memiliki visual display hero yang konsisten dengan homepage:
- `/life` &rarr; Display SVG Title: **`MY LIFE`** (Descriptors: Rebel, Self-Taught, MVP Builder, Educator)
- `/loves` &rarr; Display SVG Title: **`MY LOVES`** (Descriptors: Craft, Motion, Discipline, Culture)
- `/work` &rarr; Display SVG Title: **`SELECTED WORKS`** (Descriptors: User Experience, Design Systems, Frontend Execution, 10-Day MVP Sprints)
- `/thoughts` &rarr; Display SVG Title: **`THOUGHTS`** (Descriptors: Velocity, Architecture, AI Era Moat, Pedagogy)
- `/contact` &rarr; Display SVG Title: **`GET IN TOUCH`** (Descriptors: Direct Dispatch, MVP Sprints, Collaboration, UTC+7 Jakarta)

---

### D. Transisi Halaman (Page Transitions) & Navbar Navigation
1. **Next.js App Router Template (`src/app/template.tsx`)**:
   - Menerapkan komponen `Template` berbasis Framer Motion yang me-mount ulang setiap navigasi rute:
     `initial={{ opacity: 0, y: 14 }}` &rarr; `animate={{ opacity: 1, y: 0 }}` dengan kurva `ease: [0.25, 1, 0.5, 1]` dan durasi `0.45s`.
2. **Navbar Sliding Pill Indicator (`src/components/Navbar.tsx`)**:
   - Menggunakan Framer Motion `layoutId="navbar-chip-indicator"` dengan spring physics (`stiffness: 380, damping: 30`).
   - Homepage bersih tanpa pill aktif. Ketika kursor meng-hover atau mengklik menu (Life, Loves, Works, Thoughts, Contact), kapsul hitam/putih meluncur mulus ke menu yang dituju.

---

### E. Aset Visual Baru yang Diunduh ke `public/assets/`
- `644cfbdabc0ae1d3280af086_Quoute_Img.jpg` (Strip 4-foto inline quote)
- `64a5e5bea4914750bddf9387_www.webp` (Foto studio section road)
- `6478902a94d2fcfd0ea887c1_Quote.webp` (Aset quote halaman life)
- `6480380ae6cdfefe799f8acc_Quote.webp` (Aset quote halaman work)
- `6464be7ce81b76287a4b5089_Frame.webp` (Aset frame halaman thoughts)
- `64a774cd6359407b8e551ba2_motorcycle_2x.webp` (Aset passions motor)
- `64aa81360b9982d5e08de2ba_skydiving.webp` (Aset cutout skydiving untuk subpage life)

---

## 4. GAP & KEKURANGAN TERBUKA (MENGAPA BELUM MAKSIMAL)

Berikut adalah daftar jujur kekurangan yang perlu disempurnakan di sesi baru:

1. **Transisi Halaman Belum 100% Shutter Wipe Persis Barba.js**:
   - Di Won J You, transisi antar halaman memakai Barba.js dengan efek Shutter Curtain (tirai warna yang menyapu layar penuh dari atas/bawah) atau counter loader 0–100%.
   - Implementasi saat ini di Next.js baru berupa fade-in + micro-slide via `template.tsx`. Di sesi baru, perlu dibuat komponen full-screen curtain overlay agar transisinya benar-benar cinematic.
2. **Aset Karakter Subpage Masih Memakai Placeholder Foto Hamzah**:
   - Subpage `/life`, `/loves`, `/work`, dll. saat ini masih memakai foto kasual/formal default (`hamzah-formal-crop.webp`).
   - Aset khusus seperti foto skydiving (`skydiving.webp`) atau motor (`motorcycle_2x.webp`) belum di-wiring ke masing-masing file `page.tsx` subpage terkait.
3. **Penyesuaian Responsivitas Layar HP (< 640px)**:
   - Pada viewport sempit (mobile portrait), teks SVG full-bleed dengan `preserveAspectRatio="none"` bisa tampak agak pipih/gepeng. Perlu media query atau aspect ratio adjustment khusus mobile.
4. **Push Git Remote Tertahan**:
   - Commit lokal sudah rapi (`fdbae79`), namun perintah `git push origin main` tertahan otentikasi HTTPS/SSH di server lokal.

---

## 5. PANDUAN LANGKAH LANJUTAN UNTUK SESI BARU (ACTION PLAN)

Saat membuka sesi baru, langsung berikan panduan eksekusi ini ke agent:

```bash
# 1. Masuk ke direktori repositori
cd /home/admin123/work/hamzah-portfolio

# 2. Cek histori commit dan file
git log -n 3 --oneline
# Terakhir: fdbae79 docs: add comprehensive handoff document for new session

# 3. Task Prioritas di Sesi Baru:
# A. Tingkatkan transisi halaman (src/app/template.tsx) menjadi Shutter Curtain Wipe 
#    menggunakan Framer Motion overlay AnimatePresence.
# B. Ganti aset portrait di subpage:
#    - src/app/life/page.tsx -> pakai /assets/64aa81360b9982d5e08de2ba_skydiving.webp
#    - src/app/loves/page.tsx -> pakai /assets/64a774cd6359407b8e551ba2_motorcycle_2x.webp
# C. Periksa tampilan mobile (viewport 390x844) pada SVG text Hero agar tidak terdistorsi berlebihan.
# D. Setup token GitHub / SSH key lalu lakukan git push origin main.
# E. Build dan deploy:
npm run build
/home/admin123/work/deploy-portfolio.sh
```

---
*Laporan ini disimpan permanen di `/home/admin123/work/hamzah-portfolio/FULL_SESSION_REPORT_HANDOFF.md` dan `/home/admin123/vault/10-Projects/Hamzah-Digital-Agency-and-Portfolio/HANDOFF-2026-10-30.md`.*
