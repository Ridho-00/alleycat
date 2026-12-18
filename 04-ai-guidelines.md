# AI Agent Guidelines — Khatulistiwa Alleycat Website

Dokumen ini untuk AI coding agent (mis. Claude Code, Cursor, dsb.) yang mengeksekusi pembangunan proyek ini. Baca bersamaan dengan `01-project-overview.md`, `02-design-system.md`, dan `03-feature-specs.md` sebelum mulai coding.

## Tech Stack Wajib
- **Framework:** Next.js (App Router), gunakan SSR untuk halaman skor/checkpoint live (lihat spec fitur #2).
- **Styling:** Tailwind CSS dengan token warna & shadow custom sesuai `02-design-system.md` (jangan pakai default Tailwind gray/blue palette).
- **Font:** Google Fonts — `Space Grotesk` atau `Bebas Neue` (heading), `IBM Plex Mono` atau `Public Sans` (body). Load via `next/font/google`.
- **Referensi komponen:** boleh mengadaptasi struktur/pattern dari [neobrutalism.com](https://neobrutalism.com/), tapi warna/font/shadow WAJIB disesuaikan ke token proyek ini, bukan default library tersebut.

## Prinsip Desain — Jangan Dilanggar
Framework & AI code generator secara default cenderung menghasilkan UI yang "aman", rounded, dan minimalis. **Lawan kecenderungan itu.** Setiap kali membuat komponen baru, cek ulang terhadap checklist ini:

- [ ] Border `4px` solid hitam (`#0A0A0A`) pada card, button, input, image container — bukan border tipis 1px.
- [ ] Tidak ada `border-radius` besar / rounded-full pada elemen utama (kecuali memang diminta, mis. badge kecil). Neobrutalism = sudut tegas.
- [ ] Shadow = hard shadow offset (`box-shadow: 4px 4px 0px #0A0A0A`), BUKAN `shadow-md`/`shadow-lg` bawaan Tailwind yang blur.
- [ ] Warna solid dari palet resmi saja (Bg-Base, Main Yellow, Hot Pink, Neon Blue, Brutal Black) — tidak menambah warna pastel/gradient sendiri.
- [ ] Heading: font tebal (black/800), UPPERCASE, ukuran besar (mobile: minimal `text-4xl`+, desktop bisa jauh lebih besar).
- [ ] Body text: font monospace/typewriter-style.
- [ ] Interaksi tombol besar (hover/klik): translate posisi (mis. `translate-x-[4px] translate-y-[4px]`) sambil shadow mengecil/hilang, transisi cepat (`duration-100`, bukan easing halus 300ms+) agar terasa mekanik/patah-patah, bukan smooth.

## Struktur Halaman (mapping ke fitur)
| Route (saran) | Fitur | Rendering |
|---|---|---|
| `/register` | Registrasi Rider | Client-side form, boleh CSR |
| `/live` atau `/checkpoint` | Papan Skor & Checkpoint | **SSR wajib**, pertimbangkan revalidate singkat atau polling client |
| `/merch` | Katalog Merchandise | Bisa SSG/ISR jika data produk jarang berubah |
| `/gallery` | Arsip Galeri | CSR dengan lazy-load gambar; interaksi drag pakai lib ringan (mis. Framer Motion / react-draggable) |

## Aset
- Semua SVG (`logo-alleycat.svg`, `caution-tape.svg`, `star-jagged.svg`, `cursor-oversized.svg`) ditaruh di `/public` dan diimpor sebagai komponen atau `<img>`/`next/image` sesuai kebutuhan.
- `caution-tape.svg` dipakai sebagai divider berulang (repeat pattern) antar section, bukan hanya sekali pakai.
- `cursor-oversized.svg` diterapkan via CSS `cursor: url(...)` pada elemen interaktif tertentu saja (jangan di seluruh halaman, agar tidak mengganggu UX).
- `rider-photos/` sudah difilter B/W + grain — jangan ditambah filter ulang yang mengubah gaya tersebut.

## Performa (Prioritas Klien)
- Optimasi gambar wajib pakai `next/image`.
- Hindari animasi berat/JS besar yang memperlambat First Load, terutama di halaman `/live` saat traffic puncak hari-H.
- Pertimbangkan caching/ISR untuk halaman yang tidak butuh update per detik (merch, galeri).

## Yang Perlu Ditanyakan Balik ke Klien Sebelum Implementasi Detail
(disalin dari `03-feature-specs.md`, jangan diasumsikan sendiri oleh AI agent)
- Field lengkap form registrasi rider.
- Mekanisme input data skor/checkpoint saat hari-H.
- Scope katalog merchandise: display-only atau termasuk checkout.
- Struktur data produk merchandise.

## Checklist Sebelum Anggap Fitur "Selesai"
- [ ] Sudah dicek di viewport mobile (bukan hanya desktop) — performa & tampilan sama-sama krusial.
- [ ] Tidak ada elemen yang "diam-diam" jadi minimalis/rounded/soft-shadow karena default library.
- [ ] Kontras warna tetap terbaca (teks di atas kuning stabilo/hot pink harus tetap jelas, biasanya pakai Brutal Black).
