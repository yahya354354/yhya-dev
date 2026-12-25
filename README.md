# yhya-dev — Portfolio & Interactive ATS CV Website

Website portofolio dan CV resmi **yhya-dev** untuk bidang **IT Developer (Web, Mobile, & ERP Systems)** — dibangun dengan HTML5 semantik, Vanilla CSS, dan Vanilla JavaScript tanpa dependensi build sehingga cepat dimuat, responsif di semua layar, SEO-ready, dan langsung siap deploy ke GitHub Pages, Netlify, atau Vercel.

## Ringkasan Riset & Peningkatan yang Diterapkan

1. **Hierarki 7-Detik untuk Recruiter & Klien B2B**: Identitas (`yhya-dev`), spesialisasi (Web, Mobile, ERP), bukti metrik operasional, studi kasus utama, dan tombol CV langsung terlihat di layar pertama.
2. **Studi Kasus Berbasis Dampak (Problem → Architecture → Result)**: Setiap proyek menjelaskan masalah bisnis, solusi teknis, fitur utama, dan dampak terukur — bukan sekadar daftar teknologi.
3. **Interactive ERP Architecture Explorer**: Fitur pembeda khusus developer ERP untuk menjelaskan alur data end-to-end (Inventory/WMS, Procurement/PO, Finance/Invoicing, HRIS/Payroll, Mobile Field Sync) lengkap dengan kontrol keamanan dan audit.
4. **Dual-Purpose Portfolio + CV ATS Siap Cetak PDF**: Modal pratinjau CV satu kolom ATS-friendly dengan dukungan `@media print` A4 rapi (`Cetak / Simpan PDF`) dan tombol `Salin Teks ATS`.
5. **Bilingual ID / EN & Light / Dark Mode**: Penggantian bahasa Indonesia/Inggris satu klik untuk melamar ke perusahaan lokal maupun klien remote internasional, disertai tema terang/gelap yang tersimpan di `localStorage`.
6. **Aset Visual Kustom Tanpa Placeholder**: 4 mockup UI beresolusi tinggi (`assets/`) yang selaras dengan studi kasus Web, Mobile, dan ERP.

## Struktur File

```text
yhya-dev/
├── index.html          # Struktur semantik, SEO meta, JSON-LD schema & modal CV/Case Study
├── styles.css          # Sistem desain editorial (Light/Dark + @media print ATS A4)
├── script.js           # Data portofolio terpusat (PORTFOLIO_DATA) & seluruh interaktivitas
└── assets/
    ├── erp-showcase.jpg
    ├── mobile-showcase.jpg
    ├── web-showcase.jpg
    └── hris-showcase.jpg
```

## Cara Menyesuaikan Data Asli

Buka `script.js` dan ubah objek `PORTFOLIO_DATA` di bagian atas:
- `profile`: nama lengkap, email, nomor WhatsApp, kota, GitHub, LinkedIn.
- `projects`: ganti judul, ringkasan, metrik nyata, dan peran sesuai proyek asli Anda.
- `experience`, `education`, `certifications`, `skills`: sesuaikan riwayat karier dan sertifikasi.
- Pastikan memperbarui `hello@yhya-dev.id`, `github.com/yhya-dev`, `linkedin.com/in/yhya-dev`, dan nomor WhatsApp di `index.html` bagian `#kontak` agar sinkron.

## Menjalankan Secara Lokal

```bash
python3 -m http.server 8080 --directory /home/antigravity/yhya-dev
```

Lalu buka `http://localhost:8080` di browser.
