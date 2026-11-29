# Rencana Implementasi Website VideoBelajar

## 1. Ringkasan

- **Sumber desain:** Figma `VideoBelajar-1.0--Copy---Copy-`
  - URL: https://www.figma.com/design/Hgh68Oop65Rh2viQheCifo/VideoBelajar-1.0--Copy---Copy-?node-id=3-7
  - `fileKey`: `Hgh68Oop65Rh2viQheCifo`
  - Halaman Figma: `3:7` (`✨ Design`); frame utama yang dibaca: `410:21484` (`1.1 Beranda`, 1440×3088)
- **Tujuan:** membuat website yang mengikuti desain Figma di atas, responsif untuk desktop (1440) dan mobile (360), dengan interaksi yang sesuai alur desain.
- **Kondisi workspace:** folder `D:\video belajr` awalnya kosong, sudah di-scaffold dari awal.
- **Status koneksi:** MCP Figma sudah terhubung (`✓ figma connected`) dan desain sudah bisa dibaca lewat tool MCP.
- **Status implementasi:** **SELESAI (frontend)** — seluruh halaman dalam scope sudah dibuat, aset Figma sudah diunduh ke `public/images/`, build produksi sukses, dan QA browser desktop (1440) + mobile (360) lolos tanpa error konsol.
- **Keputusan stack (dikonfirmasi):** **Next.js (App Router) + TypeScript + CSS Modules + CSS variables**. Alasan: banyak halaman perlu routing rapi, katalog butuh SEO/render awal, banyak aset perlu optimasi gambar; CSS variables memetakan token Figma (warna, radius, spacing) secara eksplisit, dan CSS Modules menjaga class tetap semantik serta tidak bentrok antar komponen.
- **Keputusan scope (dikonfirmasi):** **frontend saja dulu**. Rencana ini mencakup tampilan, layout responsif, dan interaksi UI dengan **data dummy**. Tidak termasuk database, auth sungguhan, gateway pembayaran, API/server, maupun deploy backend.

## 2. Temuan dari desain Figma

### 2.1 Layar yang tersedia (desktop 1440 + mobile 360)

| Grup | Layar |
| --- | --- |
| 1. Katalog | `1.1 Beranda`, `1.2 Semua Produk`, `1.3 Detail Produk` |
| 2. Pembayaran | `2.1 Metode`, `2.2 Bayar`, `2.3 Ubah Metode`, `2.4 Selesai`, `2.5 Tertunda` |
| 3. Akun | `3.1 Pesanan`, `3.2 Kelas`, `3.3 Profil` |
| 4. Belajar | `4.1 Video`, `4.2 Aturan`, `4.4 Soal Awal / Tengah / Akhir`, `4.7 Congrats`, `4.8 Try Again`, `4.9 Review`, `4.10 Rangkuman`, `4.11 Selesai`, `4.12 Sertifikat` |
| 5. Autentikasi | `5.1 Login`, `5.2 Register` |

Catatan: beberapa layar punya beberapa varian state (misalnya dropdown menu terbuka, soal submit, metode pembayaran berbeda).

### 2.2 Design token yang terlihat

| Token | Nilai |
| --- | --- |
| Background halaman | `#fffdf3` |
| Surface/kartu | `#ffffff` |
| Teks utama | `#222325` |
| Teks sekunder | `rgba(51, 51, 51, 0.68)` |
| Border | `rgba(58, 53, 65, 0.12)` |
| Aksen oranye (tab aktif) | `#f64920` |
| CTA hijau | `#3ecf4c` |
| Rating bintang | `#fce91b` |
| Font heading | `Poppins` (SemiBold/Bold) |
| Font body | `DM Sans` (Regular/Medium/Bold) |
| Radius umum | `10px` |
| Container desktop | lebar `1200px`, padding horizontal `120px` |
| Breakpoint | desktop `1440px`, mobile `360px` |

### 2.3 Komponen dan pola utama

- **Navigation** (desktop): logo, menu `Kategori`, avatar; dropdown berisi `Profil Saya`, `Kelas Saya`, `Pesanan Saya`, `Keluar`.
- **Nav Mobile**: menu `Kategori`, `Profil Saya`, `Kelas Saya`, `Pesanan Saya`, `Keluar`.
- **Hero banner**: gambar background + overlay gelap, judul Poppins 48px, deskripsi DM Sans 16px, tombol CTA hijau `Temukan Video Course untuk Dipelajari!`.
- **Section katalog**: judul `Koleksi Video Pembelajaran Unggulan`, subjudul, tabs `Semua Kelas / Pemasaran / Desain / Pengembangan Diri / Bisnis`, grid 3 kartu desktop / 1 kartu mobile.
- **Course card**: thumbnail, judul, deskripsi 2 baris, avatar + nama instruktur + jabatan, rating bintang (termasuk setengah bintang), harga `Rp 300K`.
- **Banner CTA** dan **Footer**.
- **Form**: text field dengan label, helper text, dropdown negara `+62`, toggle password, tombol primer/sekunder, divider `atau`, tombol Google.
- **Alur belajar**: video, aturan, kuis (soal awal/tengah/akhir), hasil (congrats / try again), review, rangkuman, sertifikat.

## 3. Pertanyaan yang perlu dikonfirmasi sebelum coding

Rencana ini memakai asumsi default di bawah. Silakan koreksi, lalu saya perbarui file ini.

1. ~~**Scope:** MVP dulu atau langsung semua layar termasuk pembayaran dan kuis?~~ **DITERAPKAN: semua layar** (katalog, detail, auth, akun, pembayaran, alur belajar, kuis, sertifikat).
2. ~~**Stack:** saya usulkan **Next.js (App Router) + TypeScript + Tailwind CSS**. Boleh, atau mau React/Vite, Vue, atau HTML/CSS/JS biasa?~~ **SUDAH DIJAWAB: Next.js + TypeScript + CSS Modules + CSS variables.**
3. ~~**Data & backend:** cukup data dummy/statik, atau perlu auth + database + gateway pembayaran sungguhan?~~ **SUDAH DIJAWAB: frontend saja, data dummy; tidak ada backend.**
4. ~~**Konten:** teks dari Figma dipakai apa adanya (Bahasa Indonesia), atau akan diganti konten nyata?~~ **DITERAPKAN: Bahasa Indonesia mengikuti Figma**, dengan tambahan teks dummy untuk materi kuis/rangkuman.
5. ~~**Prioritas viewport:** desktop dan mobile keduanya wajib, atau mobile dulu saja?~~ **DITERAPKAN: keduanya** (desktop 1440 + mobile 360).
6. ~~**Assets:** boleh saya unduh aset (gambar/ikon/SVG) dari Figma ke folder proyek?~~ **DITERAPKAN: ya**, semua aset di `public/images/`; tidak ada URL sementara Figma di source.

## 4. Usulan struktur proyek

```text
D:\video belajr\
├── plan.md                     # file ini
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── src/
│   ├── app/
│   │   ├── layout.tsx          # font Poppins + DM Sans, header/footer
│   │   ├── page.tsx            # 1.1 Beranda
│   │   ├── kelas/
│   │   │   ├── page.tsx        # 1.2 Semua Produk
│   │   │   └── [slug]/page.tsx # 1.3 Detail Produk
│   │   ├── login/page.tsx      # 5.1 Login
│   │   ├── register/page.tsx   # 5.2 Register
│   │   ├── pesanan/page.tsx    # 3.1 Pesanan
│   │   ├── kelas-saya/page.tsx # 3.2 Kelas
│   │   ├── profil/page.tsx     # 3.3 Profil
│   │   ├── belajar/[slug]/page.tsx  # 4.x alur belajar
│   │   └── pembayaran/page.tsx # 2.x alur bayar
│   ├── components/
│   │   ├── ui/                 # Button, TextField, Tabs, Card, Rating, Divider + *.module.css
│   │   ├── layout/             # Navigation, NavMobile, Footer, DropdownMenu + *.module.css
│   │   └── course/             # CourseCard, CourseGrid, HeroBanner, CtaBanner + *.module.css
│   ├── data/courses.ts         # data dummy sementara
│   ├── styles/tokens.css       # CSS variables: warna, font, radius, spacing
│   └── public/images/          # aset hasil download dari Figma MCP
```

## 5. Tahapan implementasi

### Fase 0 — Konfirmasi
- Jawab pertanyaan di bagian 3.
- Tandai scope final (MVP vs semua layar) di file ini.

### Fase 1 — Scaffold
- Inisialisasi Next.js + TS di `D:\video belajr` (tanpa Tailwind).
- Pasang font `Poppins` dan `DM Sans` (via `next/font/google` atau file lokal).
- Jalankan `npm run dev` dan pastikan halaman kosong tampil tanpa error.

**Acceptance:** server dev jalan, tidak ada error build.

### Fase 2 — Design tokens & layout dasar
- Tulis token warna/typography/radius sebagai CSS variables di `src/styles/tokens.css` (`--color-bg`, `--color-accent`, `--radius-md`, dll.) dan import di `layout.tsx`.
- Pakai `*.module.css` per komponen/halaman untuk styling lokal.
- Buat `layout.tsx` dengan background `#fffdf3`, container 1200px, padding 120px desktop / 20px mobile.

**Acceptance:** halaman kosong memakai font dan latar yang sesuai desain.

### Fase 3 — Komponen bersama
- `Button` (hijau CTA, oranye, sekunder), `TextField` (label/helper/password toggle), `Tabs`, `Rating` (bintang penuh + setengah), `Divider`.
- `Navigation` + dropdown, `NavMobile`, `Footer`.
- `CourseCard` dan `CourseGrid` (3 kolom desktop, 1 kolom mobile, gap 24px).

**Acceptance:** komponen dirender di halaman demo/story, state aktif tab dan dropdown berfungsi.

### Fase 4 — Halaman publik (MVP)
- `1.1 Beranda`: hero, katalog + tabs, banner CTA, footer.
- `1.2 Semua Produk`: grid lengkap + filter kategori.
- `1.3 Detail Produk`: gambar, deskripsi, instruktur, harga, tombol beli.

**Acceptance:** tampilan mirip desain pada 1440px dan 360px; klik tab mengganti daftar kelas.

### Fase 5 — Autentikasi & akun
- `5.1 Login` dan `5.2 Register` sesuai field desain (email, nomor `+62`, password, Lupa Password, Google).
- `3.1 Pesanan`, `3.2 Kelas`, `3.3 Profil` dengan data dummy.

**Acceptance:** validasi form dasar dan navigasi antar hjalan berfungsi.

### Fase 6 — Alur lanjutan (jika scope penuh)
- `2.x` metode/bayar/selesai/tertunda.
- `4.x` video → aturan → kuis → hasil → review → rangkuman → sertifikat.

**Acceptance:** alur bisa diklik dari awal sampai akhir tanpa dead end (boleh dengan data dummy).

### Fase 7 — Aset, responsif, dan QA
- Unduh semua aset statis dari Figma MCP ke `public/images/`, ganti semua URL sementara dengan path lokal.
- Cek tiap halaman di viewport 1440 dan 360.
- Perbaiki mismatch: ukuran gambar, jarak, warna, font, state hover/aktif.
- Pastikan `npm run build` sukses.

**Acceptance:** tidak ada URL `figma.com/api/mcp/asset/...` di source; build sukses; semua halaman dalam scope responsive.

## 6. Catatan teknis Figma MCP

- `get_design_context` gagal jika diberi **page/canvas** `3:7` (`You currently have nothing selected`). Gunakan **frame** seperti `410:21484` untuk Beranda; frame lain tersedia di metadata.
- Screenshot memang diminta sebagai bagian dari `get_design_context`, tetapi model di sesi ini **tidak bisa membaca gambar**, jadi verifikasi visual harus dilakukan lewat browser automation atau oleh Anda.
- Kode yang dikembalikan Figma adalah **referensi visual**, bukan kode final. Perlu diadaptasi ke stack proyek (layout native, komponen reusable, data dinamis).
- Semua aset statis harus didownload lewat tool Figma MCP dan dipakai di posisi yang sama persis seperti desain.

## 7. Definition of Done

- [x] Pertanyaan di bagian 3 sudah dijawab dan scope disepakati.
- [x] Scope yang disepakati terimplementasi di `D:\video belajr` (17 rute halaman).
- [x] Tampilan responsif di desktop 1440 dan mobile 360 (grid 3 kolom → 1 kolom, tanpa overflow horizontal).
- [x] Interaksi utama berfungsi: tab filter kategori, dropdown akun, form login/register, kuis + review + hasil, alur pembayaran 4 state.
- [x] Aset lokal di `public/images/`; tidak ada URL sementara `figma.com/api/mcp/asset/...` di source.
- [x] `npm run build` sukses (31 halaman ter-generate) dan QA browser tidak ada error konsol / request gagal.
- [x] `plan.md` ini diperbarui dengan keputusan akhir dan status penyelesaian.

### Catatan hasil QA
- Model pada sesi ini tidak dapat membaca screenshot, jadi verifikasi visual dilakukan lewat DOM, computed style, dan interaksi browser (bukan perbandingan pixel-perfect).
- Semua gambar lokal berhasil dimuat (`naturalWidth > 0`) setelah scroll seluruh halaman.
- `course-1.png` menggunakan aset Figma beresolusi 1880×1253 (menggantikan asset 64×64 yang terlalu kecil).
- Alignment lanjutan mengikuti metadata Figma: hero `411:15673`, banner CTA `410:21560`, footer `411:16926` (desktop) + `473:11250` (mobile), dan halaman Pesanan `436:22465` (desktop) / `480:19118` (mobile).
- Halaman Pesanan sekarang memakai layout sidebar akun + toolbar tab/select + kartu invoice 832×208 (desktop) / 280×308 (mobile) + pagination, sesuai geometri Figma.
- Halaman Kelas Saya mengikuti frame `441:20765` (desktop) / `480:19805` (mobile): sidebar 292×313, panel 872, kartu 832×348 dengan header/body/footer, progress bar 210/360px, tombol 180/188/243px, serta kartu mobile 280×511/458 dan pagination 280×40.
