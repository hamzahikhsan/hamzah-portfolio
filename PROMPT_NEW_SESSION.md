# PROMPT INSTRUKSI UNTUK NEW SESSION
*(Salin teks di bawah ini ke input prompt sesi baru)*

---

```markdown
Halo agent, gw Hamzah. Gw mau lu ngelanjutin proyek Rebuild Portofolio Won J You 1:1 milik gw.
Sesi sebelumnya udah selesai ngerombak Hero SVG 100vw, Section Pasca-Hero (Creating My Own Path & Emerson quote), penyeragaman PageHero di semua subpage, dan deploy ke VPS Biznet GIO. Tapi ada beberapa hal yang masih kurang maksimal dan mau kita poles sampai tuntas di sesi ini.

BACA DULU FILE DOKUMENTASI LENGKAP INI SEBELUM NGAPA-NGAPAIN:
- /home/admin123/work/hamzah-portfolio/FULL_SESSION_REPORT_HANDOFF.md
- /home/admin123/work/hamzah-portfolio/HANDOFF-2026-10-30.md

STATUS ENVIRONMENT SAAT INI:
1. Lokasi Project: /home/admin123/work/hamzah-portfolio (Branch main, commit fc1d09e / fdbae79)
2. Live Production: http://103.103.22.45/ (Nginx static SSG di /var/www/hamzah-portfolio)
3. Script Deploy Otomatis: /home/admin123/work/deploy-portfolio.sh (rsync out/ ke VPS)
4. Build Lokal Wajib: Jalankan `npm run build` di PC ini (JANGAN build di VPS 2GB).

TUGAS UTAMA YANG HARUS LU MAKSIMALKAN DI SESI INI:
1. Transisi Halaman 1:1 Won J You (Cinematic Shutter Curtain / Wipe):
   - Di sesi sebelumnya baru pake simple fade-slide di `src/app/template.tsx`.
   - Won J You pake Barba.js transition dengan shutter wipe (tirai overlay) atau percentage counter loader.
   - Upgrade `src/app/template.tsx` atau buat komponen `PageTransitionOverlay` pake Framer Motion AnimatePresence dengan shutter wipe yang presisi & smooth (ease: [0.25, 1, 0.5, 1]).

2. Wiring Aset Karakter Subpage Khusus:
   - Aset udah diunduh ke `public/assets/`, tinggal dipasang ke masing-masing subpage:
     * `/life`: Ganti portrait placeholder dengan `/assets/64aa81360b9982d5e08de2ba_skydiving.webp` (cutout skydiving gaya Won J You).
     * `/loves`: Pasang visual passions/motor `/assets/64a774cd6359407b8e551ba2_motorcycle_2x.webp`.
     * `/work` & `/thoughts`: Pastikan visual framing selaras.

3. Audit Responsivitas Layar HP (Mobile < 640px):
   - Cek SVG display text di Hero pada viewport 390x844 (iPhone) agar tidak terlalu gepeng akibat `preserveAspectRatio="none"`.
   - Rapikan padding & line-height pada headline post-hero ("CREATING MY OWN PATH").

4. Build & Deploy:
   - Test `npm run build` sampai 0 error.
   - Eksekusi `/home/admin123/work/deploy-portfolio.sh` dan verifikasi HTTP 200 di http://103.103.22.45/.

Ingat: Jangan halu, jangan ngarang struktur baru yang ngerusak kode yang udah jalan. Baca file handoff dulu dan kerjakan step by step dengan rapi!
```
