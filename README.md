# Rika — Personal Website

Personal website statis multi-page menggunakan HTML, CSS, dan JavaScript. Struktur dibuat agar setiap bagian mudah ditemukan dan diedit.

## Menjalankan di komputer

1. Ekstrak ZIP.
2. Buka folder `rika-personal-website` di Visual Studio Code.
3. Jalankan `index.html` menggunakan Live Server.
4. Untuk menguji tampilan HP, buka DevTools browser dan aktifkan device toolbar, atau buka alamat Live Server dari browser HP yang berada di jaringan Wi-Fi yang sama.

## Peta folder

- `index.html` — Home.
- `pages/about.html` — About dan Contact.
- `pages/works.html` — daftar karya, proyek, dan pengalaman.
- `pages/timeline.html` — perjalanan akademik dan kegiatan.
- `pages/blog.html` — tulisan sekaligus arsip blog.
- `posts/` — satu file HTML untuk setiap tulisan.
- `works/` — detail setiap karya dan template karya.
- `assets/css/` — stylesheet yang dipisahkan berdasarkan tanggung jawab.
- `assets/js/main.js` — navigasi mobile, tahun footer, reading time, dan perilaku umum.
- `assets/images/` — folder gambar profil, tulisan, dan karya.

## Cara mengubah tampilan

- Warna, font, lebar utama, radius: `assets/css/01-variables.css`.
- Reset dan tipografi dasar: `assets/css/02-base.css`.
- Lebar halaman, jarak, grid: `assets/css/03-layout.css`.
- Navbar sticky dan menu mobile: `assets/css/04-navigation.css`.
- Card, daftar, timeline, detail karya: `assets/css/05-components.css`.
- Transisi halaman dan animasi: `assets/css/06-animations.css`.
- Tampilan tablet dan HP: `assets/css/07-responsive.css`.
- Perilaku JavaScript: `assets/js/main.js`.

Setiap file HTML juga memiliki komentar yang menandai bagian konten yang bisa diedit.

## Menambah tulisan blog

1. Duplikat `posts/a-note-to-begin.html` dan ganti nama file.
2. Edit bagian `POST HEADER` dan `POST BODY`.
3. Tambahkan satu tautan baru di daftar `BLOG ARCHIVE` pada `pages/blog.html`.
4. Jika ingin ditampilkan di Home, tambahkan tautan di bagian `RECENT WRITING` pada `index.html`.
5. Reading time dihitung otomatis dari isi elemen `data-article-body`.

## Menambah Works

1. Duplikat `works/work-template.html`.
2. Edit bagian `TEMPLATE HEADER` dan `TEMPLATE SECTIONS`.
3. Tambahkan kartu yang mengarah ke file baru di `pages/works.html`.
4. Isi detail dengan konteks, proses, tools/metode, dan hasil. Karya tidak harus berupa coding.

## Menambah Timeline

Buka `pages/timeline.html`, duplikat satu elemen `<article class="timeline-item">`, lalu ubah tahun, judul, dan deskripsinya. Letakkan entri terbaru di atas.

## Kontak

Kontak berada di bagian bawah `pages/about.html`. Ganti email dan tautan sosial dengan informasi publik yang ingin ditampilkan.

## Catatan animasi dan kompatibilitas

Transisi navigasi antarhalaman menggunakan CSS View Transitions bila browser mendukungnya, dengan animasi masuk sederhana sebagai fallback. Pengaturan `prefers-reduced-motion` dihormati untuk pengguna yang memilih gerakan minimal. Sticky navigation, menu mobile, dan konten tetap berfungsi tanpa library eksternal. Google Fonts memerlukan koneksi internet; font sistem menjadi fallback jika font web tidak tersedia.

## Sebelum dipublikasikan

- Ganti placeholder profil, email, dan tautan sosial.
- Ganti konten contoh dengan tulisan, karya, dan pengalaman yang benar-benar ingin dipublikasikan.
- Pastikan tautan internal berfungsi setelah di-hosting.
- Uji di desktop dan beberapa ukuran layar mobile.
