# Project Overview — Website Khatulistiwa Alleycat

## Klien
- **Kontak:** Bima, perwakilan panitia Khatulistiwa Alleycat
- **Acara:** Festival budaya jalanan tahunan + balapan sepeda fixed-gear (alleycat race)

## Brief Singkat
Klien ingin website event yang **tidak** korporat/minimalis. Arah desain yang diminta: **Neobrutalism** — agresif, kasar, anti-mainstream, terasa seperti poster gig musik underground atau zine tahun 90-an yang dijadikan digital.

## Alasan Teknis: Next.js
- Traffic diperkirakan padat saat periode pendaftaran dan hari-H acara.
- Performa & kecepatan akses dari HP jadi prioritas → dibutuhkan SSR (Server-Side Rendering), terutama untuk halaman skor/checkpoint live.

## Ringkasan Fitur Utama
| # | Fitur | Catatan Kunci |
|---|-------|----------------|
| 1 | Sistem Registrasi Rider | Form pendaftaran, input besar |
| 2 | Papan Skor & Checkpoint (Live) | Wajib SSR Next.js, real-time saat hari balapan |
| 3 | Katalog Merchandise | Kaos, stiker, part sepeda; card produk gaya label pengiriman industri |
| 4 | Arsip Galeri | Grid foto tidak beraturan, bisa drag/tumpuk gaya polaroid |

Detail lengkap tiap fitur ada di `03-feature-specs.md`.
Detail sistem desain (warna, tipografi, aset, aturan UI) ada di `02-design-system.md`.

## Referensi
- Komponen UI: [neobrutalism.com](https://neobrutalism.com/) — dipakai sebagai referensi gaya oleh klien.

## Struktur Aset dari Klien (ZIP)
- `logo-alleycat.svg` — vektor tengkorak menyeringai memakai cycling cap, dililit rantai track bike, outline hitam tebal.
- `caution-tape.svg` — pola garis miring hitam-kuning ala police line, untuk pembatas antar section.
- `star-jagged.svg` — ikon bintang bersudut tidak beraturan, gaya zine punk.
- `cursor-oversized.svg` — kursor panah raksasa hot pink, pengganti pointer default di area interaktif tertentu.
- `rider-photos/` — foto skidding & balapan malam, sudah difilter hitam-putih dengan grain/noise tinggi (kesan gritty).

## Catatan Eksekusi
- Semua styling mengikuti sistem desain di `02-design-system.md` — jangan menyimpang ke arah "aman"/minimalis meski secara default framework (Tailwind, dsb.) cenderung ke sana.
- Prioritaskan performa mobile-first mengingat load saat hari-H.
