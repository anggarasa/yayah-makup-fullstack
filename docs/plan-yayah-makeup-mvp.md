# Plan Yayah Make Up MVP

Brief ini merencanakan website bisnis MUA wedding organizer Yayah Make Up dan aplikasi mobile pendamping berbasis React Native Expo, TypeScript, dan Tailwind CSS. Hasil akhirnya harus memberi calon pengantin cara cepat untuk memahami layanan, melihat portofolio, dan menghubungi Yayah Make Up untuk konsultasi atau pemesanan.

## In scope

- Website publik yang menampilkan identitas Yayah Make Up, layanan wedding organizer dan makeup, portofolio, paket, testimoni, area layanan, serta kontak.
- Jalur konversi utama dari halaman publik menuju WhatsApp atau formulir permintaan konsultasi.
- Konten yang dapat dikelola untuk kebutuhan MVP melalui mekanisme yang akan dipilih setelah scope admin ditentukan.
- Aplikasi mobile React Native Expo dengan TypeScript dan Tailwind CSS yang mendukung kebutuhan pelanggan inti pada MVP.
- Dokumen PRD MVP dan dokumen design system yang menetapkan tema, tipografi, warna, komponen, status UI, serta aturan responsif web dan mobile.
- Pemanfaatan boilerplate monorepo yang saat ini berisi SvelteKit, API Express, Prisma, PostgreSQL, JWT auth, dan Tailwind CSS v4.

## Keputusan awal

- Arah merek mengikuti logo yang diberikan, dengan nuansa hitam elegan dan aksen emas mewah.
- Bahasa utama produk adalah Bahasa Indonesia.
- Fokus bisnis MVP adalah mendapatkan inquiry dan booking dari calon pengantin, bukan membangun marketplace atau sistem pembayaran penuh.
- Aplikasi mobile MVP ditujukan untuk calon pelanggan. Mode admin mobile tidak termasuk dalam scope awal.
- Dashboard admin web termasuk dalam MVP untuk mengelola layanan, paket, portofolio, testimoni, dan inquiry.
- WhatsApp dan formulir inquiry internal menjadi kanal konversi utama pada website dan mobile.
- Harga paket ditampilkan lengkap dan tetap pada halaman publik.
- Area layanan awal mencakup Subang, Purwakarta, dan Karawang.
- Saat ini hanya logo yang tersedia. Foto portofolio, daftar layanan dan harga, testimoni, nomor WhatsApp, Instagram, alamat, dan foto tim akan disiapkan kemudian. Struktur konten dan placeholder perlu disiapkan agar aset dapat dimasukkan tanpa perubahan desain besar.
- Website dan mobile berbagi backend serta akun pelanggan pada MVP.
- Akun pelanggan mencakup profil, riwayat inquiry, status booking, serta pengajuan atau perubahan tanggal yang dikonfirmasi admin.

## Open questions


## Deferred

- Integrasi pembayaran online, kalender ketersediaan real time, notifikasi push, dan CRM otomatis belum ditetapkan sebagai bagian MVP.

## Technical design proposal

- API tetap menjadi sumber data bersama untuk web dan mobile. Modul baru dipisahkan dari contoh `posts` menjadi domain konten, inquiry, booking, dan jadwal.
- Model data inti yang diusulkan adalah `Service`, `Package`, `PortfolioItem`, `Testimonial`, `ServiceArea`, `Inquiry`, `Booking`, dan `ScheduleRequest`. `User` dan role `ADMIN` yang sudah ada dipakai kembali.
- Inquiry dapat dibuat oleh pelanggan yang login. Data minimal mencakup paket atau layanan, nama pasangan, tanggal acara yang diajukan, area acara, kontak, catatan, dan status inquiry.
- Admin web memiliki halaman ringkasan, pengelolaan konten, daftar inquiry, detail inquiry, perubahan status booking, serta konfirmasi atau perubahan tanggal.
- Web publik dan mobile pelanggan memiliki katalog layanan, detail paket, portofolio, testimoni, area layanan, formulir inquiry, WhatsApp CTA, autentikasi, profil, riwayat inquiry, status booking, dan pengajuan perubahan tanggal.
- Aplikasi Expo diusulkan sebagai workspace baru `apps/mobile` agar dapat berbagi tipe API dan konfigurasi dengan monorepo. Implementasi Tailwind React Native mengikuti pendekatan yang kompatibel dengan Expo.

## Implementation sequence

1. Finalisasi kontrak konten, status inquiry dan booking, serta model Prisma. Verifikasi dengan migration, seed konten contoh, dan test API dasar.
2. Bangun endpoint publik untuk layanan, paket, portofolio, testimoni, dan area layanan. Verifikasi dengan response schema dan halaman katalog web.
3. Bangun autentikasi pelanggan dan endpoint inquiry, profil, riwayat, status booking, serta pengajuan perubahan tanggal. Verifikasi dengan integration test untuk akses pelanggan dan isolasi data antar akun.
4. Bangun dashboard admin web dengan guard role `ADMIN`, CRUD konten, inbox inquiry, perubahan status, dan konfirmasi jadwal. Verifikasi melalui alur inquiry end-to-end.
5. Bangun website publik responsif dengan CTA WhatsApp dan formulir inquiry. Verifikasi pada breakpoint mobile dan desktop menggunakan konten seed.
6. Bangun mobile Expo untuk alur pelanggan menggunakan API yang sama. Verifikasi pada simulator atau perangkat Android dan iOS untuk login, katalog, inquiry, riwayat, status, dan perubahan tanggal.
7. Masukkan aset bisnis nyata dan lakukan pemeriksaan aksesibilitas, validasi formulir, error state, loading state, build, lint, typecheck, dan test suite.

## Verification targets

- Admin dapat membuat dan memperbarui paket, portofolio, testimoni, serta area layanan dari dashboard.
- Calon pelanggan dapat membuat akun, membaca katalog, mengirim inquiry, membuka WhatsApp, dan melihat riwayatnya pada web serta mobile.
- Admin dapat mengubah status inquiry menjadi booking dan mengonfirmasi atau menolak pengajuan tanggal.
- Pelanggan hanya dapat melihat data miliknya sendiri.
- Konten publik tampil konsisten di web dan mobile melalui API yang sama.
- Build, typecheck, lint, dan test suite monorepo berhasil setelah setiap milestone utama.

