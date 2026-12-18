# Design System — Neobrutalism (Khatulistiwa Alleycat)

## Prinsip Arah Visual
- **Warna ekstrem:** latar solid, kontras yang "menabrak" aturan desain konvensional (bukan gradasi, bukan warna pastel).
- **Elemen chunky:** semua container, input form, dan gambar pakai border hitam padat 3–4px.
- **Hard shadow:** tanpa blur. Bayangan blok hitam pekat yang tergeser (offset), bukan drop shadow halus.
- **Tipografi masif:** sans-serif setebal mungkin (black/800) untuk headline, ukuran raksasa mendekati penuh layar.
- **Animasi kasar/mekanik:** saat tombol besar di-hover/klik, posisi tombol bergeser patah-patah menutupi bayangannya (efek seperti tombol fisik ditekan).

## Palet Warna
Semua warna solid, tanpa gradasi.

| Nama | Hex | Fungsi |
|------|-----|--------|
| Bg-Base (Broken White) | `#FDFBF7` | Latar belakang utama, biar tidak menyilaukan |
| Main Yellow (Kuning Stabilo) | `#E9FA00` | Tombol utama, sorotan teks |
| Hot Pink | `#FF3366` | Pesan error, notifikasi, elemen sekunder |
| Neon Blue | `#4D9FFF` | Link, tag kategori merchandise |
| Brutal Black | `#0A0A0A` | Teks utama, border tebal, hard shadow |

## Tipografi
- **Heading/Display:** `Space Grotesk` atau `Bebas Neue` — weight paling tebal (Black/800), UPPERCASE.
- **Body/Paragraph:** `IBM Plex Mono` atau `Public Sans` — kesan typewriter/monospasi untuk nuansa mekanik-teknis.
- Sumber: Google Fonts.

## Aset Grafis (dari ZIP klien)
- `logo-alleycat.svg` — tengkorak menyeringai + cycling cap + rantai track bike melingkar, outline hitam tebal.
- `caution-tape.svg` — pola garis miring hitam-kuning (police line), untuk separator antar section.
- `star-jagged.svg` — bintang bersudut tidak beraturan, gaya zine punk.
- `cursor-oversized.svg` — kursor panah raksasa hot pink, custom cursor di area interaktif tertentu.
- `rider-photos/` — foto dokumentasi hitam-putih, grain/noise tinggi, kesan gritty.

## Aturan UI (UI Guidelines)

### Border
- Semua tombol & card wajib: `border-4 border-[#0A0A0A]`.

### Shadow
- Tidak boleh pakai shadow transparan/blur.
- Gunakan hard shadow offset, contoh Tailwind custom:
  ```css
  box-shadow: 4px 4px 0px #0A0A0A;
  ```
- Saat hover/klik tombol: elemen bergeser ke arah bayangan (mis. `translate-x-1 translate-y-1`) sambil shadow "hilang"/mengecil, menciptakan efek tombol tertekan secara mekanik.

### Referensi Komponen
- Gunakan [neobrutalism.com](https://neobrutalism.com/) sebagai acuan komponen React siap pakai (button, card, form input, badge, dll.) yang sudah mengikuti kaidah di atas — sesuaikan token warna & font dengan palet di atas.

## Panduan Per-Halaman (ringkas, silakan gabungkan dengan `03-feature-specs.md`)
- **Registrasi:** input form berukuran besar, border tebal, validasi error pakai warna Hot Pink.
- **Skor/Checkpoint Live:** tampilan data real-time, tetap pertahankan tipografi masif untuk angka skor.
- **Katalog Merchandise:** card produk didesain menyerupai label pengiriman industri (shipping label) — bisa pakai elemen seperti barcode palsu, stempel, garis potong (perforasi).
- **Galeri:** grid tidak beraturan, foto bisa di-drag/ditumpuk seperti polaroid; pakai `rider-photos/` dengan filter B/W + grain yang sudah disediakan.
