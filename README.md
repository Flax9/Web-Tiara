# TechCamp - Proyek Akhir Pemrograman Web

TechCamp adalah platform pendaftaran *bootcamp* teknologi yang dibangun sebagai bagian dari pemenuhan tugas/proyek akhir mata kuliah Pemrograman Web. Proyek ini mengusung antarmuka yang sangat modern dengan tema **Cyberpunk / Deep Blue Glassmorphism**.

## 🎨 Tema & UI/UX (Glassmorphism)
Website ini dibangun dengan prinsip desain *Glassmorphism* yang elegan, dipadukan dengan palet warna bernuansa gelap (*dark mode*) ala cyberpunk. Fitur desain utama meliputi:
- **Latar Belakang Deep Blue**: Menggunakan gradien linier `#0a192f` ke `#020c1b` untuk memberikan kesan kedalaman layar.
- **Aksen Neon Blobs**: Elemen dekoratif bercahaya (cyan, biru, ungu) yang sengaja dibuat kabur (*blur*) di belakang panel kaca untuk memberikan dimensi 3D dan ilusi pendaran cahaya.
- **Glass-Cards & Glass-Nav**: Panel transparan dengan efek `backdrop-filter: blur()`, tepi putih tipis (*inner highlight*), dan bayangan (*drop shadow*) yang membuatnya tampak melayang.
- **Pill-shaped Neon Buttons**: Tombol interaktif berbentuk kapsul dengan efek gradien ungu neon dan *dual glow* (pendaran luar dan dalam) saat kursor diarahkan (*hover*).
- **Keterbacaan (Readability) Optimal**: Teks putih yang sangat kontras di atas latar belakang transparan, serta penyesuaian warna teks *placeholder* pada *form* input.

## 📂 Struktur Halaman & Fitur
Proyek ini terdiri dari beberapa halaman statis yang terhubung secara mulus:
1. **`index.html` (Beranda)**
   - *Hero Section* (Jumbotron) untuk menyambut pengunjung.
   - Daftar Program *Bootcamp* (Frontend, Backend, Fullstack) di dalam kartu *glassmorphism*.
   - Tabel Jadwal Pembelajaran, Testimoni, dan fitur *Accordion* (FAQ) dengan JQuery UI (opsional).
2. **`tentang.html` (Jadwal & Profil)**
   - Informasi detail mengenai profil instruktur dan jadwal rinci yang juga menerapkan konsistensi gaya kaca.
3. **`login.html` (Login & Pendaftaran)**
   - **Single Card UI**: Menggabungkan *form* "Masuk" dan "Daftar" dalam satu kartu di tengah halaman demi pengalaman pengguna (*UX*) yang lebih bersih.
   - **Transisi JQuery**: Menggunakan JQuery `.fadeIn()` dan `.fadeOut()` untuk berpindah (*toggle*) antara *form* login dan pendaftaran secara dinamis tanpa memuat ulang (*refresh*) halaman.
   - Validasi HTML5 dasar pada *input form*.

## 🛠️ Teknologi yang Digunakan
- **HTML5**: Semantik HTML yang baik.
- **CSS3 (Vanilla)**: Mengatur seluruh logika desain *Glassmorphism*, gradien, animasi (*hover scale*), dan tata letak dasar (berdampingan dengan kerangka kerja).
- **Bootstrap 5**: *Framework* CSS yang digunakan untuk sistem *grid* (*responsive layout*), komponen Navbar, dan utilitas (*flexbox*).
- **JavaScript & JQuery (3.7.1)**:
  - Manipulasi DOM sederhana (Toggle Form Login/Daftar).
  - Implementasi animasi transisi JQuery (`fadeIn`, `fadeOut`, `slideUp`).
  - Logika matematika (`Math.floor`) dan pemrosesan fungsi sederhana pada `main.js`.

## 🚀 Cara Menjalankan (Pengembangan Lokal)
1. Kloning (*clone*) repositori ini atau ekstrak folder *file*.
2. Buka folder proyek di teks editor (misal: Visual Studio Code).
3. Anda dapat langsung membuka file `index.html` menggunakan *web browser* (Google Chrome, Firefox, dll).
4. (Disarankan) Gunakan ekstensi seperti **Live Server** di VS Code untuk pengalaman pratinjau langsung yang lebih baik tanpa perlu me-refresh halaman secara manual.

## 📝 Catatan Tambahan
Seluruh gaya desain secara ketat disesuaikan dengan permintaan personal, mulai dari preferensi ukuran padding/spasi antar elemen, pewarnaan *placeholder*, hingga iterasi pembentukan tombol (*pill shape*).
