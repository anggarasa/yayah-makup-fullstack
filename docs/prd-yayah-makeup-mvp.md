# Product Requirements Document

## Yayah Make Up MVP

### 1. Ringkasan

Yayah Make Up adalah bisnis makeup artist dan wedding organizer yang melayani calon pengantin di Subang, Purwakarta, dan Karawang. MVP ini menyediakan website publik, dashboard admin web, serta aplikasi mobile pelanggan untuk membantu calon pengantin memahami layanan, mengirim inquiry, dan mengikuti proses booking.

Website dan mobile memakai backend serta akun pelanggan yang sama. Fokus MVP adalah meningkatkan inquiry dan membuat proses tindak lanjut admin lebih terstruktur.

### 2. Tujuan produk

- Membantu calon pengantin menemukan layanan dan paket yang sesuai.
- Menampilkan portofolio dan informasi bisnis dalam identitas visual yang premium.
- Mengarahkan calon pelanggan ke WhatsApp atau formulir inquiry internal.
- Membantu admin mengelola konten, inquiry, status booking, dan permintaan tanggal.
- Memberi pelanggan akses ke profil, riwayat inquiry, status booking, dan pengajuan perubahan tanggal.

### 3. Sasaran pengguna

#### Calon pelanggan

Calon pengantin atau keluarga yang sedang mencari layanan makeup dan wedding organizer. Mereka membutuhkan informasi cepat, bukti kualitas melalui portofolio, harga yang jelas, dan jalur konsultasi yang mudah.

#### Admin Yayah Make Up

Pemilik atau tim operasional yang mengelola konten website, memeriksa inquiry, berkomunikasi dengan pelanggan, memperbarui status booking, serta mengonfirmasi tanggal.

### 4. Ruang lingkup MVP

#### Website publik

- Beranda dengan proposisi nilai, CTA inquiry, dan CTA WhatsApp.
- Halaman layanan makeup dan wedding organizer.
- Halaman paket dengan harga lengkap dan tetap.
- Detail paket dengan cakupan layanan, ketentuan, dan CTA.
- Galeri portofolio.
- Testimoni.
- Area layanan Subang, Purwakarta, dan Karawang.
- Profil bisnis dan kontak.
- Formulir inquiry.
- Registrasi, login, profil, riwayat inquiry, status booking, dan pengajuan perubahan tanggal.

#### Dashboard admin web

- Login admin berbasis role `ADMIN`.
- Ringkasan jumlah inquiry dan booking berdasarkan status.
- CRUD layanan.
- CRUD paket dan harga.
- CRUD portofolio.
- CRUD testimoni.
- CRUD area layanan.
- Daftar dan detail inquiry.
- Perubahan status inquiry dan booking.
- Konfirmasi, penolakan, atau perubahan tanggal yang diajukan pelanggan.

#### Aplikasi mobile pelanggan

- Onboarding singkat dan identitas Yayah Make Up.
- Beranda katalog layanan dan paket.
- Detail paket dan portofolio.
- Formulir inquiry.
- Tombol WhatsApp.
- Registrasi dan login.
- Profil pelanggan.
- Riwayat inquiry.
- Status booking.
- Pengajuan atau perubahan tanggal untuk dikonfirmasi admin.

### 5. Di luar scope MVP

- Pembayaran online.
- Kalender ketersediaan real time dengan pemilihan slot otomatis.
- Notifikasi push.
- CRM otomatis.
- Mode admin pada aplikasi mobile.
- Marketplace vendor atau multi-tenant.

### 6. Alur utama

#### Inquiry sampai booking

1. Pengunjung membuka beranda atau katalog.
2. Pengunjung membaca layanan, paket, portofolio, dan harga.
3. Pengunjung memilih WhatsApp atau formulir inquiry.
4. Pengunjung login atau membuat akun untuk mengirim inquiry internal.
5. Pelanggan mengisi paket atau layanan, nama pasangan, tanggal acara, area acara, kontak, dan catatan.
6. API menyimpan inquiry dengan status `NEW`.
7. Admin melihat inquiry pada dashboard.
8. Admin memperbarui status menjadi `CONTACTED`, `NEGOTIATION`, `BOOKED`, `REJECTED`, atau `CANCELLED`.
9. Saat tanggal perlu ditindaklanjuti, pelanggan mengajukan atau mengubah tanggal.
10. Admin mengonfirmasi atau menolak permintaan tanggal.
11. Pelanggan melihat status terbaru pada web atau mobile.

#### Kontak WhatsApp

CTA WhatsApp membuka tautan dengan pesan awal yang telah diisi berdasarkan halaman atau paket yang sedang dilihat. Pengunjung tetap dapat menggunakan WhatsApp tanpa membuat akun.

### 7. Persyaratan fungsional

#### FR-01 Konten publik

- Sistem menampilkan layanan, paket, portofolio, testimoni, dan area layanan yang berstatus published.
- Admin dapat membuat, mengubah, menerbitkan, dan mengarsipkan konten.
- Paket wajib memiliki nama, deskripsi, harga tetap, daftar benefit, dan status publikasi.
- Portofolio wajib memiliki gambar, judul, kategori, dan status publikasi.

#### FR-02 Akun pelanggan

- Pelanggan dapat mendaftar dengan nama, email, dan password.
- Pelanggan dapat login, logout, memperbarui profil, dan memulihkan sesi.
- Sistem memakai JWT access token dan refresh token yang sudah tersedia pada boilerplate.
- Pelanggan hanya dapat membaca dan mengubah data miliknya sendiri.

#### FR-03 Inquiry

- Inquiry wajib terhubung ke pelanggan yang login.
- Formulir menyimpan paket atau layanan, nama pasangan, tanggal acara, area acara, nomor kontak, dan catatan.
- Inquiry memiliki status dan timestamp perubahan.
- Pelanggan dapat melihat riwayat inquiry miliknya.
- Admin dapat melihat semua inquiry dan membuka detailnya.

#### FR-04 Booking dan tanggal

- Admin dapat mengubah status inquiry menjadi booking.
- Pelanggan dapat mengajukan tanggal atau meminta perubahan tanggal.
- Permintaan tanggal memiliki status `PENDING`, `CONFIRMED`, atau `DECLINED`.
- Admin menjadi pihak yang mengonfirmasi tanggal.
- Sistem tidak menjanjikan ketersediaan real time.

#### FR-05 Dashboard admin

- Semua endpoint mutasi admin harus memverifikasi role `ADMIN`.
- Daftar inquiry mendukung filter status dan pencarian.
- Detail inquiry menampilkan riwayat status dan permintaan tanggal.
- Perubahan penting menyimpan waktu dan aktor perubahan.

### 8. Model data inti

- `User` menyimpan akun pelanggan dan admin.
- `Service` menyimpan kategori layanan.
- `Package` menyimpan paket, harga, benefit, dan publikasi.
- `PortfolioItem` menyimpan karya, gambar, kategori, dan publikasi.
- `Testimonial` menyimpan nama pelanggan, isi testimoni, dan publikasi.
- `ServiceArea` menyimpan Subang, Purwakarta, dan Karawang.
- `Inquiry` menyimpan kebutuhan awal pelanggan dan status proses.
- `Booking` menyimpan relasi inquiry yang disetujui dan status booking.
- `ScheduleRequest` menyimpan pengajuan atau perubahan tanggal.
- `ContentAsset` atau referensi media menyimpan URL gambar yang dikelola admin.

### 9. Kontrak API yang diperlukan

#### Publik

- `GET /api/v1/services`
- `GET /api/v1/packages`
- `GET /api/v1/packages/:id`
- `GET /api/v1/portfolio`
- `GET /api/v1/testimonials`
- `GET /api/v1/service-areas`

#### Pelanggan

- `GET /api/v1/me/profile`
- `PATCH /api/v1/me/profile`
- `POST /api/v1/inquiries`
- `GET /api/v1/inquiries/mine`
- `GET /api/v1/inquiries/:id`
- `POST /api/v1/inquiries/:id/schedule-requests`
- `PATCH /api/v1/schedule-requests/:id`

#### Admin

- `POST`, `GET`, `PATCH`, `DELETE /api/v1/admin/services`
- `POST`, `GET`, `PATCH`, `DELETE /api/v1/admin/packages`
- `POST`, `GET`, `PATCH`, `DELETE /api/v1/admin/portfolio`
- `POST`, `GET`, `PATCH`, `DELETE /api/v1/admin/testimonials`
- `POST`, `GET`, `PATCH`, `DELETE /api/v1/admin/service-areas`
- `GET /api/v1/admin/inquiries`
- `GET /api/v1/admin/inquiries/:id`
- `PATCH /api/v1/admin/inquiries/:id/status`
- `PATCH /api/v1/admin/schedule-requests/:id`

### 10. Persyaratan non-fungsional

- Bahasa antarmuka utama adalah Bahasa Indonesia.
- Web responsif pada viewport mobile, tablet, dan desktop.
- Mobile mendukung Android dan iOS melalui Expo.
- Endpoint memakai validasi Zod dan format error yang konsisten.
- Data inquiry pelanggan harus terisolasi berdasarkan user ID.
- Gambar memiliki alt text dan rasio tampilan yang konsisten.
- Tombol dan input memiliki label aksesibel serta state fokus yang terlihat.
- Loading, empty, error, dan success state tersedia untuk alur utama.
- Build, typecheck, lint, dan test suite monorepo harus berhasil.

### 11. Acceptance criteria MVP

- Admin dapat mengelola seluruh konten yang tampil di website publik.
- Paket menampilkan harga tetap yang dapat diubah admin.
- Pengunjung dapat membuka WhatsApp dari beranda, detail paket, dan halaman inquiry.
- Pelanggan dapat membuat akun, mengirim inquiry, dan melihat riwayatnya.
- Admin dapat memproses inquiry, memperbarui status, dan mengonfirmasi tanggal.
- Pelanggan dapat melihat status booking dan hasil konfirmasi tanggal.
- Web dan mobile mengambil konten dari API yang sama.
- Pelanggan tidak dapat membaca inquiry milik pelanggan lain.
- Aset logo tampil pada seluruh surface merek utama.

### 12. Kesiapan konten

Logo tersedia dan menjadi aset awal. Foto portofolio, daftar layanan dan harga, testimoni, nomor WhatsApp, Instagram, alamat, dan foto tim akan dimasukkan kemudian melalui dashboard atau konfigurasi konten. Rilis publik memerlukan pengisian konten tersebut sebelum deployment produksi.

### 13. Milestone implementasi

1. Model data, migration, seed, dan kontrak API.
2. API konten publik dan halaman katalog web.
3. Autentikasi pelanggan, inquiry, booking, dan permintaan tanggal.
4. Dashboard admin.
5. Website publik lengkap dan responsive QA.
6. Aplikasi mobile Expo.
7. Pengisian aset nyata, hardening, dan release verification.

