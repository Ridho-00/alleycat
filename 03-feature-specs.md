# Feature Specs — Khatulistiwa Alleycat Website

Tech stack: **Next.js** (mobile-first, performa jadi prioritas karena traffic tinggi saat pendaftaran & hari-H).
Styling & komponen mengikuti `02-design-system.md`.

---

## 1. Sistem Registrasi Rider

**Tujuan:** Formulir pendaftaran peserta balap.

**Kebutuhan:**
- Kolom input berukuran besar (sesuai gaya visual masif/chunky).
- Border tebal 3–4px hitam pada setiap input & container form.
- Validasi/error state pakai warna Hot Pink (`#FF3366`).
- Tombol submit besar dengan efek hard shadow + animasi "tertekan" saat klik.

**Pertimbangan implementasi:**
- Bisa client-rendered (tidak butuh SSR seketat halaman skor), tapi tetap ringan di mobile.
- Perlu dipikirkan: field apa saja yang wajib diisi rider (nama, kategori, kontak, ukuran jersey, dll.) — belum dispesifikasikan detail oleh klien, perlu konfirmasi lebih lanjut.

---

## 2. Papan Skor & Checkpoint (Live)

**Tujuan:** Menampilkan skor dan posisi rider di berbagai checkpoint secara real-time saat hari balapan.

**Kebutuhan:**
- **Wajib menggunakan Server-Side Rendering (SSR)** Next.js.
- Update data real-time saat race berlangsung.
- Tipografi angka/skor tetap mengikuti gaya masif (headline besar, bold).

**Pertimbangan implementasi:**
- Perlu sumber data live (mis. input manual panitia per checkpoint, atau integrasi alat pencatat) — mekanisme input data belum dirinci klien, perlu konfirmasi.
- Untuk "real-time", pertimbangkan polling berkala atau websocket, tergantung skala trafik saat hari-H.
- Karena SSR + traffic tinggi, perhatikan caching/invalidation strategy agar server tidak overload.

---

## 3. Katalog Merchandise

**Tujuan:** Halaman display untuk menjual kaos, stiker, dan part sepeda (strap, chainring, dll.).

**Kebutuhan:**
- Desain card produk menyerupai **label pengiriman barang industri** yang "ditempel sembarangan" (bukan grid e-commerce yang rapi).
- Tetap pakai border tebal + hard shadow sesuai design system.
- Tag kategori bisa pakai warna Neon Blue (`#4D9FFF`).

**Pertimbangan implementasi:**
- Perlu diklarifikasi: apakah checkout/pembayaran termasuk scope, atau katalog ini hanya display (mengarahkan ke WA/link eksternal untuk transaksi)?
- Struktur data produk (nama, harga, stok, varian) belum dirinci klien.

---

## 4. Arsip Galeri

**Tujuan:** Memuat foto-foto dokumentasi liar dari jalanan (rider-photos).

**Kebutuhan:**
- Grid foto **tidak beraturan** (bukan grid rapi konvensional).
- Foto bisa di-drag atau ditumpuk seperti kumpulan cetakan polaroid.
- Gunakan aset `rider-photos/` (sudah difilter B/W + grain/noise tinggi).

**Pertimbangan implementasi:**
- Interaksi drag/tumpuk kemungkinan butuh library animasi/gesture di sisi client (mis. Framer Motion) — pastikan tetap ringan di mobile.
- Pertimbangkan lazy-loading untuk foto resolusi tinggi agar performa mobile tetap terjaga.

---

## Hal yang Masih Perlu Dikonfirmasi ke Klien
- Field detail form registrasi rider.
- Mekanisme input data skor/checkpoint saat hari-H (manual vs otomatis).
- Scope katalog merchandise: display-only atau termasuk checkout/pembayaran.
- Struktur data produk merchandise.
