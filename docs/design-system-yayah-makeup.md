# Design System

## Yayah Make Up

### 1. Arah visual

Design system menggunakan tema luxury bridal yang elegan, hangat, dan berfokus pada kepercayaan. Logo menjadi referensi utama melalui kombinasi latar hitam, ornamen emas, tipografi display dekoratif, dan komposisi simetris.

Prinsip visual:

- **Elegant** melalui ruang kosong, kontras tinggi, dan ornamen tipis.
- **Warm** melalui emas dan ivory yang menjaga tampilan tetap ramah.
- **Premium** melalui fotografi besar, detail halus, dan hierarki tipografi yang jelas.
- **Action-oriented** melalui CTA WhatsApp dan inquiry yang mudah ditemukan.
- **Consistent** antara website, dashboard admin, dan mobile.

### 2. Tipografi

#### Font family

- **Display:** `Cormorant Garamond`, serif. Dipakai untuk judul hero, nama paket unggulan, dan heading editorial.
- **Body and UI:** `Inter`, sans-serif. Dipakai untuk body text, label, form, navigasi, tabel, dan dashboard.
- **Numeric emphasis:** `Inter`, dengan weight 600 atau 700 untuk harga dan status.

Fallback font:

```css
font-family: 'Cormorant Garamond', Georgia, serif;
font-family: 'Inter', system-ui, sans-serif;
```

#### Type scale

| Token | Desktop | Mobile | Weight | Penggunaan |
| --- | ---: | ---: | ---: | --- |
| `display-xl` | 64/68 px | 42/46 px | 600 | Hero utama |
| `display-lg` | 48/54 px | 36/40 px | 600 | Heading section |
| `heading-lg` | 32/40 px | 28/34 px | 600 | Judul halaman |
| `heading-md` | 24/32 px | 22/28 px | 600 | Judul kartu atau panel |
| `heading-sm` | 18/26 px | 18/26 px | 600 | Subsection |
| `body-lg` | 18/30 px | 17/28 px | 400 | Intro dan lead |
| `body-md` | 16/26 px | 16/25 px | 400 | Body utama |
| `body-sm` | 14/22 px | 14/22 px | 400 | Metadata dan bantuan |
| `label` | 12/16 px | 12/16 px | 600 | Label, eyebrow, status |

Gunakan letter spacing `0.08em` untuk eyebrow uppercase dan `0.02em` untuk heading display. Body text memakai letter spacing normal.

### 3. Color palette

#### Brand colors

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `brand-950` | `#0B0B0B` | Latar utama gelap |
| `brand-900` | `#121212` | Surface gelap dan navbar |
| `brand-800` | `#1D1A16` | Card gelap dan footer |
| `gold-700` | `#9A7417` | Border dan aksen gelap |
| `gold-600` | `#B88A24` | Gold utama pada dark surface |
| `gold-500` | `#C9A227` | CTA dan highlight utama |
| `gold-300` | `#E7C96A` | Hover dan aksen terang |
| `champagne-100` | `#F2E6C8` | Highlight lembut |
| `ivory-50` | `#FAF7F0` | Latar terang utama |
| `ivory-100` | `#F3EEE4` | Surface terang sekunder |
| `ink-900` | `#171513` | Teks utama pada latar terang |
| `ink-600` | `#625C54` | Teks sekunder |

#### Semantic colors

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `success-600` | `#2F7D52` | Berhasil dan booking confirmed |
| `success-100` | `#E4F3E9` | Background success |
| `warning-600` | `#A56B16` | Menunggu konfirmasi |
| `warning-100` | `#FFF1D4` | Background warning |
| `danger-600` | `#B94242` | Gagal, ditolak, atau dibatalkan |
| `danger-100` | `#FCE7E7` | Background danger |
| `info-600` | `#3B6E9E` | Informasi dan proses |
| `info-100` | `#E8F1FA` | Background info |

Kontras teks harus memenuhi WCAG AA. Pada `brand-950`, gunakan `ivory-50` atau `champagne-100` untuk teks. Pada `gold-500`, gunakan `brand-950` untuk teks tombol.

### 4. Design tokens

#### Spacing

Gunakan basis 4 px:

`space-1` 4 px, `space-2` 8 px, `space-3` 12 px, `space-4` 16 px, `space-5` 20 px, `space-6` 24 px, `space-8` 32 px, `space-10` 40 px, `space-12` 48 px, `space-16` 64 px, `space-20` 80 px, `space-24` 96 px.

Section publik memakai padding vertikal 80–120 px pada desktop dan 56–72 px pada mobile. Container maksimum 1200 px dengan padding horizontal 24 px.

#### Radius

- `radius-sm` 8 px untuk input dan badge.
- `radius-md` 12 px untuk card dan panel.
- `radius-lg` 20 px untuk card unggulan dan image frame.
- `radius-full` 9999 px untuk avatar, chip, dan icon button.

#### Elevation

- `shadow-soft`: `0 8px 30px rgba(11, 11, 11, 0.08)`.
- `shadow-card`: `0 16px 40px rgba(11, 11, 11, 0.12)`.
- Dark surface memakai border translucent daripada shadow besar.

#### Border

- Default: `1px solid rgba(201, 162, 39, 0.24)` pada surface gelap.
- Light: `1px solid rgba(23, 21, 19, 0.12)` pada surface terang.
- Focus: `2px solid #E7C96A` dengan offset 2 px.

### 5. Layout dan responsive behavior

- Breakpoint mobile: `< 640 px`.
- Breakpoint tablet: `640–1023 px`.
- Breakpoint desktop: `>= 1024 px`.
- Breakpoint wide: `>= 1280 px`.
- Navigation desktop memakai menu horizontal. Mobile memakai menu panel atau drawer.
- Grid paket memakai satu kolom pada mobile, dua kolom pada tablet, dan tiga kolom pada desktop.
- Form inquiry memakai satu kolom pada mobile dan dua kolom pada desktop untuk field yang tidak bergantung satu sama lain.
- Dashboard admin memakai sidebar pada desktop dan drawer pada mobile.
- CTA WhatsApp dapat tampil sebagai floating action button pada mobile dan inline button pada desktop.

### 6. Komponen utama

#### Button

- `Primary`: background `gold-500`, teks `brand-950`.
- `Secondary`: transparent atau `brand-900`, border gold.
- `Ghost`: tanpa border, teks `gold-300` pada dark surface.
- `Danger`: background `danger-600`, teks ivory.
- Tinggi minimum 44 px pada mobile dan desktop.
- Label harus berupa kata kerja yang jelas, misalnya `Kirim inquiry` atau `Hubungi via WhatsApp`.

#### Navigation

- Logo berada di sisi kiri.
- CTA utama berada di sisi kanan pada desktop.
- Menu mobile memiliki focus trap, tombol close, dan dukungan keyboard.

#### Hero

- Eyebrow singkat, heading display, deskripsi maksimal dua baris, dan satu CTA utama.
- Foto hero memakai rasio 4:5 atau 3:4 dengan overlay gelap tipis bila teks berada di atas gambar.
- Ornamen emas dipakai sebagai aksen, bukan sebagai latar penuh.

#### Package card

- Nama paket, deskripsi singkat, harga tetap, daftar benefit, dan CTA.
- Satu paket dapat diberi penanda `Paling dipilih`.
- Harga menggunakan angka besar dengan `Inter` weight 700.

#### Portfolio card

- Gambar menjadi fokus utama.
- Tampilkan kategori dan judul singkat.
- Gunakan `object-fit: cover` dengan rasio konsisten.

#### Testimonial card

- Kutipan maksimal 3–4 baris pada tampilan ringkas.
- Nama pelanggan dan konteks acara tampil sebagai metadata.

#### Inquiry form

- Field wajib diberi indikator dan pesan validasi yang dekat dengan field.
- Field utama: nama pasangan, email, nomor WhatsApp, paket atau layanan, tanggal acara, area acara, dan catatan.
- Setelah sukses, tampilkan ringkasan inquiry dan status `Inquiry diterima`.

#### Status badge

- `NEW` memakai `info`.
- `CONTACTED` memakai `warning`.
- `NEGOTIATION` memakai `gold`.
- `BOOKED` memakai `success`.
- `REJECTED` dan `CANCELLED` memakai `danger`.
- Teks status harus tetap terbaca tanpa bergantung pada warna saja.

#### Form controls

- Input, select, textarea, dan date input memakai tinggi minimum 44 px.
- Label selalu terlihat.
- Placeholder memberi contoh format, bukan menggantikan label.
- Error menggunakan teks dan ikon, bukan warna saja.

#### Admin table

- Header kolom jelas dan tetap terlihat pada tabel panjang desktop.
- Mobile mengubah baris menjadi card atau tabel yang dapat digeser horizontal.
- Aksi destruktif memerlukan konfirmasi.

### 7. Surface dan imagery

- Dark surface digunakan untuk hero, navbar, CTA band, footer, dan section unggulan.
- Light surface digunakan untuk katalog, form, dan detail informasi panjang.
- Foto portofolio yang akan ditambahkan harus memiliki pencahayaan hangat dan crop yang konsisten.
- Sebelum aset foto tersedia, gunakan placeholder netral dengan rasio yang sama dan label internal yang mudah diganti.
- Jangan menambahkan teks dekoratif yang tidak membantu navigasi atau keputusan pelanggan.

### 8. Motion

- Gunakan fade dan slide ringan pada hero, card, dan drawer.
- Durasi standar 160–240 ms untuk interaction dan 300–500 ms untuk entrance.
- Hormati `prefers-reduced-motion` pada web dan reduced motion setting pada mobile.
- Hindari animasi yang mengganggu pengisian formulir atau pembacaan status.

### 9. State dan feedback

Setiap alur utama harus memiliki:

- Loading state dengan skeleton atau progress indicator.
- Empty state dengan penjelasan dan CTA yang relevan.
- Error state dengan penyebab singkat dan aksi `Coba lagi`.
- Success state setelah inquiry, perubahan profil, atau pengajuan tanggal.
- Disabled state ketika submit sedang diproses.
- Offline atau network error state pada mobile dengan opsi retry.

### 10. Accessibility

- Semua gambar memiliki alt text bermakna.
- Semua input memiliki label programatik.
- Focus ring terlihat pada keyboard navigation.
- Kontras memenuhi WCAG AA untuk teks dan kontrol penting.
- Touch target minimal 44 × 44 px.
- Status booking disampaikan melalui teks dan warna.
- Dialog konfirmasi dapat ditutup dengan Escape pada web.

### 11. Iconography

Gunakan Iconoir yang sudah tersedia pada web untuk icon UI. Gunakan ikon yang familiar dengan stroke konsisten. Icon button wajib memiliki `aria-label`. Ikon tidak boleh menjadi satu-satunya penanda status atau aksi.

### 12. Mapping platform

#### SvelteKit web

- Tailwind CSS v4 memakai token warna dan spacing yang sama.
- Komponen UI yang sudah tersedia digunakan sebagai fondasi.
- Font Inter yang sudah terpasang dipakai untuk body dan UI. Cormorant Garamond ditambahkan untuk heading display.

#### Expo mobile

- Token warna, spacing, radius, dan typography disalin ke konfigurasi Tailwind React Native.
- Komponen button, card, input, badge, header, dan bottom navigation mengikuti aturan yang sama.
- Layout mobile memprioritaskan satu kolom, touch target, dan feedback jaringan.

### 13. Checklist visual sebelum rilis

- Logo terlihat tajam pada dark dan light surface.
- Aksen emas tidak dipakai pada teks panjang.
- CTA inquiry dan WhatsApp terlihat pada seluruh halaman konversi.
- Harga paket mudah ditemukan dan mudah dibaca.
- Form inquiry dapat diselesaikan pada satu tangan di mobile.
- Status booking terbaca tanpa mengandalkan warna.
- Placeholder konten mudah diganti dengan aset bisnis nyata.

